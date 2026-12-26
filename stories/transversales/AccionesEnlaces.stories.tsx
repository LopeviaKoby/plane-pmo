import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AddOutline,
  CopyOutline,
  DeleteOutline,
  LinkOutline,
  MoreHorizontalOutline,
  SearchOutline,
  ShareOutline,
  StarOutline,
} from "@makeplane/propel/icons";
import { AnchorButton } from "@makeplane/propel/components/anchor-button";
import { Button } from "@makeplane/propel/components/button";
import { Icon } from "@makeplane/propel/components/icon";
import { IconButton } from "@makeplane/propel/components/icon-button";
import { IconPill, Pill, PillGroup } from "@makeplane/propel/components/pill";
import { TextButton } from "@makeplane/propel/components/text-button";
import { ControlLink } from "@plane/blocks/layout";
import { PillButton } from "@plane/blocks/pill-button";
import { CountChip } from "@/components/common/count-chip";
import { RemovableChip } from "@/components/common/removable-chip";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/01 Acciones y enlaces",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Acciones y enlaces de Plane. `PillButton`, `ControlLink` y `RemovableChip` provienen de los bloques y la aplicación; `Button`, `IconButton`, `AnchorButton`, `TextButton`, `Pill` e `IconPill` son primitivos de Propel sobre Base UI.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Row({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <Section title={title} description={description}>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </Section>
  );
}

function ActivationDemo() {
  const [count, setCount] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  function reset() {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    setCount(0);
    setSaving(false);
    setSaved(0);
  }

  return (
    <Surface className="space-y-4">
      <div className="space-y-1">
        <h3 className="text-body-sm-semibold text-primary">Activación, foco y carga</h3>
        <p className="text-body-xs-regular text-secondary">
          Un clic o Enter/Space activan una sola vez; el envío ignora dobles activaciones mientras está en curso.
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button stretch="auto"
          label="Contar activación"
          variant="secondary"
          size="md"
          onClick={() => setCount((value) => value + 1)}
        />
        <span className="text-body-xs-regular text-secondary">Activaciones: {count}</span>
        <Button stretch="auto"
          label={saving ? "Guardando…" : "Guardar cambios"}
          variant="primary"
          size="md"
          loading={saving}
          icon={<AddOutline className="size-4" />}
          onClick={() => {
            if (saving) return;
            setSaving(true);
            timerRef.current = window.setTimeout(() => {
              timerRef.current = null;
              setSaving(false);
              setSaved((value) => value + 1);
            }, 450);
          }}
        />
        <span className="text-body-xs-regular text-secondary">Guardados: {saved}</span>
        <Button stretch="auto" label="Reiniciar demo" variant="ghost" size="sm" onClick={reset} />
      </div>
    </Surface>
  );
}

function ChipsDemo() {
  const [items, setItems] = useState([
    { id: "priority", label: "Prioridad: Alta" },
    { id: "state", label: "Estado: En curso" },
    { id: "member", label: "Responsable: Ana Torres" },
  ]);
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {items.map((item) => (
          <RemovableChip
            key={item.id}
            label={item.label}
            ariaLabel={item.label}
            onRemove={() => setItems((current) => current.filter((entry) => entry.id !== item.id))}
          />
        ))}
        {items.length === 0 ? <span className="text-body-xs-regular text-tertiary">Sin filtros aplicados</span> : null}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <RemovableChip label="Solo lectura" ariaLabel="Solo lectura" variant="soft" />
        <CountChip count={12} />
        {items.length < 3 ? (
          <Button stretch="auto"
            label="Restaurar filtros"
            variant="secondary"
            size="xs"
            onClick={() =>
              setItems([
                { id: "priority", label: "Prioridad: Alta" },
                { id: "state", label: "Estado: En curso" },
                { id: "member", label: "Responsable: Ana Torres" },
              ])
            }
          />
        ) : null}
      </div>
    </div>
  );
}

