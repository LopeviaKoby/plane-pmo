# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

# Python imports
import secrets

# Third party imports
import pytz

# Django imports
from django.conf import settings
from django.db import models

# Module imports
from plane.db.mixins import ChangeTrackerMixin
from plane.db.models.project import Project, ProjectBaseModel


def generate_intake_token():
    return secrets.token_urlsafe(24)


class Intake(ProjectBaseModel):
    name = models.CharField(max_length=255)
    description = models.TextField(verbose_name="Intake Description", blank=True)
    is_default = models.BooleanField(default=False)
    view_props = models.JSONField(default=dict)
    logo_props = models.JSONField(default=dict)
    # Channel switches
    is_in_app_enabled = models.BooleanField(default=True)
    is_forms_enabled = models.BooleanField(default=False)
    is_email_enabled = models.BooleanField(default=False)
    # Unique identifiers for default public form and inbound email
    form_anchor = models.CharField(max_length=64, unique=True, null=True, blank=True, db_index=True)
    email_token = models.CharField(max_length=64, unique=True, null=True, blank=True, db_index=True)
    # Intake responsibility: auto-assigned and notified on incoming requests
    default_assignees = models.ManyToManyField(
        settings.AUTH_USER_MODEL,
        related_name="intake_responsibilities",
        blank=True,
    )

    def __str__(self):
        """Return name of the intake"""
        return f"{self.name} <{self.project.name}>"

    def ensure_form_anchor(self, save=True):
        if not self.form_anchor:
            self.form_anchor = generate_intake_token()
            if save:
                self.save(update_fields=["form_anchor"])
        return self.form_anchor

    def renew_form_anchor(self, save=True):
        self.form_anchor = generate_intake_token()
        if save:
            self.save(update_fields=["form_anchor"])
        return self.form_anchor

    def ensure_email_token(self, save=True):
        if not self.email_token:
            self.email_token = secrets.token_hex(12)
            if save:
                self.save(update_fields=["email_token"])
        return self.email_token

    def renew_email_token(self, save=True):
        self.email_token = secrets.token_hex(12)
        if save:
            self.save(update_fields=["email_token"])
        return self.email_token

    @property
    def intake_email(self):
        if not self.email_token:
            return None
        domain = getattr(settings, "INTAKE_EMAIL_DOMAIN", "") or "intake.local"
        identifier = (self.project.identifier or "project").lower()
        return f"{identifier}-{self.email_token}@{domain}"

    class Meta:
        unique_together = ["name", "project", "deleted_at"]
        constraints = [
            models.UniqueConstraint(
                fields=["name", "project"],
                condition=models.Q(deleted_at__isnull=True),
                name="intake_unique_name_project_when_deleted_at_null",
            )
        ]
        verbose_name = "Intake"
        verbose_name_plural = "Intakes"
        db_table = "intakes"
        ordering = ("name",)


class SourceType(models.TextChoices):
    IN_APP = "IN_APP"
    FORMS = "FORMS"
    EMAIL = "EMAIL"


class IntakeForm(ProjectBaseModel):
    intake = models.ForeignKey("db.Intake", related_name="forms", on_delete=models.CASCADE)
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True, default="")
    anchor = models.CharField(max_length=64, unique=True, db_index=True, default=generate_intake_token)
    is_enabled = models.BooleanField(default=True)
    include_description = models.BooleanField(default=True)
    default_priority = models.CharField(max_length=20, blank=True, null=True)
    fields_config = models.JSONField(default=list, blank=True)

    def __str__(self):
        return f"{self.title} <{self.project.name}>"

    def renew_anchor(self, save=True):
        self.anchor = generate_intake_token()
        if save:
            self.save(update_fields=["anchor"])
        return self.anchor

    class Meta:
        verbose_name = "Intake Form"
        verbose_name_plural = "Intake Forms"
        db_table = "intake_forms"
        ordering = ("-created_at",)


class IntakeIssueStatus(models.IntegerChoices):
    PENDING = -2
    REJECTED = -1
    SNOOZED = 0
    ACCEPTED = 1
    DUPLICATE = 2


class IntakeIssue(ChangeTrackerMixin, ProjectBaseModel):
    TRACKED_FIELDS = ["snoozed_till"]

    intake = models.ForeignKey("db.Intake", related_name="issue_intake", on_delete=models.CASCADE)
    issue = models.ForeignKey("db.Issue", related_name="issue_intake", on_delete=models.CASCADE)
    status = models.IntegerField(
        choices=(
            (-2, "Pending"),
            (-1, "Rejected"),
            (0, "Snoozed"),
            (1, "Accepted"),
            (2, "Duplicate"),
        ),
        default=-2,
    )
    snoozed_till = models.DateTimeField(null=True)
    duplicate_to = models.ForeignKey(
        "db.Issue",
        related_name="intake_duplicate",
        on_delete=models.SET_NULL,
        null=True,
    )
    source = models.CharField(max_length=255, default="IN_APP", null=True, blank=True)
    source_name = models.CharField(max_length=255, blank=True, null=True)
    source_email = models.TextField(blank=True, null=True)
    external_source = models.CharField(max_length=255, null=True, blank=True)
    external_id = models.CharField(max_length=255, blank=True, null=True)
    tracking_token = models.CharField(max_length=64, unique=True, null=True, blank=True, db_index=True)
    form = models.ForeignKey(
        "db.IntakeForm",
        related_name="intake_issues",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )
    custom_fields_data = models.JSONField(default=dict, blank=True)
    decided_at = models.DateTimeField(null=True, blank=True)
    extra = models.JSONField(default=dict)

    class Meta:
        verbose_name = "IntakeIssue"
        verbose_name_plural = "IntakeIssues"
        db_table = "intake_issues"
        ordering = ("-created_at",)
        indexes = [
            # Small partial index for the unsnooze beat task, which scans for lapsed snoozes every few minutes.
            models.Index(
                fields=["snoozed_till"],
                condition=models.Q(status=IntakeIssueStatus.SNOOZED),
                name="intake_issue_snoozed_till_idx",
            ),
        ]
        constraints = [
            models.UniqueConstraint(
                fields=["project", "external_source", "external_id"],
                condition=models.Q(deleted_at__isnull=True, external_id__isnull=False) & ~models.Q(external_id=""),
                name="intake_issue_unique_external_per_project",
            ),
        ]

    def __str__(self):
        """Return name of the Issue"""
        return f"{self.issue.name} <{self.intake.name}>"

    def ensure_tracking_token(self, save=True):
        if not self.tracking_token:
            self.tracking_token = generate_intake_token()
            if save:
                self.save(update_fields=["tracking_token"])
        return self.tracking_token

    def save(self, *args, **kwargs):
        # A snooze is day-granular whatever time the caller sent: wake at 00:00 of
        # that day in the project's timezone. Project.save() re-times it if the
        # project timezone later changes.
        if self.snoozed_till and (self._state.adding or self.has_changed("snoozed_till")):
            # Inline import: timezone_converter imports plane.db.models.
            from plane.utils.timezone_converter import project_day_start

            project_tz = pytz.timezone(Project.objects.values_list("timezone", flat=True).get(id=self.project_id))
            self.snoozed_till = project_day_start(self.snoozed_till.astimezone(project_tz).date(), project_tz)
        super().save(*args, **kwargs)
