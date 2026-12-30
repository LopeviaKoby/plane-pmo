/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { useCallback, useEffect, useState } from "react";
import { observer } from "mobx-react";
import {
  CopyOutline,
  LinkOutline,
  AddOutline,
  RefreshOutline,
  DeleteOutline,
  EditOutline,
} from "@makeplane/propel/icons";
import { Button } from "@makeplane/propel/components/button";
import { Switch } from "@makeplane/propel/components/switch";
import { SITES_URL } from "@plane/constants";
import type { TIntakeForm, TIntakeSettings } from "@plane/types";
import { setToast } from "@plane/blocks/toast";
import { useMember } from "@/hooks/store/use-member";
import { intakeSettingsService } from "@/services/inbox/intake-settings.service";
import { CustomIntakeFormModal } from "./custom-form-modal";

type Props = {
  workspaceSlug: string;
  projectId: string;
  isAdmin: boolean;
};

function buildPublicFormUrl(anchor: string | null | undefined) {
  if (!anchor) return "";
  const rawBase = (SITES_URL || "/spaces").replace(/\/$/, "");
  const base = rawBase.startsWith("http") ? rawBase : `${window.location.origin}${rawBase.startsWith("/") ? "" : "/"}${rawBase}`;
  return `${base}/intake/${anchor}`;
}

