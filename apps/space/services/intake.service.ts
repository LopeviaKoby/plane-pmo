/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import axios from "axios";
import { API_BASE_URL } from "@plane/constants";
import type {
  TPublicIntakeFormConfig,
  TPublicIntakeSubmitResponse,
  TPublicIntakeTrackResponse,
} from "@/types/intake";

const client = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: false,
});

export const publicIntakeService = {
  async getFormConfig(anchor: string): Promise<TPublicIntakeFormConfig> {
    const res = await client.get<TPublicIntakeFormConfig>(`/api/public/intake-forms/${anchor}/`);
    return res.data;
  },

  async submitForm(anchor: string, payload: {
    name: string;
    email: string;
    title: string;
    description_html: string;
    priority: string;
    custom_fields_data: Record<string, unknown>;
  }): Promise<TPublicIntakeSubmitResponse> {
    const res = await client.post<TPublicIntakeSubmitResponse>(`/api/public/intake-forms/${anchor}/submit/`, payload);
    return res.data;
  },

  async getTrackingDetails(token: string): Promise<TPublicIntakeTrackResponse> {
    const res = await client.get<TPublicIntakeTrackResponse>(`/api/public/intake-track/${token}/`);
    return res.data;
  },
};
