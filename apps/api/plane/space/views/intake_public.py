# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

# Python imports
import base64
import hmac
import html
import re
import uuid

# Django imports
from django.conf import settings
from django.core.files.base import ContentFile
from django.utils import timezone

# Third party imports
from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.throttling import AnonRateThrottle
from rest_framework.views import APIView

# Module imports
from plane.bgtasks.intake_email_tasks import build_tracking_url, send_intake_confirmation_email_task
from plane.db.models import FileAsset, Intake, IntakeForm, IntakeIssue, Issue, IssueComment, State, StateGroup
from plane.db.models.intake import SourceType, generate_intake_token
from plane.utils.content_validator import validate_html_content
from plane.utils.intake_forms import apply_intake_default_assignees, validate_custom_fields_data

EMAIL_REGEX = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")
TOKEN_EXTRACT_REGEX = re.compile(r"-([a-f0-9]{24})@", re.IGNORECASE)

STATUS_PUBLIC_MAP = {
    -2: ("pending", "En revisión"),
    -1: ("declined", "No procedente"),
    0: ("snoozed", "Pospuesta"),
    1: ("accepted", "Aceptada"),
    2: ("duplicate", "Duplicada"),
}


class PublicIntakeAnonThrottle(AnonRateThrottle):
    def get_rate(self):
        return getattr(settings, "INTAKE_PUBLIC_RATE_LIMIT", "10/minute")


def _get_or_create_triage_state(project):
    triage_state = State.triage_objects.filter(project_id=project.id, workspace_id=project.workspace_id).first()
    if not triage_state:
        triage_state = State.objects.create(
            name="Triage",
            group=StateGroup.TRIAGE.value,
            project_id=project.id,
            workspace_id=project.workspace_id,
            color="#4E5355",
            sequence=65000,
            default=False,
        )
    return triage_state


def _resolve_intake_form(anchor):
    """Resolve an anchor to either (intake, custom_form) or (intake, None) for default form."""
    custom_form = (
        IntakeForm.objects.select_related("intake", "project", "workspace")
        .filter(anchor=anchor, is_enabled=True, intake__is_forms_enabled=True)
        .first()
    )
    if custom_form:
        return custom_form.intake, custom_form

    intake = (
        Intake.objects.select_related("project", "workspace")
        .filter(form_anchor=anchor, is_forms_enabled=True)
        .first()
    )
    if intake:
        return intake, None

    return None, None


def _save_base64_attachment(issue, project, name, content_type, b64_content):
    if not b64_content or not name:
        return None
    try:
        raw_bytes = base64.b64decode(b64_content)
        max_size = int(getattr(settings, "FILE_SIZE_LIMIT", 5242880))
        if len(raw_bytes) > max_size:
            return None
        safe_name = name.replace("/", "_").replace("\\", "_")[:255]
        asset = FileAsset.objects.create(
            asset=ContentFile(raw_bytes, name=f"{uuid.uuid4().hex}_{safe_name}"),
            attributes={"name": safe_name, "type": content_type or "application/octet-stream", "size": len(raw_bytes)},
            size=len(raw_bytes),
            workspace_id=project.workspace_id,
            project_id=project.id,
            issue_id=issue.id,
            entity_type=FileAsset.EntityTypeContext.ISSUE_ATTACHMENT,
            is_uploaded=True,
        )
        return asset
    except Exception:
        return None


class PublicIntakeFormView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [PublicIntakeAnonThrottle]

    def get(self, request, anchor):
        intake, custom_form = _resolve_intake_form(anchor)
        if not intake:
            return Response({"error": "Intake form not found or disabled."}, status=status.HTTP_404_NOT_FOUND)

        project = intake.project
        return Response(
            {
                "anchor": anchor,
                "is_custom": custom_form is not None,
                "form_id": str(custom_form.id) if custom_form else None,
                "title": custom_form.title if custom_form else f"Enviar solicitud a {project.name}",
                "description": custom_form.description if custom_form else (intake.description or ""),
                "include_description": custom_form.include_description if custom_form else True,
                "default_priority": custom_form.default_priority if custom_form else "none",
                "fields_config": custom_form.fields_config if custom_form else [],
                "project": {
                    "id": str(project.id),
                    "name": project.name,
                    "identifier": project.identifier,
                    "logo_props": project.logo_props,
                },
            },
            status=status.HTTP_200_OK,
        )


