/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

// plane imports
import { API_BASE_URL } from "@plane/constants";
import type { TIntakeForm, TIntakeSettings } from "@plane/types";
// services
import { APIService } from "@/services/api.service";

export class IntakeSettingsService extends APIService {
  constructor() {
    super(API_BASE_URL);
  }

  async retrieve(workspaceSlug: string, projectId: string): Promise<TIntakeSettings> {
    return this.get(`/api/workspaces/${workspaceSlug}/projects/${projectId}/intakes/`)
      .then((response) => response?.data)
      .catch((error) => {
        throw error?.response?.data;
      });
  }

  async update(
    workspaceSlug: string,
    projectId: string,
    intakeId: string,
    data: Partial<
      Pick<
        TIntakeSettings,
        "is_in_app_enabled" | "is_forms_enabled" | "is_email_enabled" | "default_assignees" | "description"
      >
    >
  ): Promise<TIntakeSettings> {
    return this.patch(`/api/workspaces/${workspaceSlug}/projects/${projectId}/intakes/${intakeId}/`, data)
      .then((response) => response?.data)
      .catch((error) => {
        throw error?.response?.data;
      });
  }

  async renewFormUrl(workspaceSlug: string, projectId: string, intakeId: string): Promise<TIntakeSettings> {
    return this.post(`/api/workspaces/${workspaceSlug}/projects/${projectId}/intakes/${intakeId}/renew-form-url/`)
      .then((response) => response?.data)
      .catch((error) => {
        throw error?.response?.data;
      });
  }

  async renewEmail(workspaceSlug: string, projectId: string, intakeId: string): Promise<TIntakeSettings> {
    return this.post(`/api/workspaces/${workspaceSlug}/projects/${projectId}/intakes/${intakeId}/renew-email/`)
      .then((response) => response?.data)
      .catch((error) => {
        throw error?.response?.data;
      });
  }

  async listForms(workspaceSlug: string, projectId: string): Promise<TIntakeForm[]> {
    return this.get(`/api/workspaces/${workspaceSlug}/projects/${projectId}/intake-forms/`)
      .then((response) => response?.data)
      .catch((error) => {
        throw error?.response?.data;
      });
  }

  async createForm(
    workspaceSlug: string,
    projectId: string,
    data: Pick<
      TIntakeForm,
      "title" | "description" | "is_enabled" | "include_description" | "default_priority" | "fields_config"
    >
  ): Promise<TIntakeForm> {
    return this.post(`/api/workspaces/${workspaceSlug}/projects/${projectId}/intake-forms/`, data)
      .then((response) => response?.data)
      .catch((error) => {
        throw error?.response?.data;
      });
  }

  async updateForm(
    workspaceSlug: string,
    projectId: string,
    formId: string,
    data: Partial<
      Pick<
        TIntakeForm,
        "title" | "description" | "is_enabled" | "include_description" | "default_priority" | "fields_config"
      >
    >
  ): Promise<TIntakeForm> {
    return this.patch(`/api/workspaces/${workspaceSlug}/projects/${projectId}/intake-forms/${formId}/`, data)
      .then((response) => response?.data)
      .catch((error) => {
        throw error?.response?.data;
      });
  }

  async renewCustomFormUrl(workspaceSlug: string, projectId: string, formId: string): Promise<TIntakeForm> {
    return this.post(`/api/workspaces/${workspaceSlug}/projects/${projectId}/intake-forms/${formId}/renew-url/`)
      .then((response) => response?.data)
      .catch((error) => {
        throw error?.response?.data;
      });
  }

  async deleteForm(workspaceSlug: string, projectId: string, formId: string): Promise<void> {
    return this.delete(`/api/workspaces/${workspaceSlug}/projects/${projectId}/intake-forms/${formId}/`)
      .then((response) => response?.data)
      .catch((error) => {
        throw error?.response?.data;
      });
  }
}

export const intakeSettingsService = new IntakeSettingsService();
