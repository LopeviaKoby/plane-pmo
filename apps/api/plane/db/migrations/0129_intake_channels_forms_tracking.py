# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

# Generated manually for Intake channels, IntakeForm (v1), Responsibility, and tracking

import uuid

import django.db.models.deletion
from django.conf import settings
from django.db import migrations, models

import plane.db.models.intake


class Migration(migrations.Migration):

    dependencies = [
        ("db", "0128_profile_comment_submit_shortcut"),
        migrations.swappable_dependency(settings.AUTH_USER_MODEL),
    ]

    operations = [
        migrations.AddField(
            model_name="intake",
            name="is_in_app_enabled",
            field=models.BooleanField(default=True),
        ),
        migrations.AddField(
            model_name="intake",
            name="is_forms_enabled",
            field=models.BooleanField(default=False),
        ),
        migrations.AddField(
            model_name="intake",
            name="is_email_enabled",
            field=models.BooleanField(default=False),
        ),
        migrations.AddField(
            model_name="intake",
            name="form_anchor",
            field=models.CharField(blank=True, db_index=True, max_length=64, null=True, unique=True),
        ),
        migrations.AddField(
            model_name="intake",
            name="email_token",
            field=models.CharField(blank=True, db_index=True, max_length=64, null=True, unique=True),
        ),
        migrations.AddField(
            model_name="intake",
            name="default_assignees",
            field=models.ManyToManyField(
                blank=True,
                related_name="intake_responsibilities",
                to=settings.AUTH_USER_MODEL,
            ),
        ),
        migrations.CreateModel(
            name="IntakeForm",
            fields=[
                ("created_at", models.DateTimeField(auto_now_add=True, verbose_name="Created At")),
                ("updated_at", models.DateTimeField(auto_now=True, verbose_name="Last Modified At")),
                ("deleted_at", models.DateTimeField(blank=True, null=True, verbose_name="Deleted At")),
                (
                    "id",
                    models.UUIDField(
                        db_index=True,
                        default=uuid.uuid4,
                        editable=False,
                        primary_key=True,
                        serialize=False,
                        unique=True,
                    ),
                ),
                ("title", models.CharField(max_length=255)),
                ("description", models.TextField(blank=True, default="")),
                (
                    "anchor",
                    models.CharField(
                        db_index=True,
                        default=plane.db.models.intake.generate_intake_token,
                        max_length=64,
                        unique=True,
                    ),
                ),
                ("is_enabled", models.BooleanField(default=True)),
                ("include_description", models.BooleanField(default=True)),
                ("default_priority", models.CharField(blank=True, max_length=20, null=True)),
                ("fields_config", models.JSONField(blank=True, default=list)),
                (
                    "created_by",
                    models.ForeignKey(
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="%(class)s_created_by",
                        to=settings.AUTH_USER_MODEL,
                        verbose_name="Created By",
                    ),
                ),
                (
                    "intake",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="forms",
                        to="db.intake",
                    ),
                ),
                (
                    "project",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="project_%(class)s",
                        to="db.project",
                    ),
                ),
                (
                    "updated_by",
                    models.ForeignKey(
                        null=True,
                        on_delete=django.db.models.deletion.SET_NULL,
                        related_name="%(class)s_updated_by",
                        to=settings.AUTH_USER_MODEL,
                        verbose_name="Last Modified By",
                    ),
                ),
                (
                    "workspace",
                    models.ForeignKey(
                        on_delete=django.db.models.deletion.CASCADE,
                        related_name="workspace_%(class)s",
                        to="db.workspace",
                    ),
                ),
            ],
            options={
                "verbose_name": "Intake Form",
                "verbose_name_plural": "Intake Forms",
                "db_table": "intake_forms",
                "ordering": ("-created_at",),
            },
        ),
        migrations.AddField(
            model_name="intakeissue",
            name="source_name",
            field=models.CharField(blank=True, max_length=255, null=True),
        ),
        migrations.AddField(
            model_name="intakeissue",
            name="tracking_token",
            field=models.CharField(blank=True, db_index=True, max_length=64, null=True, unique=True),
        ),
        migrations.AddField(
            model_name="intakeissue",
            name="form",
            field=models.ForeignKey(
                blank=True,
                null=True,
                on_delete=django.db.models.deletion.SET_NULL,
                related_name="intake_issues",
                to="db.intakeform",
            ),
        ),
        migrations.AddField(
            model_name="intakeissue",
            name="custom_fields_data",
            field=models.JSONField(blank=True, default=dict),
        ),
        migrations.AddField(
            model_name="intakeissue",
            name="decided_at",
            field=models.DateTimeField(blank=True, null=True),
        ),
    ]
