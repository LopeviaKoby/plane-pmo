import { useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AddOutline,
  CopyOutline,
  DeleteOutline,
  EditOutline,
  LinkOutline,
  MoreHorizontalOutline,
  ShareOutline,
  StarOutline,
} from "@makeplane/propel/icons";
import { Button } from "@makeplane/propel/components/button";
import { Popover, PopoverContent, PopoverTrigger } from "@makeplane/propel/components/popover";
import { Tooltip } from "@makeplane/propel/components/tooltip";
import { ConfirmDialog } from "@plane/blocks/dialog";
import { ContextMenu } from "@plane/blocks/context-menu";
import { ModalPortal } from "@plane/blocks/portal";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/04 Capas y menús",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Diálogos de confirmación, menús contextuales, portales laterales, popovers y tooltips. Los bloques de capa viven en `@plane/blocks`; las superficies base provienen de Propel.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function ConfirmDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        label="Eliminar proyecto"
        variant="danger"
        size="md"
        icon={<DeleteOutline className="size-4" />}
        onClick={() => setOpen(true)}
      />
      <ConfirmDialog
        isOpen={open}
        variant="danger"
        title="¿Eliminar este proyecto?"
        content="Se archivarán todos los elementos de trabajo asociados. Esta acción no se puede deshacer."
        primaryButtonText={{ default: "Eliminar proyecto", loading: "Eliminando…" }}
        secondaryButtonText="Cancelar"
        isSubmitting={false}
        handleClose={() => setOpen(false)}
        handleSubmit={() => setOpen(false)}
      />
    </>
  );
}

function ContextMenuDemo() {
  const targetRef = useRef<HTMLDivElement>(null);
  const [lastAction, setLastAction] = useState("Sin acciones todavía");

  return (
    <div className="space-y-3">
      <div
        ref={targetRef}
        tabIndex={0}
        className="flex min-h-32 w-full max-w-md cursor-context-menu flex-col justify-between rounded-lg border border-dashed border-strong bg-layer-1 p-4 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
      >
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-md bg-accent-subtle text-caption-sm-medium text-accent-primary">
            P-12
          </span>
          <div>
            <p className="text-body-sm-semibold text-primary">Rediseño del portal de clientes</p>
            <p className="text-caption-sm-regular text-tertiary">Haz clic derecho para abrir el menú contextual</p>
          </div>
        </div>
        <p className="text-caption-sm-regular text-secondary">Última acción: {lastAction}</p>
      </div>
      <ContextMenu
        parentRef={targetRef}
        items={[
          {
            key: "open",
            title: "Abrir",
            icon: LinkOutline,
            action: () => setLastAction("Abrir"),
          },
          {
            key: "favorite",
            title: "Añadir a favoritos",
            icon: StarOutline,
            action: () => setLastAction("Añadir a favoritos"),
          },
          {
            key: "duplicate",
            title: "Duplicar",
            icon: CopyOutline,
            action: () => setLastAction("Duplicar"),
            nestedMenuItems: [
              { key: "duplicate-basic", title: "Copia básica", action: () => setLastAction("Duplicar → Copia básica") },
              {
                key: "duplicate-with-work-items",
                title: "Incluir elementos de trabajo",
                action: () => setLastAction("Duplicar → Incluir elementos"),
              },
            ],
          },
          {
            key: "share",
            title: "Compartir",
            icon: ShareOutline,
            action: () => setLastAction("Compartir"),
          },
          {
            key: "delete",
            title: "Eliminar",
            icon: DeleteOutline,
            variant: "danger",
            action: () => setLastAction("Eliminar"),
          },
        ]}
      />
    </div>
  );
}

function ModalPortalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button label="Abrir panel lateral" variant="secondary" size="md" onClick={() => setOpen(true)} />
      <ModalPortal
        isOpen={open}
        onClose={() => setOpen(false)}
        onOutsideClick={() => setOpen(false)}
        width="half"
        position="right"
      >
        <div className="flex h-full flex-col bg-surface-1">
          <header className="flex items-center justify-between border-b border-subtle px-5 py-4">
            <div>
              <h2 className="text-body-sm-semibold text-primary">Detalle del proyecto</h2>
              <p className="text-caption-sm-regular text-tertiary">Panel lateral con ModalPortal</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-1 text-body-xs-medium text-secondary hover:bg-layer-1-hover hover:text-primary"
            >
              Cerrar
            </button>
          </header>
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            <p className="text-body-sm-regular text-secondary">
              El panel se monta en un portal y usa el overlay de Plane. Puedes cerrarlo con el botón, con Escape o
              haciendo clic fuera.
            </p>
            <div className="rounded-md border border-subtle bg-layer-1 p-4 text-body-xs-regular text-tertiary">
              Contenido desplazable de ejemplo.
            </div>
            <div className="rounded-md border border-subtle bg-layer-1 p-4 text-body-xs-regular text-tertiary">
              Segundo bloque de ejemplo.
            </div>
          </div>
        </div>
      </ModalPortal>
    </>
  );
}

export const DialogoYConfirmacion: Story = {
  name: "Diálogo y confirmación",
  render: () => (
    <div className="max-w-3xl space-y-8">
      <Section
        title="ConfirmDialog · intenciones"
        description="Tres apariencias de confirmación controlada: danger, warning y primary."
      >
        <div className="flex flex-wrap gap-3">
          <ConfirmDemo />
          <ConfirmVariantDemo variant="warning" label="Advertencia" />
          <ConfirmVariantDemo variant="primary" label="Confirmación" />
        </div>
      </Section>
      <Section
        title="ModalPortal · panel lateral"
        description="Panel deslizante en el borde derecho con overlay y cierre por Escape."
      >
        <ModalPortalDemo />
      </Section>
    </div>
  ),
};

function ConfirmVariantDemo({ variant, label }: { variant: "warning" | "primary"; label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button label={label} variant="secondary" size="md" onClick={() => setOpen(true)} />
      <ConfirmDialog
        isOpen={open}
        variant={variant}
        title={`Confirmar ${label.toLowerCase()}`}
        content="Revisa los detalles antes de continuar. Puedes cancelar sin cambios."
        primaryButtonText={{ default: "Confirmar" }}
        secondaryButtonText="Cancelar"
        isSubmitting={false}
        handleClose={() => setOpen(false)}
        handleSubmit={() => setOpen(false)}
      />
    </>
  );
}

export const MenusYTooltips: Story = {
  name: "Menús y tooltips",
  render: () => (
    <div className="max-w-3xl space-y-8">
      <Section title="ContextMenu" description="Clic derecho sobre la tarjeta; incluye submenú y acción destructiva.">
        <ContextMenuDemo />
      </Section>
      <Section title="Popover y Tooltip" description="Superficies flotantes de Propel ancladas a un botón de icono.">
        <Surface>
          <div className="flex flex-wrap items-center gap-4">
            <Tooltip label="Más opciones" shortcut="⌘ K">
              <button
                type="button"
                aria-label="Más opciones"
                className="grid size-8 place-items-center rounded-md border border-subtle bg-layer-1 text-secondary hover:bg-layer-1-hover hover:text-primary"
              >
                <MoreHorizontalOutline className="size-4" />
              </button>
            </Tooltip>
            <Tooltip label="Añade una tarea rápida al proyecto activo" layout="stacked">
              <span
                tabIndex={0}
                className="inline-flex items-center gap-1 rounded-md border border-subtle px-2.5 py-1.5 text-body-xs-medium text-secondary"
              >
                <AddOutline className="size-3.5" />
                Pasar el cursor
              </span>
            </Tooltip>
            <Popover>
              <PopoverTrigger
                render={
                  <button
                    type="button"
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-subtle bg-layer-1 px-3 text-body-xs-medium text-secondary hover:bg-layer-1-hover"
                  />
                }
              >
                <EditOutline className="size-3.5" />
                Abrir popover
              </PopoverTrigger>
              <PopoverContent variant="rich" side="bottom" align="start">
                <div className="w-64 space-y-2">
                  <p className="text-body-sm-semibold text-primary">Opciones de edición</p>
                  <p className="text-body-xs-regular text-secondary">
                    Superficie rica de Propel para acciones rápidas o formularios breves.
                  </p>
                  <Button label="Guardar cambios" variant="primary" size="sm" />
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </Surface>
      </Section>
    </div>
  ),
};
