# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

# Django imports
from django.utils import timezone

# Third party frameworks
from rest_framework import serializers

# Module imports
from .base import BaseSerializer
from .issue import IssueIntakeSerializer, LabelLiteSerializer, IssueDetailSerializer
from .project import ProjectLiteSerializer
from .state import StateLiteSerializer
from .user import UserLiteSerializer
from plane.db.models import Intake, IntakeForm, IntakeIssue, Issue, ProjectMember, StateGroup, State, User
from plane.utils.intake_forms import validate_fields_config
from plane.utils.timezone_converter import snooze_day_start


class IntakeSerializer(BaseSerializer):
    project_detail = ProjectLiteSerializer(source="project", read_only=True)
    pending_issue_count = serializers.IntegerField(read_only=True)
    intake_email = serializers.CharField(read_only=True)
    default_assignee_details = UserLiteSerializer(source="default_assignees", many=True, read_only=True)
    default_assignees = serializers.PrimaryKeyRelatedField(
        queryset=User.objects.all(),
        many=True,
        required=False,
    )

    class Meta:
        model = Intake
        fields = "__all__"
        read_only_fields = ["project", "workspace", "form_anchor", "email_token"]

    def validate_default_assignees(self, value):
        if not value or not self.instance:
            return value
        active_member_ids = set(
            ProjectMember.objects.filter(
                project_id=self.instance.project_id,
                workspace_id=self.instance.workspace_id,
                is_active=True,
                member_id__in=[u.id for u in value],
            ).values_list("member_id", flat=True)
        )
        invalid_ids = [str(u.id) for u in value if u.id not in active_member_ids]
        if invalid_ids:
            raise serializers.ValidationError("All default assignees must be active members of this project.")
        return value


class IntakeFormSerializer(BaseSerializer):
    class Meta:
        model = IntakeForm
        fields = [
            "id",
            "intake",
            "project",
            "workspace",
            "title",
            "description",
            "anchor",
            "is_enabled",
            "include_description",
            "default_priority",
            "fields_config",
            "created_at",
            "updated_at",
        ]
        read_only_fields = ["id", "intake", "project", "workspace", "anchor", "created_at", "updated_at"]

    def validate_fields_config(self, value):
        is_valid, error = validate_fields_config(value)
        if not is_valid:
            raise serializers.ValidationError(error)
        return value

    def validate_default_priority(self, value):
        if value in (None, ""):
            return None
        if value not in ("low", "medium", "high", "urgent", "none"):
            raise serializers.ValidationError("Invalid priority.")
        return value


class IntakeIssueSerializer(BaseSerializer):
    issue = IssueIntakeSerializer(read_only=True)
    form_title = serializers.CharField(source="form.title", read_only=True, default=None)

    class Meta:
        model = IntakeIssue
        fields = [
            "id",
            "status",
            "duplicate_to",
            "snoozed_till",
            "source",
            "source_name",
            "source_email",
            "tracking_token",
            "form",
            "form_title",
            "custom_fields_data",
            "decided_at",
            "issue",
            "created_by",
        ]
        read_only_fields = [
            "project",
            "workspace",
            "source_name",
            "source_email",
            "tracking_token",
            "form",
            "custom_fields_data",
            "decided_at",
        ]

    def validate_duplicate_to(self, value):
        # A duplicate can only be a work item of the intake's own project
        if value and value.project_id != self.instance.project_id:
            raise serializers.ValidationError("Work item must belong to the same project")
        return value

    def validate(self, attrs):
        """
        Validate that if status is being changed to accepted (1),
        the project has a default state to transition to.
        """

        if attrs.get("snoozed_till"):
            attrs["snoozed_till"] = (
                snooze_day_start(self.initial_data.get("snoozed_till"), self.instance.project_id)
                or attrs["snoozed_till"]
            )

        # Check if status is being updated to accepted
        if attrs.get("status") == 1:
            intake_issue = self.instance
            issue = intake_issue.issue

            # Check if issue is in TRIAGE state
            if issue.state and issue.state.group == StateGroup.TRIAGE.value:
                # Verify default state exists before allowing the update
                default_state = State.objects.filter(
                    workspace=intake_issue.workspace, project=intake_issue.project, default=True
                ).first()

                if not default_state:
                    raise serializers.ValidationError(
                        {"status": "Cannot accept intake issue: No default state found for the project"}
                    )

        return attrs

    def update(self, instance, validated_data):
        previous_status = instance.status
        new_status = validated_data.get("status", previous_status)
        if new_status != previous_status and new_status in (-1, 1, 2):
            validated_data["decided_at"] = timezone.now()
        elif new_status != previous_status and new_status in (-2, 0):
            validated_data["decided_at"] = None

        # Update the intake issue
        instance = super().update(instance, validated_data)

        # If status is accepted (1), transition the issue state from TRIAGE to default
        if validated_data.get("status") == 1:
            issue = instance.issue
            if issue.state and issue.state.group == StateGroup.TRIAGE.value:
                # Get the default project state
                default_state = State.objects.filter(
                    workspace=instance.workspace, project=instance.project, default=True
                ).first()
                if default_state:
                    issue.state = default_state
                    issue.save()

        return instance

    def to_representation(self, instance):
        # Pass the annotated fields to the Issue instance if they exist
        if hasattr(instance, "label_ids"):
            instance.issue.label_ids = instance.label_ids
        return super().to_representation(instance)


class IntakeIssueDetailSerializer(BaseSerializer):
    issue = IssueDetailSerializer(read_only=True)
    duplicate_issue_detail = IssueIntakeSerializer(read_only=True, source="duplicate_to")
    form_title = serializers.CharField(source="form.title", read_only=True, default=None)
    form_fields_config = serializers.JSONField(source="form.fields_config", read_only=True, default=list)

    class Meta:
        model = IntakeIssue
        fields = [
            "id",
            "status",
            "duplicate_to",
            "snoozed_till",
            "duplicate_issue_detail",
            "source",
            "source_name",
            "source_email",
            "tracking_token",
            "form",
            "form_title",
            "form_fields_config",
            "custom_fields_data",
            "decided_at",
            "issue",
        ]
        read_only_fields = ["project", "workspace"]

    def to_representation(self, instance):
        # Pass the annotated fields to the Issue instance if they exist
        if hasattr(instance, "assignee_ids"):
            instance.issue.assignee_ids = instance.assignee_ids
        if hasattr(instance, "label_ids"):
            instance.issue.label_ids = instance.label_ids

        return super().to_representation(instance)


class IntakeIssueLiteSerializer(BaseSerializer):
    class Meta:
        model = IntakeIssue
        fields = ["id", "status", "duplicate_to", "snoozed_till", "source", "source_name", "source_email"]
        read_only_fields = fields


class IssueStateIntakeSerializer(BaseSerializer):
    state_detail = StateLiteSerializer(read_only=True, source="state")
    project_detail = ProjectLiteSerializer(read_only=True, source="project")
    label_details = LabelLiteSerializer(read_only=True, source="labels", many=True)
    assignee_details = UserLiteSerializer(read_only=True, source="assignees", many=True)
    sub_issues_count = serializers.IntegerField(read_only=True)
    issue_intake = IntakeIssueLiteSerializer(read_only=True, many=True)

    class Meta:
        model = Issue
        fields = "__all__"
