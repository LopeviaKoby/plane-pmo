# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

# Python imports
import re
from datetime import date

# Django imports
from django.db import transaction

ALLOWED_FIELD_TYPES = (
    "text",
    "textarea",
    "number",
    "select",
    "multiselect",
    "checkbox",
    "date",
    "slider",
)

FIELD_KEY_PATTERN = re.compile(r"^[a-zA-Z0-9_-]{1,64}$")


def validate_fields_config(fields_config):
    """Validate the JSON schema of custom intake form fields."""
    if not isinstance(fields_config, list):
        return False, "fields_config must be a list."

    seen_keys = set()
    for idx, field in enumerate(fields_config):
        if not isinstance(field, dict):
            return False, f"Field at index {idx} must be an object."

        key = field.get("key")
        label = field.get("label")
        field_type = field.get("type")

        if not isinstance(key, str) or not FIELD_KEY_PATTERN.match(key):
            return False, f"Field at index {idx} has an invalid key."
        if key in seen_keys:
            return False, f"Duplicate field key '{key}'."
        seen_keys.add(key)

        if not isinstance(label, str) or not label.strip():
            return False, f"Field '{key}' requires a non-empty label."

        if field_type not in ALLOWED_FIELD_TYPES:
            return False, f"Field '{key}' has unsupported type '{field_type}'."

        if field_type in ("select", "multiselect"):
            options = field.get("options")
            if not isinstance(options, list) or len(options) == 0 or not all(isinstance(o, str) and o.strip() for o in options):
                return False, f"Field '{key}' requires a non-empty list of string options."

    return True, None


def validate_custom_fields_data(fields_config, submitted_data):
    """Validate submitted custom field values against a form's fields_config.

    Returns (cleaned_data, errors_dict).
    """
    if submitted_data is None:
        submitted_data = {}
    if not isinstance(submitted_data, dict):
        return {}, {"custom_fields_data": "Must be a JSON object."}

    cleaned = {}
    errors = {}

    for field in fields_config or []:
        key = field.get("key")
        label = field.get("label", key)
        field_type = field.get("type")
        required = bool(field.get("required", False))
        value = submitted_data.get(key)

        # Treat None, empty string, or empty list as missing.
        # Note: 0 (for slider/number) and False (for checkbox) count as provided values.
        is_missing = value is None or value == "" or (isinstance(value, list) and len(value) == 0)
        if is_missing:
            if required:
                errors[key] = f"{label} is required."
            continue

        if field_type in ("text", "textarea"):
            if not isinstance(value, str):
                errors[key] = f"{label} must be text."
            else:
                cleaned[key] = value.strip()[:5000]

        elif field_type == "number":
            if isinstance(value, bool) or not isinstance(value, (int, float)):
                try:
                    cleaned[key] = float(value)
                except (TypeError, ValueError):
                    errors[key] = f"{label} must be a number."
            else:
                cleaned[key] = value

        elif field_type == "slider":
            if isinstance(value, bool):
                errors[key] = f"{label} must be an integer between 0 and 10."
            else:
                try:
                    int_val = int(value)
                    if int_val != float(value) or int_val < 0 or int_val > 10:
                        errors[key] = f"{label} must be a whole number between 0 and 10."
                    else:
                        cleaned[key] = int_val
                except (TypeError, ValueError):
                    errors[key] = f"{label} must be a whole number between 0 and 10."

        elif field_type == "checkbox":
            if not isinstance(value, bool):
                errors[key] = f"{label} must be true or false."
            else:
                cleaned[key] = value

        elif field_type == "select":
            options = field.get("options", [])
            if not isinstance(value, str) or value not in options:
                errors[key] = f"{label} must be one of the available options."
            else:
                cleaned[key] = value

        elif field_type == "multiselect":
            options = set(field.get("options", []))
            if not isinstance(value, list) or not all(isinstance(item, str) and item in options for item in value):
                errors[key] = f"{label} contains invalid selections."
            else:
                cleaned[key] = list(dict.fromkeys(value))

        elif field_type == "date":
            if not isinstance(value, str):
                errors[key] = f"{label} must be a date string (YYYY-MM-DD)."
            else:
                try:
                    date.fromisoformat(value)
                    cleaned[key] = value
                except ValueError:
                    errors[key] = f"{label} must use YYYY-MM-DD format."

    return cleaned, errors


def apply_intake_default_assignees(intake, issue):
    """Auto-assign intake responsible members if no assignees were explicitly provided."""
    if not intake or not issue:
        return []
    if issue.assignees.exists():
        return []
    default_user_ids = list(intake.default_assignees.values_list("id", flat=True))
    if not default_user_ids:
        return []
    with transaction.atomic():
        from plane.db.models import IssueAssignee

        existing_ids = set(
            IssueAssignee.objects.filter(issue=issue, assignee_id__in=default_user_ids).values_list(
                "assignee_id", flat=True
            )
        )
        to_create = [
            IssueAssignee(
                issue=issue,
                assignee_id=uid,
                project_id=issue.project_id,
                workspace_id=issue.workspace_id,
            )
            for uid in default_user_ids
            if uid not in existing_ids
        ]
        if to_create:
            IssueAssignee.objects.bulk_create(to_create)
    return default_user_ids
