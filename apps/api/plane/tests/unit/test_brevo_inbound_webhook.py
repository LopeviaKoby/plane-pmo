# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

from unittest.mock import Mock, patch

import pytest
from django.test import RequestFactory, override_settings

from plane.settings.storage import S3Storage
from plane.space.views.intake_public import BrevoIntakeEmailWebhookView, _is_allowed_attachment


@pytest.mark.unit
class TestBrevoInboundWebhookSecurity:
    def setup_method(self):
        self.factory = RequestFactory()
        self.view = BrevoIntakeEmailWebhookView()

    @override_settings(INTAKE_EMAIL_WEBHOOK_SECRET="unit-test-webhook-secret")
    def test_authorizes_bearer_and_custom_header_rejects_query_token(self):
        req_bearer = self.factory.post(
            "/api/public/intake-email/webhook/",
            HTTP_AUTHORIZATION="Bearer unit-test-webhook-secret",
        )
        assert self.view._is_authorized(req_bearer) is True

        req_header = self.factory.post(
            "/api/public/intake-email/webhook/",
            HTTP_X_INTAKE_WEBHOOK_SECRET="unit-test-webhook-secret",
        )
        assert self.view._is_authorized(req_header) is True

        # Query-string token must be rejected to prevent secret leakage in logs
        req_query = self.factory.post("/api/public/intake-email/webhook/?token=unit-test-webhook-secret")
        req_query.query_params = {"token": "unit-test-webhook-secret"}
        assert self.view._is_authorized(req_query) is False

    @override_settings(INTAKE_EMAIL_WEBHOOK_SECRET="")
    def test_rejects_when_secret_unset(self):
        req = self.factory.post(
            "/api/public/intake-email/webhook/",
            HTTP_AUTHORIZATION="Bearer anything",
        )
        assert self.view._is_authorized(req) is False

    @override_settings(INTAKE_EMAIL_DOMAIN="intake.example.com")
    @patch("plane.space.views.intake_public.get_email_configuration")
    def test_anti_loop_blocks_own_domain_sender_and_auto_submitted(self, mock_email_cfg):
        mock_email_cfg.return_value = ("", "", "", "587", "1", "0", "noreply@example.com")

        assert self.view._is_auto_or_loop_email({}, "bot-abc@intake.example.com") is True
        assert self.view._is_auto_or_loop_email({}, "noreply@example.com") is True
        assert self.view._is_auto_or_loop_email({"Headers": {"Auto-Submitted": "auto-replied"}}, "u@ext.com") is True
        assert self.view._is_auto_or_loop_email({"Headers": {"Precedence": "bulk"}}, "u@ext.com") is True
        assert self.view._is_auto_or_loop_email({"Headers": {"Auto-Submitted": "no"}}, "user@example.com") is False

    @override_settings(FILE_SIZE_LIMIT=1024, ATTACHMENT_MIME_TYPES=["image/png", "application/pdf"])
    def test_attachment_validation_enforces_mime_and_size(self):
        assert _is_allowed_attachment("image/png", 512) is True
        assert _is_allowed_attachment("image/png; charset=utf-8", 512) is True
        assert _is_allowed_attachment("image/svg+xml", 512) is False
        assert _is_allowed_attachment("text/html", 512) is False
        assert _is_allowed_attachment("image/png", 2048) is False
        assert _is_allowed_attachment("image/png", 0) is False


@pytest.mark.unit
class TestS3PathStyleAddressing:
    @patch("plane.settings.storage.boto3")
    def test_path_style_is_forwarded_to_boto_config(self, mock_boto3, monkeypatch):
        monkeypatch.setenv("USE_MINIO", "0")
        monkeypatch.setenv("AWS_S3_ENDPOINT_URL", "https://assets.example.com")
        monkeypatch.setenv("AWS_S3_ADDRESSING_STYLE", "path")
        monkeypatch.setenv("AWS_REGION", "us-east-1")
        monkeypatch.setenv("AWS_ACCESS_KEY_ID", "unit-test-access-key")
        monkeypatch.setenv("AWS_SECRET_ACCESS_KEY", "unit-test-secret")
        monkeypatch.setenv("AWS_S3_BUCKET_NAME", "uploads")
        mock_boto3.client.return_value = Mock()

        storage = S3Storage()
        assert storage.addressing_style == "path"
        cfg_kwargs = mock_boto3.session.Config.call_args.kwargs
        assert cfg_kwargs["signature_version"] == "s3v4"
        assert cfg_kwargs["s3"] == {"addressing_style": "path"}