export const Botones: Story = {
  name: "Botones",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Row title="PillButton · tamaños">
        <PillButton size="sm" prependIcon={<AddOutline />}>
          Pequeño
        </PillButton>
        <PillButton size="md" prependIcon={<AddOutline />}>
          Mediano
        </PillButton>
        <PillButton size="lg" prependIcon={<SearchOutline />}>
          Grande
        </PillButton>
      </Row>
      <Row title="PillButton · estados">
        <PillButton size="md">Normal</PillButton>
        <PillButton size="md" isActive>
          Activo
        </PillButton>
        <PillButton size="md" disabled>
          Deshabilitado
        </PillButton>
        <PillButton size="md" prependIcon={<AddOutline />}>
          Crear
        </PillButton>
        <PillButton size="md" prependIcon={<SearchOutline />}>
          Buscar
        </PillButton>
        <PillButton size="md" appendIcon={<MoreHorizontalOutline />}>
          Más acciones
        </PillButton>
      </Row>
      <Row title="Button (Propel) · variantes" description="Seis variantes visuales y semánticas con foco visible.">
        <Button stretch="auto" label="Primario" variant="primary" size="md" icon={<AddOutline className="size-4" />} />
        <Button stretch="auto" label="Secundario" variant="secondary" size="md" />
        <Button stretch="auto" label="Terciario" variant="tertiary" size="md" />
        <Button stretch="auto" label="Ghost" variant="ghost" size="md" icon={<SearchOutline className="size-4" />} />
        <Button stretch="auto" label="Peligro" variant="danger" size="md" icon={<DeleteOutline className="size-4" />} />
        <Button stretch="auto" label="Peligro outline" variant="danger-outline" size="md" />
      </Row>
      <Row
        title="Button (Propel) · tamaños, densidad y estados"
        description="Alturas xs a lg, ancho completo, icono inicial/final, carga y deshabilitado."
      >
        <Button stretch="auto" label="xs" variant="primary" size="xs" />
        <Button stretch="auto" label="sm" variant="primary" size="sm" />
        <Button stretch="auto" label="md" variant="primary" size="md" />
        <Button stretch="auto" label="lg" variant="primary" size="lg" />
        <Button stretch="auto" label="Cargando" variant="primary" size="md" loading />
        <Button stretch="auto" label="Deshabilitado" variant="secondary" size="md" disabled />
        <Button stretch="auto"
          label="Con icono final"
          variant="secondary"
          size="md"
          icon={<ShareOutline className="size-4" />}
          iconPosition="end"
        />
        <Button stretch="auto"
          label="Con icono inicial"
          variant="secondary"
          size="md"
          icon={<CopyOutline className="size-4" />}
          iconPosition="start"
        />
        <div className="w-full max-w-sm">
          <Button label="Ancho completo" variant="secondary" size="md" stretch="full" />
        </div>
      </Row>
      <Row title="IconButton (Propel) · tamaños, variantes y carga" description="Cada botón exige nombre accesible.">
        <IconButton
          aria-label="Notificaciones xs"
          variant="ghost"
          size="xs"
          icon={<Icon icon={SearchOutline} />}
        />
        <IconButton aria-label="Buscar sm" variant="secondary" size="sm" icon={<Icon icon={SearchOutline} />} />
        <IconButton aria-label="Favorito md" variant="ghost" size="md" icon={<Icon icon={StarOutline} />} />
        <IconButton aria-label="Compartir lg" variant="primary" size="lg" icon={<Icon icon={ShareOutline} />} />
        <IconButton
          aria-label="Más opciones secundario"
          variant="secondary"
          size="md"
          icon={<Icon icon={MoreHorizontalOutline} />}
        />
        <IconButton aria-label="Eliminar terciario" variant="tertiary" size="md" icon={<Icon icon={DeleteOutline} />} />
        <IconButton
          aria-label="Cargando acciones"
          variant="secondary"
          size="md"
          loading
          icon={<Icon icon={StarOutline} />}
        />
        <IconButton aria-label="Deshabilitado" variant="ghost" size="md" disabled icon={<Icon icon={StarOutline} />} />
      </Row>
      <ActivationDemo />
    </div>
  ),
};

