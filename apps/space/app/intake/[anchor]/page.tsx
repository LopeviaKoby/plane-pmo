/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { publicIntakeService } from "@/services/intake.service";
import type {
  TIntakeFormFieldConfig,
  TPublicIntakeFormConfig,
  TPublicIntakeSubmitResponse,
} from "@/types/intake";

export default function PublicIntakeFormPage() {
  const { anchor } = useParams();

  const [config, setConfig] = useState<TPublicIntakeFormConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundError, setNotFoundError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("none");
  const [customValues, setCustomValues] = useState<Record<string, unknown>>({});

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<TPublicIntakeSubmitResponse | null>(null);

  useEffect(() => {
    if (!anchor) return;
    let active = true;
    setLoading(true);
    setNotFoundError(null);
    publicIntakeService
      .getFormConfig(anchor)
      .then((data) => {
        if (!active) return;
        setConfig(data);
        setPriority(data.default_priority || "none");
        const defaults: Record<string, unknown> = {};
        (data.fields_config || []).forEach((f) => {
          if (f.type === "slider") defaults[f.key] = 0;
          if (f.type === "checkbox") defaults[f.key] = false;
          if (f.type === "multiselect") defaults[f.key] = [];
        });
        setCustomValues(defaults);
      })
      .catch(() => {
        if (!active) return;
        setNotFoundError("Este formulario no existe o está desactivado.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [anchor]);

  const setCustomValue = (key: string, value: unknown) => {
    setCustomValues((prev) => ({ ...prev, [key]: value }));
  };

  const toggleMultiselectOption = (key: string, option: string) => {
    setCustomValues((prev) => {
      const current = Array.isArray(prev[key]) ? (prev[key] as string[]) : [];
      const next = current.includes(option) ? current.filter((o) => o !== option) : [...current, option];
      return { ...prev, [key]: next };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!anchor || !config) return;
    setFieldErrors({});
    setGeneralError(null);
    setSubmitting(true);

    const descriptionHtml = description.trim()
      ? `<p>${description
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/\n/g, "<br/>")}</p>`
      : "<p></p>";

    try {
      const res = await publicIntakeService.submitForm(anchor, {
        name: name.trim(),
        email: email.trim(),
        title: title.trim(),
        description_html: descriptionHtml,
        priority,
        custom_fields_data: customValues,
      });
      setSubmitted(res);
    } catch (err: unknown) {
      const axiosErr = err as { response?: { data?: { errors?: Record<string, string>; error?: string } } };
      const apiErrors = axiosErr?.response?.data?.errors;
      if (apiErrors) {
        setFieldErrors(apiErrors);
      } else {
        setGeneralError(
          axiosErr?.response?.data?.error || "Ocurrió un error al enviar la solicitud. Inténtalo nuevamente."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const renderCustomField = (field: TIntakeFormFieldConfig) => {
    const val = customValues[field.key];
    const error = fieldErrors[field.key];

    return (
      <div key={field.key} className="flex flex-col gap-1.5">
        <label className="text-sm font-medium text-primary">
          {field.label}
          {field.required && <span className="ml-1 text-red-500">*</span>}
        </label>

        {field.type === "text" && (
          <input
            type="text"
            value={typeof val === "string" ? val : ""}
            onChange={(e) => setCustomValue(field.key, e.target.value)}
            required={field.required}
            className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-sm text-primary outline-none focus:border-accent-strong"
          />
        )}

        {field.type === "textarea" && (
          <textarea
            rows={3}
            value={typeof val === "string" ? val : ""}
            onChange={(e) => setCustomValue(field.key, e.target.value)}
            required={field.required}
            className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-sm text-primary outline-none focus:border-accent-strong"
          />
        )}

        {field.type === "number" && (
          <input
            type="number"
            value={val === undefined || val === null ? "" : String(val)}
            onChange={(e) => setCustomValue(field.key, e.target.value === "" ? "" : Number(e.target.value))}
            required={field.required}
            className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-sm text-primary outline-none focus:border-accent-strong"
          />
        )}

        {field.type === "date" && (
          <input
            type="date"
            value={typeof val === "string" ? val : ""}
            onChange={(e) => setCustomValue(field.key, e.target.value)}
            required={field.required}
            className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-sm text-primary outline-none focus:border-accent-strong"
          />
        )}

        {field.type === "select" && (
          <select
            value={typeof val === "string" ? val : ""}
            onChange={(e) => setCustomValue(field.key, e.target.value)}
            required={field.required}
            className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-sm text-primary outline-none focus:border-accent-strong"
          >
            {/* i18n-ignore: internal Spanish UI copy */}
            <option value="">Selecciona una opción...</option>
            {(field.options || []).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        )}

        {field.type === "multiselect" && (
          <div className="flex flex-wrap gap-2">
            {(field.options || []).map((opt) => {
              const selected = Array.isArray(val) && val.includes(opt);
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => toggleMultiselectOption(field.key, opt)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                    selected
                      ? "border-accent-strong bg-accent-subtle text-accent-primary"
                      : "border-subtle bg-surface-2 text-secondary hover:text-primary"
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {field.type === "checkbox" && (
          <label className="flex items-center gap-2 text-sm text-secondary">
            <input
              type="checkbox"
              checked={Boolean(val)}
              onChange={(e) => setCustomValue(field.key, e.target.checked)}
            />
            {/* i18n-ignore: internal Spanish UI copy */}
            <span>Sí</span>
          </label>
        )}

        {field.type === "slider" && (
          <div className="flex items-center gap-3">
            <input
              type="range"
              min={0}
              max={10}
              step={1}
              value={typeof val === "number" ? val : 0}
              onChange={(e) => setCustomValue(field.key, Number(e.target.value))}
              className="flex-1"
            />
            <span className="w-8 text-center text-sm font-semibold text-primary">
              {typeof val === "number" ? val : 0}
            </span>
          </div>
        )}

        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-2 p-6 text-sm text-tertiary">
        {/* i18n-ignore: internal Spanish UI copy */}
        Cargando formulario...
      </div>
    );
  }

  if (notFoundError || !config) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-2 p-6">
        <div className="max-w-md rounded-xl border border-subtle bg-surface-1 p-8 text-center shadow-sm">
          {/* i18n-ignore: internal Spanish UI copy */}
          <h1 className="text-lg font-semibold text-primary">Formulario no disponible</h1>
          <p className="mt-2 text-sm text-tertiary">{notFoundError}</p>
        </div>
      </div>
    );
  }

  if (submitted) {
    const trackPath = `/intake/track/${submitted.tracking_token}`;
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-2 p-6">
        <div className="w-full max-w-lg rounded-xl border border-subtle bg-surface-1 p-8 text-center shadow-sm">
          {/* i18n-ignore: internal Spanish UI copy */}
          <h1 className="text-xl font-semibold text-primary">¡Solicitud enviada!</h1>
          {/* i18n-ignore: internal Spanish UI copy */}
          <p className="mt-2 text-sm text-secondary">
            Hemos registrado tu solicitud en <strong>{config.project.name}</strong> con el código:
          </p>
          <div className="mt-3 inline-block rounded-md bg-accent-subtle px-4 py-1.5 font-mono text-base font-semibold text-accent-primary">
            {submitted.code}
          </div>
          {/* i18n-ignore: internal Spanish UI copy */}
          <p className="mt-4 text-xs text-tertiary">
            También recibirás un correo de confirmación con este enlace de seguimiento para consultar el estado y las
            respuestas públicas del equipo.
          </p>
          <a
            href={trackPath}
            className="mt-6 inline-flex items-center justify-center rounded-md bg-accent-primary px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90"
          >
            {/* i18n-ignore: internal Spanish UI copy */}
            Ver seguimiento de mi solicitud
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface-2 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl rounded-xl border border-subtle bg-surface-1 p-8 shadow-sm">
        <div className="mb-6 border-b border-subtle pb-4">
          <div className="text-xs font-medium uppercase tracking-wide text-tertiary">{config.project.name}</div>
          <h1 className="mt-1 text-2xl font-semibold text-primary">{config.title}</h1>
          {config.description && <p className="mt-2 text-sm text-secondary">{config.description}</p>}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {generalError && (
            <div className="rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
              {generalError}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              {/* i18n-ignore: internal Spanish UI copy */}
              <label className="text-sm font-medium text-primary">
                Nombre completo <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                // i18n-ignore: internal Spanish UI copy
                placeholder="Tu nombre"
                className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-sm text-primary outline-none focus:border-accent-strong"
              />
              {fieldErrors.name && <p className="text-xs text-red-500">{fieldErrors.name}</p>}
            </div>

            <div className="flex flex-col gap-1.5">
              {/* i18n-ignore: internal Spanish UI copy */}
              <label className="text-sm font-medium text-primary">
                Correo electrónico <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@empresa.com"
                className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-sm text-primary outline-none focus:border-accent-strong"
              />
              {fieldErrors.email && <p className="text-xs text-red-500">{fieldErrors.email}</p>}
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            {/* i18n-ignore: internal Spanish UI copy */}
            <label className="text-sm font-medium text-primary">
              Título de la solicitud <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              // i18n-ignore: internal Spanish UI copy
              placeholder="Resume brevemente tu solicitud o sugerencia"
              className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-sm text-primary outline-none focus:border-accent-strong"
            />
            {fieldErrors.title && <p className="text-xs text-red-500">{fieldErrors.title}</p>}
          </div>

          {config.include_description && (
            <div className="flex flex-col gap-1.5">
              {/* i18n-ignore: internal Spanish UI copy */}
              <label className="text-sm font-medium text-primary">Descripción</label>
              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                // i18n-ignore: internal Spanish UI copy
                placeholder="Incluye detalles, pasos para reproducir o contexto útil..."
                className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-sm text-primary outline-none focus:border-accent-strong"
              />
            </div>
          )}

          {(config.fields_config || []).map((field) => renderCustomField(field))}

          <div className="flex flex-col gap-1.5">
            {/* i18n-ignore: internal Spanish UI copy */}
            <label className="text-sm font-medium text-primary">Prioridad sugerida</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-sm text-primary outline-none focus:border-accent-strong sm:w-56"
            >
              {/* i18n-ignore: internal Spanish UI copy */}
              <option value="none">Sin especificar</option>
              {/* i18n-ignore: internal Spanish UI copy */}
              <option value="low">Baja</option>
              {/* i18n-ignore: internal Spanish UI copy */}
              <option value="medium">Media</option>
              {/* i18n-ignore: internal Spanish UI copy */}
              <option value="high">Alta</option>
              {/* i18n-ignore: internal Spanish UI copy */}
              <option value="urgent">Urgente</option>
            </select>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-md bg-accent-primary px-5 py-2.5 text-sm font-medium text-white transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
            >
              {/* i18n-ignore: internal Spanish UI copy */}
              {submitting ? "Enviando..." : "Enviar solicitud"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
