/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useEffect, useState } from "react";
import { Button } from "@makeplane/propel/components/button";
import { CloseOutline, PlusOutline, TrashOutline } from "@makeplane/propel/icons";
import type { TIntakeForm, TIntakeFormFieldConfig, TIntakeFormFieldType, TIssuePriorities } from "@plane/types";
import { setToast, TOAST_TYPE } from "@plane/blocks/toast";

const FIELD_TYPES: Array<{ value: TIntakeFormFieldType; label: string }> = [
  { value: "text", label: "Texto corto" },
  { value: "textarea", label: "Texto largo" },
  { value: "number", label: "Número" },
  { value: "select", label: "Lista desplegable" },
  { value: "multiselect", label: "Selección múltiple" },
  { value: "checkbox", label: "Casilla (Sí/No)" },
  { value: "date", label: "Fecha" },
  { value: "slider", label: "Slider (0–10)" },
];

const PRIORITIES: Array<{ value: TIssuePriorities; label: string }> = [
  { value: "none", label: "Sin prioridad" },
  { value: "low", label: "Baja" },
  { value: "medium", label: "Media" },
  { value: "high", label: "Alta" },
  { value: "urgent", label: "Urgente" },
];

type Props = {
  isOpen: boolean;
  initialForm?: TIntakeForm | null;
  onClose: () => void;
  onSave: (payload: {
    title: string;
    description: string;
    is_enabled: boolean;
    include_description: boolean;
    default_priority: TIssuePriorities | null;
    fields_config: TIntakeFormFieldConfig[];
  }) => Promise<void>;
};