class PublicIntakeFormSubmitView(APIView):
    permission_classes = [AllowAny]
    throttle_classes = [PublicIntakeAnonThrottle]

    def post(self, request, anchor):
        intake, custom_form = _resolve_intake_form(anchor)
        if not intake:
            return Response({"error": "Intake form not found or disabled."}, status=status.HTTP_404_NOT_FOUND)

        name = (request.data.get("name") or "").strip()
        email = (request.data.get("email") or "").strip().lower()
        title = (request.data.get("title") or "").strip()
        raw_description = request.data.get("description_html") or "<p></p>"
        priority = request.data.get("priority") or (custom_form.default_priority if custom_form else None) or "none"

        errors = {}
        if not name:
            errors["name"] = "Name is required."
        if not email or not EMAIL_REGEX.match(email):
            errors["email"] = "A valid email address is required."
        if not title:
            errors["title"] = "Title is required."
        if priority not in ("low", "medium", "high", "urgent", "none"):
            errors["priority"] = "Invalid priority."

        fields_config = custom_form.fields_config if custom_form else []
        cleaned_custom_fields, field_errors = validate_custom_fields_data(
            fields_config, request.data.get("custom_fields_data")
        )
        if field_errors:
            errors.update(field_errors)

        if errors:
            return Response({"errors": errors}, status=status.HTTP_400_BAD_REQUEST)

        _, _, sanitized_html = validate_html_content(raw_description)
        safe_html = sanitized_html if sanitized_html is not None else "<p></p>"

        project = intake.project
        triage_state = _get_or_create_triage_state(project)

        issue = Issue.objects.create(
            name=title[:255],
            description_html=safe_html,
            description_json={},
            priority=priority,
            project_id=project.id,
            workspace_id=project.workspace_id,
            state_id=triage_state.id,
        )
        apply_intake_default_assignees(intake, issue)

        intake_issue = IntakeIssue.objects.create(
            intake_id=intake.id,
            project_id=project.id,
            workspace_id=project.workspace_id,
            issue_id=issue.id,
            source=SourceType.FORMS,
            source_name=name[:255],
            source_email=email,
            tracking_token=generate_intake_token(),
            form=custom_form,
            custom_fields_data=cleaned_custom_fields,
        )

        # Optional uploaded files via multipart or base64 JSON attachments
        for uploaded_file in request.FILES.getlist("attachments"):
            max_size = int(getattr(settings, "FILE_SIZE_LIMIT", 5242880))
            if uploaded_file.size <= max_size:
                FileAsset.objects.create(
                    asset=uploaded_file,
                    attributes={
                        "name": uploaded_file.name,
                        "type": uploaded_file.content_type or "application/octet-stream",
                        "size": uploaded_file.size,
                    },
                    size=uploaded_file.size,
                    workspace_id=project.workspace_id,
                    project_id=project.id,
                    issue_id=issue.id,
                    entity_type=FileAsset.EntityTypeContext.ISSUE_ATTACHMENT,
                    is_uploaded=True,
                )

        send_intake_confirmation_email_task.delay(str(intake_issue.id))

        return Response(
            {
                "id": str(intake_issue.id),
                "sequence_id": issue.sequence_id,
                "code": f"{project.identifier}-{issue.sequence_id}",
                "tracking_token": intake_issue.tracking_token,
                "tracking_url": build_tracking_url(intake_issue.tracking_token),
                "message": "Solicitud enviada correctamente.",
            },
            status=status.HTTP_201_CREATED,
        )


class PublicIntakeTrackView(APIView):
    """Read-only status and public (EXTERNAL) comments view for external requesters."""

    permission_classes = [AllowAny]
    throttle_classes = [PublicIntakeAnonThrottle]

    def get(self, request, tracking_token):
        intake_issue = (
            IntakeIssue.objects.select_related("issue", "issue__state", "project", "form")
            .filter(tracking_token=tracking_token)
            .first()
        )
        if not intake_issue:
            return Response({"error": "Tracking link not found."}, status=status.HTTP_404_NOT_FOUND)

        issue = intake_issue.issue
        project = intake_issue.project
        status_key, status_label = STATUS_PUBLIC_MAP.get(intake_issue.status, ("pending", "En revisión"))
        if intake_issue.status == 1 and issue.state:
            status_label = f"Aceptada ({issue.state.name})"

        # Strictly expose only EXTERNAL comments — INTERNAL team notes never leak here.
        public_comments = (
            IssueComment.objects.select_related("actor")
            .filter(issue_id=issue.id, project_id=project.id, access="EXTERNAL")
            .order_by("created_at")
        )
        comments_data = [
            {
                "id": str(c.id),
                "comment_html": c.comment_html,
                "author_name": (
                    (c.actor.display_name or c.actor.first_name or "Equipo") if c.actor else "Equipo"
                ),
                "created_at": c.created_at,
            }
            for c in public_comments
        ]

        custom_fields_summary = []
        fields_config = intake_issue.form.fields_config if intake_issue.form else []
        fields_by_key = {f.get("key"): f for f in fields_config}
        for key, value in (intake_issue.custom_fields_data or {}).items():
            cfg = fields_by_key.get(key, {})
            custom_fields_summary.append(
                {
                    "key": key,
                    "label": cfg.get("label", key),
                    "type": cfg.get("type", "text"),
                    "value": value,
                }
            )

        return Response(
            {
                "code": f"{project.identifier}-{issue.sequence_id}",
                "title": issue.name,
                "description_html": issue.description_html,
                "status": intake_issue.status,
                "status_key": status_key,
                "status_label": status_label,
                "source": intake_issue.source,
                "form_title": intake_issue.form.title if intake_issue.form else None,
                "source_name": intake_issue.source_name,
                "priority": issue.priority,
                "project": {
                    "name": project.name,
                    "identifier": project.identifier,
                    "logo_props": project.logo_props,
                },
                "custom_fields": custom_fields_summary,
                "created_at": intake_issue.created_at,
                "updated_at": intake_issue.updated_at,
                "decided_at": intake_issue.decided_at,
                "public_comments": comments_data,
            },
            status=status.HTTP_200_OK,
        )


