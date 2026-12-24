# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from django.urls import path


from plane.space.views import (
    IntakeIssuePublicViewSet,
    PublicIntakeFormView,
    PublicIntakeFormSubmitView,
    PublicIntakeTrackView,
    BrevoIntakeEmailWebhookView,
    WorkspaceProjectDeployBoardEndpoint,
)


urlpatterns = [
    path(
        "anchor/<str:anchor>/intakes/<uuid:intake_id>/intake-issues/",
        IntakeIssuePublicViewSet.as_view({"get": "list", "post": "create"}),
        name="intake-issue",
    ),
    path(
        "anchor/<str:anchor>/intakes/<uuid:intake_id>/inbox-issues/",
        IntakeIssuePublicViewSet.as_view({"get": "list", "post": "create"}),
        name="inbox-issue",
    ),
    path(
        "anchor/<str:anchor>/intakes/<uuid:intake_id>/intake-issues/<uuid:pk>/",
        IntakeIssuePublicViewSet.as_view({"get": "retrieve", "patch": "partial_update", "delete": "destroy"}),
        name="intake-issue",
    ),
    path(
        "intake-forms/<str:anchor>/",
        PublicIntakeFormView.as_view(),
        name="public-intake-form-detail",
    ),
    path(
        "intake-forms/<str:anchor>/submit/",
        PublicIntakeFormSubmitView.as_view(),
        name="public-intake-form-submit",
    ),
    path(
        "intake-track/<str:tracking_token>/",
        PublicIntakeTrackView.as_view(),
        name="public-intake-track",
    ),
    path(
        "intake-email/webhook/",
        BrevoIntakeEmailWebhookView.as_view(),
        name="public-intake-email-webhook",
    ),
    path(
        "workspaces/<str:slug>/project-boards/",
        WorkspaceProjectDeployBoardEndpoint.as_view(),
        name="workspace-project-boards",
    ),
]
