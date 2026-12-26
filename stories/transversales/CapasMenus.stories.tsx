import { useRef, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AddOutline,
  CloseOutline,
  CopyOutline,
  DeleteOutline,
  EditOutline,
  LinkOutline,
  MoreHorizontalOutline,
  ShareOutline,
  StarOutline,
} from "@makeplane/propel/icons";
import {
  AlertDialog,
  AlertDialogActions,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogIntro,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@makeplane/propel/components/alert-dialog";
import { Button } from "@makeplane/propel/components/button";
import {
  ContextMenu as PropelContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@makeplane/propel/components/context-menu";
import {
  Dialog,
  DialogActions,
  DialogBody,
  DialogClose,
  DialogCloseGroup,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogHeading,
  DialogMain,
  DialogTitle,
  DialogTrigger,
} from "@makeplane/propel/components/dialog";
import { Drawer, DrawerPanel } from "@makeplane/propel/components/drawer";
import { Icon } from "@makeplane/propel/components/icon";
import { IconButton } from "@makeplane/propel/components/icon-button";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuContent,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@makeplane/propel/components/menu";
import {
  Popover,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@makeplane/propel/components/popover";
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from "@makeplane/propel/components/preview-card";
import { Tooltip } from "@makeplane/propel/components/tooltip";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { Popover as BasePopover } from "@base-ui/react/popover";
import { ConfirmDialog, TypeToConfirmDialog } from "@plane/blocks/dialog";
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
          "Diálogos, alertas, drawers, menús, popovers, preview cards, tooltips y portales laterales. Los bloques de capa viven en `@plane/blocks`; las superficies y comportamientos base provienen de Propel y Base UI.",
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
      <Button stretch="auto"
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

function ConfirmVariantDemo({ variant, label }: { variant: "warning" | "primary"; label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button stretch="auto" label={label} variant="secondary" size="md" onClick={() => setOpen(true)} />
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

function PropelDialogDemo() {
  return (
    <Dialog>
      <Button stretch="auto" label="Abrir diálogo Propel" variant="primary" size="md" render={<DialogTrigger />} />
      <DialogContent size="md">
        <DialogCloseGroup>
          <IconButton
            variant="ghost"
            size="xs"
            aria-label="Cerrar"
            icon={<Icon icon={CloseOutline} />}
            render={<DialogClose />}
          />
        </DialogCloseGroup>
        <DialogMain>
          <DialogHeader>
            <DialogHeading>
              <DialogTitle>Editar perfil del proyecto</DialogTitle>
              <DialogDescription>
                Actualiza la información principal del proyecto. Los cambios se guardan al confirmar.
              </DialogDescription>
            </DialogHeading>
          </DialogHeader>
          <DialogBody tabIndex={0}>
            <p className="text-body-xs-regular text-secondary">
              El diálogo usa el portal, el foco atrapado y la restauración de foco de Propel sobre Base UI.
            </p>
          </DialogBody>
        </DialogMain>
        <DialogActions>
          <Button
            variant="secondary"
            size="md"
            stretch="auto"
            label="Cancelar"
            render={<DialogClose />}
          />
          <Button variant="primary" size="md" stretch="auto" label="Guardar cambios" render={<DialogClose />} />
        </DialogActions>
      </DialogContent>
    </Dialog>
  );
}

function AlertDialogDemo() {
  return (
    <AlertDialog>
      <Button stretch="auto"
        label="Eliminar espacio"
        variant="danger-outline"
        size="md"
        render={<AlertDialogTrigger />}
      />
      <AlertDialogContent>
        <AlertDialogBody>
          <AlertDialogHeader>
            <AlertDialogIntro>
              <AlertDialogTitle>¿Eliminar el espacio de trabajo?</AlertDialogTitle>
              <AlertDialogDescription>
                Se eliminarán proyectos, elementos de trabajo y archivos asociados. Esta acción no se puede deshacer.
              </AlertDialogDescription>
            </AlertDialogIntro>
          </AlertDialogHeader>
        </AlertDialogBody>
        <AlertDialogActions>
          <Button
            variant="secondary"
            size="md"
            stretch="auto"
            label="Cancelar"
            render={<AlertDialogClose />}
          />
          <Button variant="danger" size="md" stretch="auto" label="Eliminar espacio" />
        </AlertDialogActions>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function TypeToConfirmDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button stretch="auto"
        label="Salir del proyecto"
        variant="secondary"
        size="md"
        onClick={() => setOpen(true)}
      />
      <TypeToConfirmDialog
        isOpen={open}
        onClose={() => setOpen(false)}
        onConfirm={() => setOpen(false)}
        title="Salir del proyecto"
        description="Escribe el nombre del proyecto para confirmar que quieres salir."
        fields={[{ name: "projectName", label: "Nombre del proyecto", expectedValue: "Plataforma web" }]}
        confirmLabel="Salir del proyecto"
        loadingLabel="Saliendo…"
      />
    </>
  );
}

function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button stretch="auto" label="Abrir drawer" variant="secondary" size="md" onClick={() => setOpen(true)} />
      <Drawer open={open} onOpenChange={setOpen} swipeDirection="right" modal>
        <DrawerPanel variant="overlay" side="end" size="sm" backdrop aria-label="Detalle del proyecto">
          <div className="flex h-full flex-col bg-surface-1">
            <header className="flex items-center justify-between border-b border-subtle px-5 py-4">
              <div>
                <h2 className="text-body-sm-semibold text-primary">Detalle del proyecto</h2>
                <p className="text-caption-sm-regular text-tertiary">Drawer superpuesto de Propel</p>
              </div>
              <IconButton
                variant="ghost"
                size="xs"
                aria-label="Cerrar drawer"
                icon={<Icon icon={CloseOutline} />}
                onClick={() => setOpen(false)}
              />
            </header>
            <div className="flex-1 space-y-4 overflow-y-auto p-5">
              <p className="text-body-xs-regular text-secondary">
                El panel se abre desde el borde derecho, atrapa el foco y se cierra con Escape o con el botón.
              </p>
              <div className="rounded-md border border-subtle bg-layer-2 p-4 text-body-xs-regular text-tertiary">
                Contenido desplazable de ejemplo.
              </div>
            </div>
          </div>
        </DrawerPanel>
      </Drawer>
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

function PropelMenuDemo() {
  const [state, setState] = useState("Proyecto activo");
  return (
    <Menu>
      <MenuTrigger
        render={<Button stretch="auto" variant="secondary" size="sm" label="Abrir menú Propel" icon={<MoreHorizontalOutline className="size-4" />} />}
      />
      <MenuContent aria-label="Acciones del proyecto">
        <MenuLabel>Proyecto</MenuLabel>
        <MenuGroup>
          <MenuItem
            label="Configuración"
            icon={<Icon icon={EditOutline} />}
            onClick={() => setState("Configuración")}
          />
          <MenuItem
            label="Invitar miembros"
            icon={<Icon icon={AddOutline} />}
            onClick={() => setState("Invitar miembros")}
          />
        </MenuGroup>
        <MenuSeparator />
        <MenuSubmenu>
          <MenuSubmenuTrigger icon={<Icon icon={CopyOutline} />} label="Duplicar" />
          <MenuSubmenuContent>
            <MenuItem label="Copia básica" onClick={() => setState("Copia básica")} />
            <MenuItem label="Incluir elementos de trabajo" onClick={() => setState("Incluir elementos")} />
          </MenuSubmenuContent>
        </MenuSubmenu>
        <MenuSeparator />
        <MenuItem
          variant="danger"
          icon={<Icon icon={DeleteOutline} />}
          label="Eliminar"
          onClick={() => setState("Eliminar")}
        />
      </MenuContent>
      <span className="text-caption-sm-regular text-tertiary">Última acción: {state}</span>
    </Menu>
  );
}

function PropelContextMenuDemo() {
  const [mode, setMode] = useState("icon_only");
  return (
    <PropelContextMenu>
      <ContextMenuTrigger render={<div className="h-full" />}>
        <div className="flex min-h-28 w-full max-w-md cursor-context-menu flex-col justify-between rounded-lg border border-dashed border-strong bg-layer-1 p-4">
          <p className="text-body-sm-semibold text-primary">Barra de navegación</p>
          <p className="text-caption-sm-regular text-tertiary">Clic derecho para cambiar la densidad</p>
          <p className="text-caption-sm-regular text-secondary">Modo: {mode}</p>
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem
          onClick={() => setMode("icon_only")}
          label="Solo iconos"
          selected={mode === "icon_only"}
        />
        <ContextMenuItem
          onClick={() => setMode("icon_with_label")}
          label="Icono con nombre"
          selected={mode === "icon_with_label"}
        />
        <ContextMenuSeparator />
        <ContextMenuItem onClick={() => setMode("dock")} label="Anclar barra" />
      </ContextMenuContent>
    </PropelContextMenu>
  );
}

function ModalPortalDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button stretch="auto" label="Abrir panel lateral" variant="secondary" size="md" onClick={() => setOpen(true)} />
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
    <div className="max-w-4xl space-y-8">
      <Section
        title="ConfirmDialog (blocks)"
        description="Tres apariencias de confirmación controlada: danger, warning y primary."
      >
        <div className="flex flex-wrap gap-3">
          <ConfirmDemo />
          <ConfirmVariantDemo variant="warning" label="Advertencia" />
          <ConfirmVariantDemo variant="primary" label="Confirmación" />
        </div>
      </Section>
      <Section title="Dialog (Propel)" description="Diálogo modal con encabezado, cuerpo desplazable, acciones y cierre.">
        <PropelDialogDemo />
      </Section>
      <Section title="AlertDialog (Propel)" description="Alerta modal destructiva con acción explícita y cierre con Escape.">
        <AlertDialogDemo />
      </Section>
      <Section title="TypeToConfirmDialog (blocks)" description="Confirmación que exige escribir el nombre del proyecto.">
        <TypeToConfirmDemo />
      </Section>
      <Section title="Drawer (Propel)" description="Panel superpuesto desde el borde derecho con backdrop y cierre por gesto o botón.">
        <DrawerDemo />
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

export const MenusYTooltips: Story = {
  name: "Menús y tooltips",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Section title="ContextMenu (blocks)" description="Clic derecho sobre la tarjeta; incluye submenú y acción destructiva.">
        <ContextMenuDemo />
      </Section>
      <Section title="Menu (Propel)" description="Menú con grupos, etiqueta, submenú, atajo y acción destructiva.">
        <Surface className="space-y-3">
          <PropelMenuDemo />
        </Surface>
      </Section>
      <Section title="ContextMenu (Propel)" description="Menú contextual con opciones seleccionables y separador.">
        <PropelContextMenuDemo />
      </Section>
      <Section title="Popover y Tooltip (Propel)" description="Superficies flotantes ancladas a un botón de icono.">
        <Surface>
          <div className="flex flex-wrap items-center gap-4">
            <Tooltip label="Más opciones" shortcut="⌘ K">
              <IconButton
                variant="secondary"
                size="md"
                aria-label="Más opciones"
                icon={<Icon icon={MoreHorizontalOutline} />}
              />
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
                <PopoverBody tabIndex={0}>
                  <div className="w-64 space-y-2">
                    <PopoverTitle>Opciones de edición</PopoverTitle>
                    <PopoverDescription>
                      Superficie rica de Propel para acciones rápidas o formularios breves.
                    </PopoverDescription>
                    <div className="flex gap-2">
                      <Button stretch="auto" label="Guardar cambios" variant="primary" size="sm" />
                      <PopoverClose render={<Button stretch="auto" label="Cerrar" variant="ghost" size="sm" />} />
                    </div>
                  </div>
                </PopoverBody>
              </PopoverContent>
            </Popover>
            <PreviewCard>
              <PreviewCardTrigger
                render={<Button stretch="auto" label="Vista previa" variant="secondary" size="sm" icon={<ShareOutline className="size-4" />} />}
              />
              <PreviewCardContent side="bottom" align="start">
                <div className="w-64 space-y-1 p-1">
                  <p className="text-body-xs-semibold text-primary">Rediseño del portal de clientes</p>
                  <p className="text-caption-sm-regular text-secondary">
                    Vista previa de la tarjeta con metadatos del proyecto.
                  </p>
                </div>
              </PreviewCardContent>
            </PreviewCard>
          </div>
        </Surface>
      </Section>
      <Section title="Base UI Menu y Popover · composición directa" description="Primitivas Base UI con estilos de tokens de Plane.">
        <Surface>
          <div className="flex flex-wrap items-center gap-4">
            <BaseMenu.Root>
              <BaseMenu.Trigger className="inline-flex h-8 items-center gap-1.5 rounded-md border border-subtle bg-layer-1 px-3 text-body-xs-medium text-secondary outline-none hover:bg-layer-1-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong">
                Abrir menú Base UI
              </BaseMenu.Trigger>
              <BaseMenu.Portal>
                <BaseMenu.Positioner sideOffset={6} className="z-50">
                  <BaseMenu.Popup className="min-w-52 rounded-lg border border-subtle bg-surface-1 p-1 shadow-overlay outline-none">
                    <BaseMenu.Item className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-body-xs-medium text-primary outline-none data-highlighted:bg-layer-1-hover">
                      Rediseño del portal
                    </BaseMenu.Item>
                    <BaseMenu.Item className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-body-xs-medium text-primary outline-none data-highlighted:bg-layer-1-hover">
                      Integración de notificaciones
                    </BaseMenu.Item>
                  </BaseMenu.Popup>
                </BaseMenu.Positioner>
              </BaseMenu.Portal>
            </BaseMenu.Root>
            <BasePopover.Root>
              <BasePopover.Trigger className="inline-flex h-8 items-center gap-1.5 rounded-md border border-subtle bg-layer-1 px-3 text-body-xs-medium text-secondary outline-none hover:bg-layer-1-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong">
                Abrir popover Base UI
              </BasePopover.Trigger>
              <BasePopover.Portal>
                <BasePopover.Positioner side="bottom" align="start" sideOffset={8} className="z-50">
                  <BasePopover.Popup className="w-64 rounded-lg border border-subtle bg-surface-1 p-3 shadow-overlay outline-none">
                    <BasePopover.Title className="text-body-sm-semibold text-primary">
                      Opciones de edición
                    </BasePopover.Title>
                    <BasePopover.Description className="mt-1 text-body-xs-regular text-secondary">
                      Popover Base UI anclado con posicionamiento y cierre accesible.
                    </BasePopover.Description>
                  </BasePopover.Popup>
                </BasePopover.Positioner>
              </BasePopover.Portal>
            </BasePopover.Root>
          </div>
        </Surface>
      </Section>
    </div>
  ),
};
