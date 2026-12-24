import type { Meta, StoryObj } from "@storybook/react-vite";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Foundations/Typography",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Tipografía real de Plane: familias, pesos y escala de estilos definidas por Propel y cargadas con las fuentes de la aplicación (Inter Variable, IBM Plex Mono y Material Symbols Rounded).",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const HEADINGS = [
  ["text-h1-semibold", "H1 semibold", "Planifica sin fricción"],
  ["text-h2-semibold", "H2 semibold", "Planifica sin fricción"],
  ["text-h3-semibold", "H3 semibold", "Planifica sin fricción"],
  ["text-h4-semibold", "H4 semibold", "Planifica sin fricción"],
  ["text-h6-semibold", "H6 semibold", "Planifica sin fricción"],
] as const;

const BODY = [
  ["text-body-md-regular", "Body md regular", "Coordina proyectos, ciclos y módulos en un solo lugar."],
  ["text-body-md-medium", "Body md medium", "Coordina proyectos, ciclos y módulos en un solo lugar."],
  ["text-body-sm-regular", "Body sm regular", "Coordina proyectos, ciclos y módulos en un solo lugar."],
  ["text-body-sm-medium", "Body sm medium", "Coordina proyectos, ciclos y módulos en un solo lugar."],
  ["text-body-sm-semibold", "Body sm semibold", "Coordina proyectos, ciclos y módulos en un solo lugar."],
  ["text-body-xs-regular", "Body xs regular", "Coordina proyectos, ciclos y módulos en un solo lugar."],
  ["text-body-xs-medium", "Body xs medium", "Coordina proyectos, ciclos y módulos en un solo lugar."],
  ["text-caption-sm-regular", "Caption sm regular", "Etiquetas auxiliares y metadatos"],
  ["text-caption-sm-medium", "Caption sm medium", "Etiquetas auxiliares y metadatos"],
  ["text-caption-md-regular", "Caption md regular", "Etiquetas auxiliares y metadatos"],
] as const;

const WEIGHTS = [
  ["font-light", "Light 350", "--font-weight-light"],
  ["font-regular", "Regular 450", "--font-weight-regular"],
  ["font-medium", "Medium 500", "--font-weight-medium"],
  ["font-semibold", "Semibold 600", "--font-weight-semibold"],
  ["font-bold", "Bold 700", "--font-weight-bold"],
  ["font-heavy", "Heavy 800", "--font-weight-heavy"],
] as const;

export const EscalaTipografica: Story = {
  name: "Escala tipográfica",
  render: () => (
    <div className="max-w-5xl space-y-8">
      <Section
        title="Encabezados"
        description="Clases de utilidad de Propel; tamaño, interlineado y peso se aplican juntos."
      >
        <Surface className="space-y-5">
          {HEADINGS.map(([className, , text]) => (
            <div
              key={className}
              className="flex flex-col gap-1 border-b border-subtle pb-4 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <code className="font-mono w-56 shrink-0 text-caption-sm-regular text-tertiary">{className}</code>
              <p className={`${className} text-primary`}>{text}</p>
            </div>
          ))}
        </Surface>
      </Section>
      <Section title="Cuerpo y captions" description="Textos de interfaz y metadatos.">
        <Surface className="space-y-4">
          {BODY.map(([className, , text]) => (
            <div
              key={className}
              className="flex flex-col gap-1 border-b border-subtle pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <code className="font-mono w-56 shrink-0 text-caption-sm-regular text-tertiary">{className}</code>
              <p className={`${className} text-primary`}>{text}</p>
            </div>
          ))}
        </Surface>
      </Section>
    </div>
  ),
};

export const FamiliasYPesos: Story = {
  name: "Familias y pesos",
  render: () => (
    <div className="max-w-5xl space-y-8">
      <Section title="Familias" description="Familias definidas por los tokens de Propel.">
        <div className="grid gap-4 md:grid-cols-3">
          <Surface>
            <p className="font-mono text-caption-sm-regular text-tertiary">font-heading</p>
            <p className="mt-2 font-heading text-h4-semibold text-primary">Plane Heading</p>
            <p className="mt-1 font-body text-body-xs-regular text-secondary">Inter Variable</p>
          </Surface>
          <Surface>
            <p className="font-mono text-caption-sm-regular text-tertiary">font-body</p>
            <p className="mt-2 font-body text-h4-semibold text-primary">Plane Body</p>
            <p className="mt-1 font-body text-body-xs-regular text-secondary">Inter Variable</p>
          </Surface>
          <Surface>
            <p className="font-mono text-caption-sm-regular text-tertiary">font-mono</p>
            <p
              className="mt-2 text-h4-semibold text-primary"
              style={{ fontFamily: '"IBM Plex Mono", ui-monospace, monospace' }}
            >
              Plane Mono
            </p>
            <p className="mt-1 font-body text-body-xs-regular text-secondary">IBM Plex Mono</p>
          </Surface>
        </div>
      </Section>
      <Section title="Pesos" description="Pesos disponibles en la escala tipográfica.">
        <Surface className="space-y-3">
          {WEIGHTS.map(([className, label, token]) => (
            <div
              key={className}
              className="flex flex-col gap-1 border-b border-subtle pb-3 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:gap-6"
            >
              <code className="font-mono w-56 shrink-0 text-caption-sm-regular text-tertiary">{className}</code>
              <p className={`${className} text-h5-semibold text-primary`}>{label}</p>
              <code className="font-mono ml-auto text-caption-sm-regular text-tertiary">{token}</code>
            </div>
          ))}
        </Surface>
      </Section>
    </div>
  ),
};
