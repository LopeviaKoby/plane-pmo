# Copyright (c) 2023-present Plane Software, Inc. and contributors
# SPDX-License-Identifier: AGPL-3.0-only
# See the LICENSE file for details.

import pytest

from plane.utils.intake_forms import validate_custom_fields_data, validate_fields_config


@pytest.mark.unit
class TestIntakeFormValidators:
    def test_validate_fields_config_accepts_all_supported_types(self):
        config = [
            {"key": "summary", "label": "Resumen", "type": "text", "required": True},
            {"key": "details", "label": "Detalles", "type": "textarea", "required": False},
            {"key": "count", "label": "Cantidad", "type": "number", "required": False},
            {"key": "severity", "label": "Severidad", "type": "select", "required": True, "options": ["Baja", "Alta"]},
            {"key": "areas", "label": "Áreas", "type": "multiselect", "required": False, "options": ["Web", "API"]},
            {"key": "blocking", "label": "Bloqueante", "type": "checkbox", "required": False},
            {"key": "occurred_on", "label": "Fecha", "type": "date", "required": False},
            {"key": "impact", "label": "Impacto", "type": "slider", "required": True},
        ]
        is_valid, error = validate_fields_config(config)
        assert is_valid is True
        assert error is None

    def test_validate_fields_config_rejects_duplicate_keys(self):
        config = [
            {"key": "severity", "label": "Severidad 1", "type": "text", "required": False},
            {"key": "severity", "label": "Severidad 2", "type": "text", "required": False},
        ]
        is_valid, error = validate_fields_config(config)
        assert is_valid is False
        assert "Duplicate field key" in error

    def test_validate_custom_fields_data_slider_zero_counts_as_answer(self):
        config = [{"key": "impact", "label": "Impacto", "type": "slider", "required": True}]
        cleaned, errors = validate_custom_fields_data(config, {"impact": 0})
        assert errors == {}
        assert cleaned == {"impact": 0}

    def test_validate_custom_fields_data_rejects_missing_required_and_bad_slider(self):
        config = [
            {"key": "severity", "label": "Severidad", "type": "select", "required": True, "options": ["Baja", "Alta"]},
            {"key": "impact", "label": "Impacto", "type": "slider", "required": False},
        ]
        _, errors = validate_custom_fields_data(config, {"impact": 11})
        assert "severity" in errors
        assert "impact" in errors
