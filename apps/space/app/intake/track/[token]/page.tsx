/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { publicIntakeService } from "@/services/intake.service";
import type { TPublicIntakeTrackResponse } from "@/types/intake";

const STATUS_BADGE_CLASSES: Record<TPublicIntakeTrackResponse["status_key"], string> = {
  pending: "bg-amber-100 text-amber-800 border-amber-200",
  snoozed: "bg-blue-100 text-blue-800 border-blue-200",
  accepted: "bg-emerald-100 text-emerald-800 border-emerald-200",
  declined: "bg-rose-100 text-rose-800 border-rose-200",
  duplicate: "bg-slate-100 text-slate-700 border-slate-200",
};

export default function PublicIntakeTrackPage() {
  const { token } = useParams();
  const [details, setDetails] = useState<TPublicIntakeTrackResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    let active = true;
    setLoading(true);
    setError(null);
    publicIntakeService
      .getTrackingDetails(token)
      .then((data) => {
        if (active) setDetails(data);
      })
      .catch(() => {
        if (active) setError("No se encontró ninguna solicitud para este enlace de seguimiento.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-2 p-6 text-sm text-tertiary">
        {/* i18n-ignore: internal Spanish UI copy */}
        Cargando seguimiento...
      </div>
    );
  }

  if (error || !details) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-2 p-6">
        <div className="max-w-md rounded-xl border border-subtle bg-surface-1 p-8 text-center shadow-sm">
          {/* i18n-ignore: internal Spanish UI copy */}
          <h1 className="text-lg font-semibold text-primary">Enlace no válido</h1>
          <p className="mt-2 text-sm text-tertiary">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-2 px-4 py-10">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 rounded-xl border border-subtle bg-surface-1 p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-subtle pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-tertiary">
              <span>{details.project.name}</span>
              <span>•</span>
              <span className="font-mono">{details.code}</span>
              {details.form_title && (
                <>
                  <span>•</span>
                  <span>{details.form_title}</span>
                </>
              )}
            </div>
            <h1 className="mt-1.5 text-xl font-semibold text-primary">{details.title}</h1>
          </div>
          <span
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${
              STATUS_BADGE_CLASSES[details.status_key] || STATUS_BADGE_CLASSES.pending
            }`}
          >
            {details.status_label}
          </span>
        </div>

        <div className="flex flex-wrap gap-4 text-xs text-tertiary">
          {/* i18n-ignore: internal Spanish UI copy */}
          <span>Enviada: {new Date(details.created_at).toLocaleString()}</span>
          {/* i18n-ignore: internal Spanish UI copy */}
          <span>Última actualización: {new Date(details.updated_at).toLocaleString()}</span>
        </div>

        {details.description_html && details.description_html !== "<p></p>" && (
          <div className="rounded-md border border-subtle bg-surface-2/40 p-4">
            {/* i18n-ignore: internal Spanish UI copy */}
            <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-tertiary">Descripción</h2>
            <div
              className="prose prose-sm max-w-none text-primary"
              dangerouslySetInnerHTML={{ __html: details.description_html }}
            />
          </div>
        )}

        {details.custom_fields.length > 0 && (
          <div className="rounded-md border border-subtle bg-surface-2/40 p-4">
            {/* i18n-ignore: internal Spanish UI copy */}
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-tertiary">Datos enviados</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {details.custom_fields.map((field) => (
                <div key={field.key} className="flex flex-col">
                  <span className="text-xs font-medium text-tertiary">{field.label}</span>
                  <span className="text-sm text-primary">
                    {Array.isArray(field.value)
                      ? field.value.join(", ")
                      : typeof field.value === "boolean"
                        ? field.value
                          ? "Sí"
                          : "No"
                        : String(field.value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-subtle pt-4">
          {/* i18n-ignore: internal Spanish UI copy */}
          <h2 className="mb-3 text-sm font-semibold text-primary">Actualizaciones y comentarios públicos</h2>
          {details.public_comments.length === 0 ? (
            /* i18n-ignore: internal Spanish UI copy */
            <p className="text-sm text-tertiary">Aún no hay respuestas públicas del equipo.</p>
          ) : (
            <div className="flex flex-col gap-3">
              {details.public_comments.map((comment) => (
                <div key={comment.id} className="rounded-md border border-subtle bg-surface-2/30 p-3">
                  <div className="mb-1.5 flex items-center justify-between text-xs text-tertiary">
                    <span className="font-medium text-primary">{comment.author_name}</span>
                    <span>{new Date(comment.created_at).toLocaleString()}</span>
                  </div>
                  <div
                    className="prose prose-sm max-w-none text-primary"
                    dangerouslySetInnerHTML={{ __html: comment.comment_html }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
