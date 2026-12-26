import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AddOutline,
  CopyOutline,
  DeleteOutline,
  EditOutline,
  InboxOutline,
  LinkOutline,
  MoreHorizontalOutline,
  SearchOutline,
  StarOutline,
} from "@makeplane/propel/icons";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { Button } from "@makeplane/propel/components/button";
import { Collapsible } from "@makeplane/propel/components/collapsible";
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
import { Icon } from "@makeplane/propel/components/icon";
import { IconButton } from "@makeplane/propel/components/icon-button";
import { Menu, MenuContent, MenuItem, MenuSubmenu, MenuSubmenuContent, MenuSubmenuTrigger, MenuTrigger } from "@makeplane/propel/components/menu";
import { Popover, PopoverBody, PopoverClose, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "@makeplane/propel/components/popover";
import { ScrollArea } from "@makeplane/propel/components/scroll-area";
import { Tooltip } from "@makeplane/propel/components/tooltip";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/04 Capas y menús",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Áreas con desplazamiento, secciones plegables y recorridos de capas anidadas. Se usan ScrollArea, Collapsible, Dialog, Menu, Popover y Tooltip de Propel, más Collapsible de Base UI en composición directa.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const DesplazamientoYPlegado: Story = {
  name: "Desplazamiento y plegado",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Section
        title="ScrollArea (Propel)"
        description="Contenedor con scroll vertical, barra visible y foco por teclado sobre el viewport."
      >
        <div className="max-w-md space-y-4">
          <ScrollArea orientation="vertical" size="sm">
            <div className="h-48 space-y-2 overflow-y-auto rounded-lg border border-subtle bg-surface-1 p-3">
              {Array.from({ length: 12 }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  className="flex w-full items-center gap-2 rounded-md border border-subtle bg-layer-1 px-3 py-2 text-left text-body-xs-regular text-primary hover:bg-layer-1-hover"
                >
                  <InboxOutline className="size-4 shrink-0 text-tertiary" />
                  Elemento {index + 1} del listado desplazable
                </button>
              ))}
            </div>
          </ScrollArea>
          <ScrollArea orientation="horizontal" size="sm">
            <div className="flex w-max gap-2 rounded-lg border border-subtle bg-surface-1 p-3">
              {Array.from({ length: 10 }, (_, index) => (
                <span
                  key={index}
                  className="inline-flex h-8 shrink-0 items-center rounded-md border border-subtle bg-layer-1 px-3 text-body-xs-medium text-secondary"
                >
                  Columna {index + 1}
                </span>
              ))}
            </div>
          </ScrollArea>
        </div>
      </Section>
      <Section
        title="Collapsible (Propel)"
        description="Sección plegable con disparador, contenido y accesorio final; conserva foco al plegar."
      >
        <div className="max-w-md space-y-3">
          <Surface className="p-3">
            <Collapsible
              defaultOpen
              trigger="Detalles del proyecto"
              trailing={<span className="text-caption-sm-regular text-tertiary">3 campos</span>}
            >
              <div className="space-y-2 pt-2">
                <p className="text-body-xs-regular text-secondary">
                  Contenido desplegable con una acción interna para comprobar el retorno del foco al plegar.
                </p>
                <Button stretch="auto" label="Acción interna" variant="secondary" size="sm" />
              </div>
            </Collapsible>
          </Surface>
          <Surface className="p-3">
            <Collapsible trigger="Historial de cambios">
              <p className="pt-2 text-body-xs-regular text-secondary">
                Tres actualizaciones recientes del proyecto.
              </p>
            </Collapsible>
          </Surface>
        </div>
      </Section>
      <Section
        title="Base UI Collapsible · composición directa"
        description="Root, Trigger y Panel de Base UI con tokens de Plane."
      >
        <div className="max-w-md">
          <BaseCollapsible.Root defaultOpen className="rounded-lg border border-subtle bg-surface-1 p-3">
            <BaseCollapsible.Trigger className="flex w-full items-center justify-between gap-2 text-left text-body-xs-medium text-primary outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong">
              <span>Notas del plan</span>
              <span className="text-caption-sm-regular text-tertiary">Base UI</span>
            </BaseCollapsible.Trigger>
            <BaseCollapsible.Panel className="pt-2 text-body-xs-regular text-secondary">
              El panel se muestra y oculta con el estado abierto del primitivo Base UI.
            </BaseCollapsible.Panel>
          </BaseCollapsible.Root>
        </div>
      </Section>
    </div>
  ),
};

function NestedPopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button stretch="auto" label="Abrir popover externo" variant="secondary" size="sm" />} />
      <PopoverContent variant="rich" side="bottom" align="start">
        <PopoverBody tabIndex={0}>
          <div className="grid w-64 gap-2">
            <PopoverTitle>Capas de edición</PopoverTitle>
            <PopoverDescription>
              El popover interno se abre por encima de este panel; Escape cierra solo la capa superior.
            </PopoverDescription>
            <Popover>
              <PopoverTrigger
                render={<Button stretch="auto" label="Abrir popover interno" variant="secondary" size="sm" icon={<AddOutline className="size-3.5" />} />}
              />
              <PopoverContent variant="rich" side="right" align="start">
                <PopoverBody tabIndex={0}>
                  <div className="grid w-56 gap-2">
                    <PopoverTitle>Opciones avanzadas</PopoverTitle>
                    <PopoverDescription>Panel interno con su propio foco y cierre.</PopoverDescription>
                    <PopoverClose render={<Button stretch="auto" label="Cerrar popover interno" variant="ghost" size="sm" />} />
                  </div>
                </PopoverBody>
              </PopoverContent>
            </Popover>
            <PopoverClose render={<Button stretch="auto" label="Cerrar popover externo" variant="ghost" size="sm" />} />
          </div>
        </PopoverBody>
      </PopoverContent>
    </Popover>
  );
}

