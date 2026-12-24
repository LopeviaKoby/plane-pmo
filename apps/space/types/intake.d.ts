/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

export type TIntakeFormFieldType =
  | "text"
  | "textarea"
  | "number"
  | "select"
  | "multiselect"
  | "checkbox"
  | "date"
  | "slider";

export type TIntakeFormFieldConfig = {
  key: string;
  label: string;
  type: TIntakeFormFieldType;
  required: boolean;
  options?: string[];
};

export type TPublicIntakeFormConfig = {
  anchor: string;
  is_custom: boolean;
  form_id: string | null;
  title: string;
  description: string;
  include_description: boolean;
  default_priority: string;
  fields_config: TIntakeFormFieldConfig[];
  project: {
    id: string;
    name: string;
    identifier: string;
    logo_props?: Record<string, unknown>;
  };
};

export type TPublicIntakeSubmitResponse = {
  id: string;
  sequence_id: number;
  code: string;
  tracking_token: string;
  tracking_url: string;
  message: string;
};

export type TPublicIntakeTrackResponse = {
  code: string;
  title: string;
  description_html: string;
  status: number;
  status_key: "pending" | "declined" | "snoozed" | "accepted" | "duplicate";
  status_label: string;
  source: string;
  form_title: string | null;
  source_name: string | null;
  priority: string;
  project: {
    name: string;
    identifier: string;
    logo_props?: Record<string, unknown>;
  };
  custom_fields: Array<{
    key: string;
    label: string;
    type: string;
    value: unknown;
  }>;
  created_at: string;
  updated_at: string;
  decided_at: string | null;
  public_comments: Array<{
    id: string;
    comment_html: string;
    author_name: string;
    created_at: string;
  }>;
};

export type TIntakeIssueForm = {
  name: string;
  email: string;
  username: string;
  description_html: string;
};