class BrevoIntakeEmailWebhookView(APIView):
    """Inbound email webhook compatible with Brevo Inbound Parsing (`items[]` JSON format)."""

    permission_classes = [AllowAny]

    def _is_authorized(self, request):
        expected_secret = getattr(settings, "INTAKE_EMAIL_WEBHOOK_SECRET", "")
        if not expected_secret:
            return False

        header_secret = request.headers.get("X-Intake-Webhook-Secret", "")
        auth_header = request.headers.get("Authorization", "")
        bearer_secret = auth_header[7:].strip() if auth_header.startswith("Bearer ") else ""
        query_secret = request.query_params.get("token", "")

        for candidate in (header_secret, bearer_secret, query_secret):
            if candidate and hmac.compare_digest(candidate, expected_secret):
                return True
        return False

    def post(self, request):
        if not self._is_authorized(request):
            return Response({"error": "Unauthorized webhook request."}, status=status.HTTP_403_FORBIDDEN)

        items = request.data.get("items")
        if not isinstance(items, list):
            # Also support a single unwrapped item for convenience
            items = [request.data] if isinstance(request.data, dict) else []

        processed = []
        skipped = 0

        for item in items:
            if not isinstance(item, dict):
                skipped += 1
                continue

            to_list = item.get("To") or []
            if isinstance(to_list, dict):
                to_list = [to_list]

            email_token = None
            for recipient in to_list:
                addr = recipient.get("Address", "") if isinstance(recipient, dict) else str(recipient)
                match = TOKEN_EXTRACT_REGEX.search(addr)
                if match:
                    email_token = match.group(1).lower()
                    break

            if not email_token:
                skipped += 1
                continue

            intake = (
                Intake.objects.select_related("project", "workspace")
                .filter(email_token=email_token, is_email_enabled=True)
                .first()
            )
            if not intake:
                skipped += 1
                continue

            sender = item.get("From") or {}
            sender_email = (sender.get("Address", "") if isinstance(sender, dict) else str(sender)).strip().lower()
            sender_name = (sender.get("Name", "") if isinstance(sender, dict) else "").strip() or None
            subject = (item.get("Subject") or "Sin asunto").strip()[:255]

            raw_html = item.get("RawHtmlBody")
            if raw_html:
                _, _, safe_html = validate_html_content(raw_html)
                description_html = safe_html if safe_html is not None else "<p></p>"
            else:
                text_body = item.get("ExtractedMarkdownMessage") or item.get("RawTextBody") or ""
                description_html = f"<p>{html.escape(text_body).replace(chr(10), '<br/>')}</p>" if text_body else "<p></p>"

            project = intake.project
            triage_state = _get_or_create_triage_state(project)

            issue = Issue.objects.create(
                name=subject,
                description_html=description_html,
                description_json={},
                priority="none",
                project_id=project.id,
                workspace_id=project.workspace_id,
                state_id=triage_state.id,
            )
            apply_intake_default_assignees(intake, issue)

            intake_issue = IntakeIssue.objects.create(
                intake_id=intake.id,
                project_id=project.id,
                workspace_id=project.workspace_id,
                issue_id=issue.id,
                source=SourceType.EMAIL,
                source_name=sender_name,
                source_email=sender_email or None,
                external_source="brevo",
                external_id=str(item.get("MessageId") or "")[:255] or None,
                tracking_token=generate_intake_token(),
                extra={"received_at": timezone.now().isoformat()},
            )

            for attachment in item.get("Attachments") or []:
                if isinstance(attachment, dict):
                    _save_base64_attachment(
                        issue=issue,
                        project=project,
                        name=attachment.get("Name"),
                        content_type=attachment.get("ContentType"),
                        b64_content=attachment.get("Content"),
                    )

            if sender_email:
                send_intake_confirmation_email_task.delay(str(intake_issue.id))

            processed.append(str(intake_issue.id))

        return Response(
            {"processed": len(processed), "skipped": skipped, "intake_issue_ids": processed},
            status=status.HTTP_200_OK,
        )