function NestedDialogDemo() {
  const [outerOpen, setOuterOpen] = useState(false);
  const [innerOpen, setInnerOpen] = useState(false);
  return (
    <>
      <Dialog open={outerOpen} onOpenChange={setOuterOpen}>
        <Button stretch="auto"
          label="Abrir diálogo anidado"
          variant="primary"
          size="md"
          render={<DialogTrigger />}
        />
        <DialogContent size="lg">
          <DialogCloseGroup>
            <IconButton
              variant="ghost"
              size="xs"
              aria-label="Cerrar"
              icon={<Icon icon={DeleteOutline} />}
              render={<DialogClose />}
            />
          </DialogCloseGroup>
          <DialogMain>
            <DialogHeader>
              <DialogHeading>
                <DialogTitle>Plan de trabajo del proyecto</DialogTitle>
                <DialogDescription>
                  Revisa las opciones del plan y abre capas secundarias sin perder el contexto del diálogo principal.
                </DialogDescription>
              </DialogHeading>
            </DialogHeader>
            <DialogBody tabIndex={0}>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <Button stretch="auto"
                    label="Abrir diálogo secundario"
                    variant="secondary"
                    size="sm"
                    onClick={() => setInnerOpen(true)}
                  />
                  <Menu>
                    <MenuTrigger render={<Button stretch="auto" label="Abrir menú interno" variant="secondary" size="sm" />} />
                    <MenuContent align="start">
                      <MenuItem label="Editar plan" onSelect={() => undefined} />
                      <MenuSubmenu>
                        <MenuSubmenuTrigger label="Más acciones" />
                        <MenuSubmenuContent>
                          <MenuItem label="Exportar plan" onSelect={() => undefined} />
                          <MenuItem label="Archivar plan" variant="danger" onSelect={() => undefined} />
                        </MenuSubmenuContent>
                      </MenuSubmenu>
                    </MenuContent>
                  </Menu>
                  <NestedPopoverDemo />
                  <Tooltip label="Ayuda contextual dentro del diálogo">
                    <IconButton
                      aria-label="Ayuda contextual"
                      variant="secondary"
                      size="sm"
                      icon={<Icon icon={MoreHorizontalOutline} />}
                    />
                  </Tooltip>
                </div>
                <Collapsible defaultOpen trigger="Notas del plan">
                  <div className="space-y-2 pt-2">
                    <p className="text-body-xs-regular text-secondary">
                      Las capas internas conservan el foco y cierran solo la capa superior con Escape.
                    </p>
                    <Button stretch="auto" label="Acción de notas" variant="secondary" size="sm" />
                  </div>
                </Collapsible>
              </div>
            </DialogBody>
          </DialogMain>
          <DialogActions>
            <Button variant="ghost" size="sm" stretch="auto" label="Cerrar diálogo" render={<DialogClose />} />
          </DialogActions>
          <Dialog open={innerOpen} onOpenChange={setInnerOpen}>
            <DialogContent size="sm">
              <DialogMain>
                <DialogHeader>
                  <DialogHeading>
                    <DialogTitle>Confirmación interna</DialogTitle>
                    <DialogDescription>
                      Esta capa se apila sobre el diálogo principal y devuelve el foco al cerrarse.
                    </DialogDescription>
                  </DialogHeading>
                </DialogHeader>
              </DialogMain>
              <DialogActions>
                <Button
                  variant="secondary"
                  size="sm"
                  stretch="auto"
                  label="Cerrar diálogo secundario"
                  render={<DialogClose />}
                />
              </DialogActions>
            </DialogContent>
          </Dialog>
        </DialogContent>
      </Dialog>
    </>
  );
}

function EdgeLayerDemo() {
  return (
    <Surface className="flex min-h-64 flex-wrap items-end justify-end gap-3">
      <Tooltip label="Tooltip cerca del borde inferior derecho con texto extenso para comprobar el ajuste dentro del viewport">
        <Button stretch="auto" label="Tooltip en borde" variant="secondary" size="sm" />
      </Tooltip>
      <Popover>
        <PopoverTrigger render={<Button stretch="auto" label="Popover en borde" variant="secondary" size="sm" />} />
        <PopoverContent variant="rich" side="bottom" align="end">
          <PopoverBody tabIndex={0}>
            <div className="grid w-60 gap-2">
              <PopoverTitle>Posición ajustada</PopoverTitle>
              <PopoverDescription>
                El panel se reposiciona para permanecer dentro del viewport sin recortar su contenido.
              </PopoverDescription>
            </div>
          </PopoverBody>
        </PopoverContent>
      </Popover>
    </Surface>
  );
}

export const CapasAnidadas: Story = {
  name: "Capas anidadas",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Section
        title="Diálogo con capas internas"
        description="Un diálogo principal contiene un diálogo secundario, un menú con submenú, popovers anidados y un tooltip."
      >
        <NestedDialogDemo />
      </Section>
      <Section
        title="Posicionamiento cerca de los bordes"
        description="Popovers y tooltips abiertos junto al borde inferior derecho permanecen dentro del viewport."
      >
        <EdgeLayerDemo />
      </Section>
      <Section title="Referencias de capas" description="Iconos y acciones usadas en los recorridos.">
        <Surface className="flex flex-wrap gap-3">
          <Icon icon={LinkOutline} />
          <Icon icon={CopyOutline} />
          <Icon icon={EditOutline} />
          <Icon icon={DeleteOutline} />
          <Icon icon={SearchOutline} />
          <Icon icon={StarOutline} />
        </Surface>
      </Section>
    </div>
  ),
};