export const EnlacesYChips: Story = {
  name: "Enlaces y chips",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Row title="AnchorButton (Propel)" description="Enlaces con apariencia de botón, apertura externa y estado deshabilitado.">
        <AnchorButton variant="primary" size="md" label="Abrir documentación" href="https://plane.so" external />
        <AnchorButton variant="secondary" size="md" label="Guía de proyecto" href="https://plane.so" />
        <AnchorButton
          variant="secondary"
          size="sm"
          label="Enlace deshabilitado"
          href="https://plane.so"
          disabled
        />
        <AnchorButton
          variant="primary"
          size="sm"
          label="Con icono"
          href="https://plane.so"
          icon={<LinkOutline className="size-3.5" />}
        />
      </Row>
      <Row title="TextButton (Propel)" description="Acciones tipográficas para cabeceras, metadatos y enlaces de sección.">
        <TextButton variant="primary" size="md" label="Editar detalles" onClick={() => undefined} />
        <TextButton
          variant="primary"
          size="md"
          label="Subir logo"
          icon={<AddOutline className="size-3.5" />}
          iconPosition="start"
          onClick={() => undefined}
        />
        <TextButton variant="secondary" size="md" label="Copiar URL" onClick={() => undefined} />
        <TextButton variant="secondary" size="lg" label="Texto grande" onClick={() => undefined} />
        <TextButton variant="secondary" size="md" label="Deshabilitado" disabled onClick={() => undefined} />
      </Row>
      <Row title="ControlLink (blocks)" description="Enlace de navegación con variantes de color y estado deshabilitado.">
        <ControlLink
          href="https://plane.so"
          onClick={(event) => event.preventDefault()}
          className="text-body-sm-medium text-accent-primary hover:underline"
        >
          Documentación de Plane
        </ControlLink>
        <ControlLink
          href="https://plane.so"
          onClick={(event) => event.preventDefault()}
          className="inline-flex items-center gap-1 text-body-sm-medium text-secondary hover:text-primary"
        >
          <LinkOutline className="size-4" />
          Enlace secundario
        </ControlLink>
        <ControlLink
          href="#"
          onClick={(event) => event.preventDefault()}
          disabled
          className="text-body-sm-medium text-disabled"
        >
          Enlace deshabilitado
        </ControlLink>
      </Row>
      <Row title="Pill (Propel) · tamaños y variantes" description="Etiquetas y filtros con iconos, carga y estado deshabilitado.">
        <Pill label="Outline xs" size="xs" variant="outline" />
        <Pill label="Outline sm" size="sm" variant="outline" />
        <Pill label="Soft md" size="md" variant="soft" />
        <Pill label="Ghost" size="md" variant="ghost" />
        <Pill
          label="Con icono"
          size="md"
          variant="outline"
          startIcon={<Icon icon={LinkOutline} />}
          endIcon={<Icon icon={AddOutline} />}
        />
        <Pill label="Cargando" size="md" variant="outline" loading />
        <Pill label="Deshabilitado" size="md" variant="outline" disabled />
        <IconPill aria-label="Añadir filtro" size="md" icon={<Icon icon={AddOutline} />} />
        <IconPill aria-label="Buscando" size="sm" loading icon={<Icon icon={SearchOutline} />} />
        <PillGroup size="md" aria-label="Condición de filtro">
          <Pill label="Estado" size="md" variant="outline" />
          <Pill label="En curso" size="md" variant="soft" />
        </PillGroup>
      </Row>
      <Section title="RemovableChip y CountChip (aplicación)" description="Chips removibles de filtros aplicados y contador de insignia.">
        <Surface>
          <ChipsDemo />
        </Surface>
      </Section>
    </div>
  ),
};
