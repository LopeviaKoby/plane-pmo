# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

# Python imports
import html
import logging

# Third party imports
import requests
from celery import shared_task

# Django imports
from django.conf import settings
from django.core.files.base import ContentFile
from django.core.mail import EmailMultiAlternatives, get_connection

# Module imports
from plane.db.models import FileAsset, IntakeIssue, IssueComment
from plane.license.utils.instance_value import get_email_configuration
from plane.utils.email import generate_plain_text_from_html
from plane.utils.exception_logger import log_exception
from plane.utils.path_validator import sanitize_filename

logger = logging.getLogger("plane.worker")

STATUS_DISPLAY_LABELS = {
    -2: "En revisión (Triage)",
    -1: "No procedente (Rechazada)",
    0: "Pospuesta",
    1: "Aceptada",
    2: "Marcada como duplicada",
}


def build_tracking_url(tracking_token):
    if not tracking_token:
        return None
    space_url = (getattr(settings, "SPACE_BASE_URL", None) or getattr(settings, "WEB_URL", "") or "").rstrip("/")
    space_path = (getattr(settings, "SPACE_BASE_PATH", "") or "").strip("/")
    prefix = f"{space_url}/{space_path}" if space_path else space_url
    return f"{prefix}/intake/track/{tracking_token}"


def _send_email_via_instance_smtp(to_email, subject, html_content):
    (
        EMAIL_HOST,
        EMAIL_HOST_USER,
        EMAIL_HOST_PASSWORD,
        EMAIL_PORT,
        EMAIL_USE_TLS,
        EMAIL_USE_SSL,
        EMAIL_FROM,
    ) = get_email_configuration()

    if not EMAIL_HOST or not EMAIL_FROM:
        logger.warning("SMTP is not configured; skipping intake email to %s", to_email)
        return False

    text_content = generate_plain_text_from_html(html_content)
    connection = get_connection(
        host=EMAIL_HOST,
        port=int(EMAIL_PORT),
        username=EMAIL_HOST_USER,
        password=EMAIL_HOST_PASSWORD,
        use_tls=EMAIL_USE_TLS == "1",
        use_ssl=EMAIL_USE_SSL == "1",
    )
    msg = EmailMultiAlternatives(
        subject=subject,
        body=text_content,
        from_email=EMAIL_FROM,
        to=[to_email],
        connection=connection,
    )
    msg.attach_alternative(html_content, "text/html")
    msg.send()
    return True


@shared_task
def send_intake_confirmation_email_task(intake_issue_id):
    try:
        intake_issue = (
            IntakeIssue.objects.select_related("issue", "project", "form").filter(pk=intake_issue_id).first()
        )
        if not intake_issue or not intake_issue.source_email:
            return

        issue = intake_issue.issue
        project = intake_issue.project
        seq_code = f"{project.identifier}-{issue.sequence_id}"
        tracking_url = build_tracking_url(intake_issue.tracking_token)
        requester = html.escape(intake_issue.source_name or "Hola")
        safe_title = html.escape(issue.name)
        safe_project = html.escape(project.name)

        link_html = (
            f'<p><a href="{html.escape(tracking_url)}" '
            'style="display:inline-block;padding:10px 16px;background:#3f76ff;color:#ffffff;'
            'text-decoration:none;border-radius:6px;">Ver estado de mi solicitud</a></p>'
            f'<p style="font-size:12px;color:#666;">Enlace directo: {html.escape(tracking_url)}</p>'
            if tracking_url
            else ""
        )

        subject = f"[{seq_code}] Recibimos tu solicitud en {project.name}"
        html_content = (
            f"<p>{requester},</p>"
            f"<p>Hemos recibido tu solicitud <strong>{safe_title}</strong> ({seq_code}) "
            f"en el proyecto <strong>{safe_project}</strong>.</p>"
            "<p>Nuestro equipo la revisará en la bandeja de Intake y te notificaremos cada cambio de estado "
            "o respuesta pública.</p>"
            f"{link_html}"
        )
        _send_email_via_instance_smtp(intake_issue.source_email, subject, html_content)
    except Exception as e:
        log_exception(e)


@shared_task
def send_intake_status_email_task(intake_issue_id, new_status):
    try:
        intake_issue = (
            IntakeIssue.objects.select_related("issue", "issue__state", "project").filter(pk=intake_issue_id).first()
        )
        if not intake_issue or not intake_issue.source_email:
            return

        issue = intake_issue.issue
        project = intake_issue.project
        seq_code = f"{project.identifier}-{issue.sequence_id}"
        tracking_url = build_tracking_url(intake_issue.tracking_token)
        status_label = STATUS_DISPLAY_LABELS.get(new_status, "Actualizada")
        if new_status == 1 and issue.state:
            status_label = f"Aceptada ({issue.state.name})"

        requester = html.escape(intake_issue.source_name or "Hola")
        safe_title = html.escape(issue.name)
        safe_status = html.escape(status_label)

        link_html = (
            f'<p><a href="{html.escape(tracking_url)}">Ver seguimiento de la solicitud</a></p>'
            if tracking_url
            else ""
        )
        subject = f"[{seq_code}] Actualización de estado: {status_label}"
        html_content = (
            f"<p>{requester},</p>"
            f"<p>Tu solicitud <strong>{safe_title}</strong> ({seq_code}) cambió de estado a: "
            f"<strong>{safe_status}</strong>.</p>"
            f"{link_html}"
        )
        _send_email_via_instance_smtp(intake_issue.source_email, subject, html_content)
    except Exception as e:
        log_exception(e)