export const ProjectIntakeSettingsPanel = observer(function ProjectIntakeSettingsPanel({
  workspaceSlug,
  projectId,
  isAdmin,
}: Props) {
  const { project } = useMember();
  const projectMemberIds = project.getProjectMemberIds(projectId, false) || [];

  const [settings, setSettings] = useState<TIntakeSettings | null>(null);
  const [forms, setForms] = useState<TIntakeForm[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingForm, setEditingForm] = useState<TIntakeForm | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [intakeRes, formsRes] = await Promise.all([
        intakeSettingsService.retrieve(workspaceSlug, projectId),
        intakeSettingsService.listForms(workspaceSlug, projectId),
      ]);
      setSettings(intakeRes);
      setForms(Array.isArray(formsRes) ? formsRes : []);
    } catch {
      setToast({
        type: "error",
        title: "Error",
        message: "No se pudo cargar la configuración de Intake.",
      });
    } finally {
      setLoading(false);
    }
  }, [workspaceSlug, projectId]);

  useEffect(() => {
    if (workspaceSlug && projectId) {
      loadData();
    }
  }, [workspaceSlug, projectId, loadData]);

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setToast({ type: "success", title: "Copiado", message: `${label} copiado al portapapeles.` });
  };

  const handleUpdateSettings = async (
    patch: Partial<
      Pick<TIntakeSettings, "is_in_app_enabled" | "is_forms_enabled" | "is_email_enabled" | "default_assignees">
    >
  ) => {
    if (!settings || !isAdmin) return;
    try {
      const updated = await intakeSettingsService.update(workspaceSlug, projectId, settings.id, patch);
      setSettings(updated);
      setToast({ type: "success", title: "Guardado", message: "Configuración de Intake actualizada." });
    } catch {
      setToast({ type: "error", title: "Error", message: "No se pudo actualizar Intake." });
    }
  };

  const toggleDefaultAssignee = (userId: string) => {
    if (!settings || !isAdmin) return;
    const current = new Set(settings.default_assignees || []);
    if (current.has(userId)) current.delete(userId);
    else current.add(userId);
    handleUpdateSettings({ default_assignees: Array.from(current) });
  };

  const handleRenewDefaultForm = async () => {
    if (!settings || !isAdmin) return;
    try {
      const updated = await intakeSettingsService.renewFormUrl(workspaceSlug, projectId, settings.id);
      setSettings(updated);
      setToast({ type: "success", title: "URL renovada", message: "El enlace anterior dejó de funcionar." });
    } catch {
      setToast({ type: "error", title: "Error", message: "No se pudo renovar el enlace." });
    }
  };

  const handleRenewEmail = async () => {
    if (!settings || !isAdmin) return;
    try {
      const updated = await intakeSettingsService.renewEmail(workspaceSlug, projectId, settings.id);
      setSettings(updated);
      setToast({
        type: "success",
        title: "Correo renovado",
        message: "La dirección anterior dejó de recibir solicitudes.",
      });
    } catch {
      setToast({ type: "error", title: "Error", message: "No se pudo renovar la dirección de correo." });
    }
  };

  const handleSaveCustomForm = async (payload: Parameters<typeof intakeSettingsService.createForm>[2]) => {
    if (editingForm) {
      const updated = await intakeSettingsService.updateForm(workspaceSlug, projectId, editingForm.id, payload);
      setForms((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
      setToast({ type: "success", title: "Actualizado", message: "Formulario actualizado." });
    } else {
      const created = await intakeSettingsService.createForm(workspaceSlug, projectId, payload);
      setForms((prev) => [created, ...prev]);
      setToast({ type: "success", title: "Creado", message: "Formulario personalizado creado." });
    }
  };

  const handleToggleCustomForm = async (form: TIntakeForm) => {
    if (!isAdmin) return;
    const updated = await intakeSettingsService.updateForm(workspaceSlug, projectId, form.id, {
      is_enabled: !form.is_enabled,
    });
    setForms((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
  };

  const handleRenewCustomForm = async (form: TIntakeForm) => {
    if (!isAdmin) return;
    const updated = await intakeSettingsService.renewCustomFormUrl(workspaceSlug, projectId, form.id);
    setForms((prev) => prev.map((f) => (f.id === updated.id ? updated : f)));
    setToast({ type: "success", title: "URL renovada", message: "El enlace anterior dejó de funcionar." });
  };

  const handleDeleteCustomForm = async (form: TIntakeForm) => {
    if (!isAdmin) return;
    await intakeSettingsService.deleteForm(workspaceSlug, projectId, form.id);
    setForms((prev) => prev.filter((f) => f.id !== form.id));
    setToast({ type: "success", title: "Eliminado", message: "Formulario eliminado." });
  };

  if (loading || !settings) {
    return (
      <div className="rounded-lg border border-subtle bg-surface-2/40 p-4 text-body-xs-regular text-tertiary">
        {/* i18n-ignore: internal Spanish UI copy */}
        Cargando configuración de Intake...
      </div>
    );
  }

  const defaultFormUrl = buildPublicFormUrl(settings.form_anchor);

  return (
    <div className="mt-2 flex flex-col gap-5 rounded-lg border border-subtle bg-surface-1 p-5">
      {/* Intake responsibility */}
      <div className="flex flex-col gap-2">
        {/* i18n-ignore: internal Spanish UI copy */}
        <h4 className="text-body-sm-medium text-primary">Responsables de Intake</h4>
        {/* i18n-ignore: internal Spanish UI copy */}
        <p className="text-body-xs-regular text-tertiary">
          Los miembros seleccionados serán asignados y notificados automáticamente ante cada nueva solicitud recibida por
          In-app, Formularios o Correo.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {projectMemberIds.map((memberId) => {
            const member = project.getProjectMemberDetails(memberId);
            if (!member) return null;
            const selected = (settings.default_assignees || []).includes(member.id);
            return (
              <button
                key={member.id}
                type="button"
                disabled={!isAdmin}
                onClick={() => toggleDefaultAssignee(member.id)}
                className={`rounded-full border px-3 py-1 text-body-xs-medium transition ${
                  selected
                    ? "border-accent-strong bg-accent-subtle text-accent-primary"
                    : "border-subtle bg-surface-2 text-secondary hover:text-primary"
                }`}
              >
                {member.display_name || member.email}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-subtle" />

      {/* Intake sources */}
      <div className="flex flex-col gap-4">
        {/* i18n-ignore: internal Spanish UI copy */}
        <h4 className="text-body-sm-medium text-primary">Canales de Intake</h4>

        {/* In-app */}
        <div className="flex items-center justify-between rounded-md border border-subtle p-3">
          <div>
            {/* i18n-ignore: internal Spanish UI copy */}
            <div className="text-body-xs-medium text-primary">In-app</div>
            {/* i18n-ignore: internal Spanish UI copy */}
            <div className="text-body-xs-regular text-tertiary">
              Permite que miembros e invitados creen solicitudes dentro de Plane.
            </div>
          </div>
          <Switch
            size="sm"
            disabled={!isAdmin}
            checked={Boolean(settings.is_in_app_enabled)}
            onCheckedChange={(checked) => handleUpdateSettings({ is_in_app_enabled: checked })}
            // i18n-ignore: internal Spanish UI copy
            aria-label="Habilitar Intake In-app"
          />
        </div>

        {/* Email (Brevo) */}
        <div className="flex flex-col gap-2 rounded-md border border-subtle p-3">
          <div className="flex items-center justify-between">
            <div>
              {/* i18n-ignore: internal Spanish UI copy */}
              <div className="text-body-xs-medium text-primary">Correo electrónico (Brevo Inbound)</div>
              {/* i18n-ignore: internal Spanish UI copy */}
              <div className="text-body-xs-regular text-tertiary">
                Convierte automáticamente los correos entrantes en solicitudes en Triage.
              </div>
            </div>
            <Switch
              size="sm"
              disabled={!isAdmin}
              checked={Boolean(settings.is_email_enabled)}
              onCheckedChange={(checked) => handleUpdateSettings({ is_email_enabled: checked })}
              // i18n-ignore: internal Spanish UI copy
              aria-label="Habilitar Intake por correo electrónico"
            />
          </div>
          {settings.is_email_enabled && settings.intake_email && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <code className="flex-1 truncate rounded bg-surface-2 px-2.5 py-1.5 text-body-xs-regular text-primary">
                {settings.intake_email}
              </code>
              <Button
                variant="secondary"
                size="sm"
                prependIcon={<CopyOutline className="h-3.5 w-3.5" />}
                // i18n-ignore: internal Spanish UI copy
                label="Copiar"
                onClick={() => copyText(settings.intake_email || "", "Correo de Intake")}
              />
              {isAdmin && (
                <Button
                  variant="secondary"
                  size="sm"
                  prependIcon={<RefreshOutline className="h-3.5 w-3.5" />}
                  // i18n-ignore: internal Spanish UI copy
                  label="Renovar"
                  onClick={handleRenewEmail}
                />
              )}
            </div>
          )}
        </div>

        {/* Forms (Default + Custom) */}
        <div className="flex flex-col gap-3 rounded-md border border-subtle p-3">
          <div className="flex items-center justify-between">
            <div>
              {/* i18n-ignore: internal Spanish UI copy */}
              <div className="text-body-xs-medium text-primary">Formularios públicos (apps/space)</div>
              {/* i18n-ignore: internal Spanish UI copy */}
              <div className="text-body-xs-regular text-tertiary">
                Comparte enlaces públicos para que clientes envíen solicitudes sin crear cuenta y sigan su estado.
              </div>
            </div>
            <Switch
              size="sm"
              disabled={!isAdmin}
              checked={Boolean(settings.is_forms_enabled)}
              onCheckedChange={(checked) => handleUpdateSettings({ is_forms_enabled: checked })}
              // i18n-ignore: internal Spanish UI copy
              aria-label="Habilitar formularios públicos de Intake"
            />
          </div>

          {settings.is_forms_enabled && defaultFormUrl && (
            <div className="flex flex-wrap items-center gap-2">
              <code className="flex-1 truncate rounded bg-surface-2 px-2.5 py-1.5 text-body-xs-regular text-primary">
                {defaultFormUrl}
              </code>
              <Button
                variant="secondary"
                size="sm"
                prependIcon={<CopyOutline className="h-3.5 w-3.5" />}
                // i18n-ignore: internal Spanish UI copy
                label="Copiar"
                onClick={() => copyText(defaultFormUrl, "URL del formulario")}
              />
              <a
                href={defaultFormUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded border border-subtle px-2.5 py-1.5 text-body-xs-medium text-secondary hover:text-primary"
              >
                <LinkOutline className="h-3.5 w-3.5" />
                {/* i18n-ignore: internal Spanish UI copy */}
                Abrir
              </a>
              {isAdmin && (
                <Button
                  variant="secondary"
                  size="sm"
                  prependIcon={<RefreshOutline className="h-3.5 w-3.5" />}
                  // i18n-ignore: internal Spanish UI copy
                  label="Renovar"
                  onClick={handleRenewDefaultForm}
                />
              )}
            </div>
          )}

          {/* Custom forms list */}
          {settings.is_forms_enabled && (
            <div className="mt-2 border-t border-subtle pt-3">
              <div className="mb-2 flex items-center justify-between">
                {/* i18n-ignore: internal Spanish UI copy */}
                <span className="text-body-xs-medium text-primary">Formularios personalizados</span>
                {isAdmin && (
                  <Button
                    variant="primary"
                    size="sm"
                    prependIcon={<AddOutline className="h-3.5 w-3.5" />}
                    // i18n-ignore: internal Spanish UI copy
                    label="Nuevo formulario"
                    onClick={() => {
                      setEditingForm(null);
                      setModalOpen(true);
                    }}
                  />
                )}
              </div>

              {forms.length === 0 ? (
                /* i18n-ignore: internal Spanish UI copy */
                <p className="text-body-xs-regular text-tertiary">
                  Crea formularios específicos (ej. Bugs, Sugerencias) con campos propios.
                </p>
              ) : (
                <div className="flex flex-col gap-2">
                  {forms.map((form) => {
                    const url = buildPublicFormUrl(form.anchor);
                    return (
                      <div key={form.id} className="flex flex-col gap-2 rounded-md border border-subtle bg-surface-2/30 p-3">
                        <div className="flex items-center justify-between gap-2">
                          <div>
                            <div className="text-body-xs-medium text-primary">{form.title}</div>
                            <div className="text-caption-md-regular text-tertiary">
                              {form.fields_config.length} campo(s) personalizado(s)
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Switch
                              size="sm"
                              disabled={!isAdmin}
                              checked={form.is_enabled}
                              onCheckedChange={() => handleToggleCustomForm(form)}
                            />
                            {isAdmin && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingForm(form);
                                    setModalOpen(true);
                                  }}
                                  className="rounded p-1 text-tertiary hover:text-primary"
                                >
                                  <EditOutline className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteCustomForm(form)}
                                  className="rounded p-1 text-tertiary hover:text-danger-primary"
                                >
                                  <DeleteOutline className="h-3.5 w-3.5" />
                                </button>
                              </>
                            )}
                          </div>
                        </div>
                        {form.is_enabled && (
                          <div className="flex flex-wrap items-center gap-2">
                            <code className="flex-1 truncate rounded bg-surface-1 px-2 py-1 text-caption-md-regular text-primary">
                              {url}
                            </code>
                            <Button
                              variant="secondary"
                              size="sm"
                              prependIcon={<CopyOutline className="h-3 w-3" />}
                              // i18n-ignore: internal Spanish UI copy
                              label="Copiar"
                              onClick={() => copyText(url, "URL del formulario")}
                            />
                            <a
                              href={url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded border border-subtle px-2 py-1 text-caption-md-medium text-secondary hover:text-primary"
                            >
                              <LinkOutline className="h-3 w-3" />
                              {/* i18n-ignore: internal Spanish UI copy */}
                              Abrir
                            </a>
                            {isAdmin && (
                              <Button
                                variant="secondary"
                                size="sm"
                                prependIcon={<RefreshOutline className="h-3 w-3" />}
                                // i18n-ignore: internal Spanish UI copy
                                label="Renovar"
                                onClick={() => handleRenewCustomForm(form)}
                              />
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <CustomIntakeFormModal
        isOpen={modalOpen}
        initialForm={editingForm}
        onClose={() => setModalOpen(false)}
        onSave={handleSaveCustomForm}
      />
    </div>
  );
});