export function CustomIntakeFormModal({ isOpen, initialForm, onClose, onSave }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [includeDescription, setIncludeDescription] = useState(true);
  const [defaultPriority, setDefaultPriority] = useState<TIssuePriorities>("none");
  const [fields, setFields] = useState<TIntakeFormFieldConfig[]>([]);
  const [optionsDraft, setOptionsDraft] = useState<Record<number, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (initialForm) {
      setTitle(initialForm.title);
      setDescription(initialForm.description || "");
      setIncludeDescription(initialForm.include_description);
      setDefaultPriority(initialForm.default_priority || "none");
      setFields(initialForm.fields_config || []);
      const drafts: Record<number, string> = {};
      (initialForm.fields_config || []).forEach((f, idx) => {
        drafts[idx] = (f.options || []).join(", ");
      });
      setOptionsDraft(drafts);
    } else {
      setTitle("");
      setDescription("");
      setIncludeDescription(true);
      setDefaultPriority("none");
      setFields([]);
      setOptionsDraft({});
    }
  }, [isOpen, initialForm]);

  if (!isOpen) return null;

  const addField = () => {
    setFields((prev) => [
      ...prev,
      {
        key: `field_${Date.now().toString(36)}`,
        label: "",
        type: "text",
        required: false,
      },
    ]);
  };

  const updateField = (index: number, patch: Partial<TIntakeFormFieldConfig>) => {
    setFields((prev) => prev.map((f, i) => (i === index ? { ...f, ...patch } : f)));
  };

  const removeField = (index: number) => {
    setFields((prev) => prev.filter((_, i) => i !== index));
    setOptionsDraft((prev) => {
      const next: Record<number, string> = {};
      Object.entries(prev).forEach(([k, v]) => {
        const num = Number(k);
        if (num < index) next[num] = v;
        if (num > index) next[num - 1] = v;
      });
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setToast({ type: TOAST_TYPE.ERROR, title: "Error", message: "El título del formulario es obligatorio." });
      return;
    }

    const normalizedFields: TIntakeFormFieldConfig[] = [];
    for (let i = 0; i < fields.length; i += 1) {
      const f = fields[i];
      if (!f.label.trim()) {
        setToast({
          type: TOAST_TYPE.ERROR,
          title: "Error",
          message: `El campo #${i + 1} requiere una etiqueta.`,
        });
        return;
      }
      const key =
        f.key
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9_-]+/g, "_") || `field_${i + 1}`;
      const fieldObj: TIntakeFormFieldConfig = {
        key,
        label: f.label.trim(),
        type: f.type,
        required: Boolean(f.required),
      };
      if (f.type === "select" || f.type === "multiselect") {
        const opts = (optionsDraft[i] || "")
          .split(",")
          .map((o) => o.trim())
          .filter(Boolean);
        if (opts.length === 0) {
          setToast({
            type: TOAST_TYPE.ERROR,
            title: "Error",
            message: `El campo "${f.label}" necesita al menos una opción.`,
          });
          return;
        }
        fieldObj.options = opts;
      }
      normalizedFields.push(fieldObj);
    }

    setSaving(true);
    try {
      await onSave({
        title: title.trim(),
        description: description.trim(),
        is_enabled: initialForm ? initialForm.is_enabled : true,
        include_description: includeDescription,
        default_priority: defaultPriority,
        fields_config: normalizedFields,
      });
      onClose();
    } catch {
      setToast({
        type: TOAST_TYPE.ERROR,
        title: "Error",
        message: "No se pudo guardar el formulario.",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-subtle bg-surface-1 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          {/* i18n-ignore: internal Spanish UI copy */}
          <h3 className="text-h5-semibold text-primary">
            {initialForm ? "Editar formulario de Intake" : "Crear formulario personalizado"}
          </h3>
          <button type="button" onClick={onClose} className="rounded p-1 text-tertiary hover:text-primary">
            <CloseOutline className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            {/* i18n-ignore: internal Spanish UI copy */}
            <label className="text-body-xs-medium text-secondary">Título *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              // i18n-ignore: internal Spanish UI copy
              placeholder="Ej. Reporte de Bug, Sugerencia de mejora"
              className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-body-xs-regular text-primary outline-none focus:border-accent-strong"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            {/* i18n-ignore: internal Spanish UI copy */}
            <label className="text-body-xs-medium text-secondary">Descripción</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              // i18n-ignore: internal Spanish UI copy
              placeholder="Explica brevemente qué información debe enviar el cliente..."
              className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-body-xs-regular text-primary outline-none focus:border-accent-strong"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              {/* i18n-ignore: internal Spanish UI copy */}
              <label className="text-body-xs-medium text-secondary">Prioridad por defecto</label>
              <select
                value={defaultPriority}
                onChange={(e) => setDefaultPriority(e.target.value as TIssuePriorities)}
                className="rounded-md border border-subtle bg-surface-2 px-3 py-2 text-body-xs-regular text-primary outline-none"
              >
                {PRIORITIES.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <label className="mt-6 flex items-center gap-2 text-body-xs-regular text-primary">
              <input
                type="checkbox"
                checked={includeDescription}
                onChange={(e) => setIncludeDescription(e.target.checked)}
              />
              {/* i18n-ignore: internal Spanish UI copy */}
              Incluir campo de descripción enriquecida
            </label>
          </div>

          <div className="rounded-md border border-subtle bg-surface-2/40 p-4">
            <div className="mb-3 flex items-center justify-between">
              {/* i18n-ignore: internal Spanish UI copy */}
              <h4 className="text-body-xs-medium text-primary">Campos personalizados</h4>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                prependIcon={<PlusOutline className="h-3.5 w-3.5" />}
                // i18n-ignore: internal Spanish UI copy
                label="Agregar campo"
                onClick={addField}
              />
            </div>

            {fields.length === 0 ? (
              /* i18n-ignore: internal Spanish UI copy */
              <p className="text-body-xs-regular text-tertiary">
                No hay campos personalizados aún. Los campos base (Nombre, Correo, Título y Descripción) ya están
                incluidos.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {fields.map((field, index) => (
                  <div
                    key={field.key}
                    className="flex flex-col gap-2 rounded-md border border-subtle bg-surface-1 p-3"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={field.label}
                        onChange={(e) => updateField(index, { label: e.target.value })}
                        // i18n-ignore: internal Spanish UI copy
                        placeholder="Etiqueta del campo (ej. Severidad)"
                        className="min-w-[180px] flex-1 rounded border border-subtle bg-surface-2 px-2.5 py-1.5 text-body-xs-regular text-primary outline-none"
                      />
                      <select
                        value={field.type}
                        onChange={(e) => updateField(index, { type: e.target.value as TIntakeFormFieldType })}
                        className="rounded border border-subtle bg-surface-2 px-2.5 py-1.5 text-body-xs-regular text-primary outline-none"
                      >
                        {FIELD_TYPES.map((t) => (
                          <option key={t.value} value={t.value}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                      <label className="flex items-center gap-1.5 text-body-xs-regular text-secondary">
                        <input
                          type="checkbox"
                          checked={field.required}
                          onChange={(e) => updateField(index, { required: e.target.checked })}
                        />
                        {/* i18n-ignore: internal Spanish UI copy */}
                        Obligatorio
                      </label>
                      <button
                        type="button"
                        onClick={() => removeField(index)}
                        className="rounded p-1 text-tertiary hover:text-danger-primary"
                      >
                        <TrashOutline className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {(field.type === "select" || field.type === "multiselect") && (
                      <input
                        type="text"
                        value={optionsDraft[index] || ""}
                        onChange={(e) => setOptionsDraft((prev) => ({ ...prev, [index]: e.target.value }))}
                        // i18n-ignore: internal Spanish UI copy
                        placeholder="Opciones separadas por comas (ej. Baja, Media, Alta)"
                        className="rounded border border-subtle bg-surface-2 px-2.5 py-1.5 text-body-xs-regular text-primary outline-none"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-2 flex justify-end gap-2">
            {/* i18n-ignore: internal Spanish UI copy */}
            <Button type="button" variant="secondary" size="md" label="Cancelar" onClick={onClose} />
            <Button
              type="submit"
              variant="primary"
              size="md"
              loading={saving}
              // i18n-ignore: internal Spanish UI copy
              label={initialForm ? "Guardar cambios" : "Crear formulario"}
            />
          </div>
        </form>
      </div>
    </div>
  );
}