@shared_task
def send_intake_comment_email_task(intake_issue_id, comment_id):
    try:
        intake_issue = (
            IntakeIssue.objects.select_related("issue", "project").filter(pk=intake_issue_id).first()
        )
        comment = IssueComment.objects.select_related("actor").filter(pk=comment_id, access="EXTERNAL").first()
        if not intake_issue or not intake_issue.source_email or not comment:
            return

        issue = intake_issue.issue
        project = intake_issue.project
        seq_code = f"{project.identifier}-{issue.sequence_id}"
        tracking_url = build_tracking_url(intake_issue.tracking_token)
        requester = html.escape(intake_issue.source_name or "Hola")
        author = html.escape(
            (comment.actor.display_name or comment.actor.first_name or "Equipo") if comment.actor else "Equipo"
        )
        safe_title = html.escape(issue.name)

        link_html = (
            f'<p><a href="{html.escape(tracking_url)}">Ver seguimiento completo</a></p>' if tracking_url else ""
        )
        subject = f"[{seq_code}] Nueva respuesta sobre tu solicitud"
        html_content = (
            f"<p>{requester},</p>"
            f"<p><strong>{author}</strong> agregó un comentario público en tu solicitud "
            f"<strong>{safe_title}</strong> ({seq_code}):</p>"
            f'<blockquote style="border-left:3px solid #ddd;padding-left:12px;color:#333;">'
            f"{comment.comment_html}</blockquote>"
            f"{link_html}"
        )
        _send_email_via_instance_smtp(intake_issue.source_email, subject, html_content)
    except Exception as e:
        log_exception(e)


@shared_task
def fetch_brevo_intake_attachments_task(intake_issue_id, attachments_meta):
    """Download Brevo Inbound attachments via DownloadToken and persist them through S3Storage."""
    api_key = (getattr(settings, "BREVO_API_KEY", "") or "").strip()
    if not api_key or not attachments_meta:
        return 0

    try:
        intake_issue = IntakeIssue.objects.select_related("issue", "project").filter(pk=intake_issue_id).first()
        if not intake_issue:
            return 0

        max_size = int(getattr(settings, "FILE_SIZE_LIMIT", 5242880))
        max_count = int(getattr(settings, "INTAKE_MAX_ATTACHMENTS", 5))
        allowed_mimes = {m.lower() for m in getattr(settings, "ATTACHMENT_MIME_TYPES", [])}
        saved = 0

        for meta in attachments_meta[:max_count]:
            if not isinstance(meta, dict):
                continue
            token = (meta.get("DownloadToken") or "").strip()
            name = (meta.get("Name") or "attachment").strip()
            content_type = (meta.get("ContentType") or "application/octet-stream").split(";")[0].strip().lower()
            declared_size = meta.get("ContentLength") or meta.get("Size") or 0

            if not token:
                continue
            if declared_size and int(declared_size) > max_size:
                logger.warning("Skipping Brevo attachment %s: declared size %s exceeds limit", name, declared_size)
                continue
            if allowed_mimes and content_type not in allowed_mimes:
                logger.warning("Skipping Brevo attachment %s: MIME %s not allowed", name, content_type)
                continue

            resp = requests.get(
                f"https://api.brevo.com/v3/inbound/attachments/{token}",
                headers={"api-key": api_key, "accept": "application/octet-stream"},
                timeout=15,
            )
            if resp.status_code != 200:
                logger.warning("Failed downloading Brevo attachment %s (HTTP %s)", name, resp.status_code)
                continue

            raw_bytes = resp.content
            if not raw_bytes or len(raw_bytes) > max_size:
                logger.warning("Skipping Brevo attachment %s: actual size %s invalid", name, len(raw_bytes))
                continue

            safe_name = sanitize_filename(name) or "attachment"
            FileAsset.objects.create(
                asset=ContentFile(raw_bytes, name=safe_name),
                attributes={"name": safe_name, "type": content_type, "size": len(raw_bytes)},
                size=len(raw_bytes),
                workspace_id=intake_issue.workspace_id,
                project_id=intake_issue.project_id,
                issue_id=intake_issue.issue_id,
                entity_type=FileAsset.EntityTypeContext.ISSUE_ATTACHMENT,
                is_uploaded=True,
            )
            saved += 1

        return saved
    except Exception as e:
        log_exception(e)
        return 0
