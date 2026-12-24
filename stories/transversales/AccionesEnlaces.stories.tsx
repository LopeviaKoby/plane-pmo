import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AddOutline,
  LinkOutline,
  MoreHorizontalOutline,
  SearchOutline,
  ShareOutline,
  StarOutline,
} from "@makeplane/propel/icons";
import { Button } from "@makeplane/propel/components/button";
import { ControlLink } from "@plane/blocks/layout";
import { PillButton } from "@plane/blocks/pill-button";

const meta = {
  title: "Transversales/01 Acciones y enlaces",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Acciones y enlaces de Plane. `PillButton` y `ControlLink` vienen de `@plane/blocks`; `Button` es el primitivo de `@makeplane/propel` que usan las pantallas de la aplicación.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-body-sm-semibold text-secondary">{title}</h2>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </section>
  );
}

export const Botones: Story = {
  name: "Botones",
  render: () => (
    <div className="max-w-3xl space-y-8">
      <Section title="PillButton · tamaños">
        <PillButton size="sm">Pequeño</PillButton>
        <PillButton size="md">Mediano</PillButton>
        <PillButton size="lg">Grande</PillButton>
      </Section>
      <Section title="PillButton · estados">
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
      </Section>
      <Section title="Button (Propel) · variantes">
        <Button label="Primario" variant="primary" size="md" icon={<AddOutline className="size-4" />} />
        <Button label="Secundario" variant="secondary" size="md" />
        <Button label="Terciario" variant="tertiary" size="md" />
        <Button label="Ghost" variant="ghost" size="md" icon={<SearchOutline className="size-4" />} />
        <Button label="Peligro" variant="danger" size="md" />
        <Button label="Peligro outline" variant="danger-outline" size="md" />
      </Section>
      <Section title="Button (Propel) · tamaños y estados">
        <Button label="xs" variant="primary" size="xs" />
        <Button label="sm" variant="primary" size="sm" />
        <Button label="md" variant="primary" size="md" />
        <Button label="lg" variant="primary" size="lg" />
        <Button label="Cargando" variant="primary" size="md" loading />
        <Button label="Deshabilitado" variant="primary" size="md" disabled />
        <Button
          label="Con icono final"
          variant="secondary"
          size="md"
          icon={<ShareOutline className="size-4" />}
          iconPosition="end"
        />
      </Section>
    </div>
  ),
};

export const EnlacesYChips: Story = {
  name: "Enlaces y chips",
  render: () => (
    <div className="max-w-3xl space-y-8">
      <Section title="ControlLink">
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
      </Section>
      <Section title="Botones de icono y énfasis">
        <button
          type="button"
          aria-label="Más opciones"
          className="grid size-7 place-items-center rounded-md text-secondary transition-colors hover:bg-layer-1-hover hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
        >
          <MoreHorizontalOutline className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Favorito"
          className="grid size-7 place-items-center rounded-md text-secondary transition-colors hover:bg-layer-1-hover hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-strong"
        >
          <StarOutline className="size-4" />
        </button>
        <span className="inline-flex h-6 items-center rounded-sm border border-accent-subtle bg-accent-subtle px-2 text-caption-sm-medium text-accent-primary">
          Chip de énfasis
        </span>
        <span className="inline-flex h-6 items-center rounded-sm border border-subtle bg-layer-1 px-2 text-caption-sm-medium text-secondary">
          Chip neutro
        </span>
      </Section>
    </div>
  ),
};
