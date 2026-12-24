import type { Meta, StoryObj } from "@storybook/react-vite";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Foundations/Colors",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Tokens de color reales de Plane expuestos por Propel. Cambia entre Light y Dark en la barra de herramientas para ver la misma paleta con los valores del tema correspondiente.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type SwatchKind = "fill" | "text" | "border";

function Swatch({ token, kind = "fill" }: { token: string; kind?: SwatchKind }) {
  return (
    <div className="min-w-0 rounded-md border border-subtle bg-surface-1 p-2">
      {kind === "fill" ? (
        <div className="h-12 w-full rounded-sm border border-subtle" style={{ background: `var(${token})` }} />
      ) : kind === "text" ? (
        <div className="flex h-12 w-full items-center justify-center rounded-sm border border-subtle bg-layer-1">
          <span className="text-h6-semibold" style={{ color: `var(${token})` }}>
            Aa
          </span>
        </div>
      ) : (
        <div className="flex h-12 w-full items-center justify-center rounded-sm">
          <div className="h-8 w-full rounded-sm border-2" style={{ borderColor: `var(${token})` }} />
        </div>
      )}
      <p className="font-mono mt-2 truncate text-caption-sm-regular text-secondary">{token}</p>
    </div>
  );
}

function SwatchGrid({ tokens, kind = "fill" }: { tokens: string[]; kind?: SwatchKind }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {tokens.map((token) => (
        <Swatch key={token} token={token} kind={kind} />
      ))}
    </div>
  );
}

const SURFACES = [
  "--bg-canvas",
  "--bg-surface-1",
  "--bg-surface-2",
  "--bg-layer-1",
  "--bg-layer-2",
  "--bg-layer-3",
  "--bg-inverse",
  "--bg-layer-transparent",
];

const TEXT_TOKENS = [
  "--txt-primary",
  "--txt-secondary",
  "--txt-tertiary",
  "--txt-placeholder",
  "--txt-disabled",
  "--txt-accent-primary",
  "--txt-on-color",
  "--txt-inverse",
  "--txt-link-primary",
  "--txt-success-primary",
  "--txt-warning-primary",
  "--txt-danger-primary",
];

const BORDERS = [
  "--border-subtle",
  "--border-subtle-1",
  "--border-strong",
  "--border-strong-1",
  "--border-accent-strong",
  "--border-accent-subtle",
  "--border-success-strong",
  "--border-warning-strong",
  "--border-danger-strong",
];

const STATUS_FILLS = [
  "--bg-accent-primary",
  "--bg-accent-subtle",
  "--bg-info-primary",
  "--bg-info-subtle",
  "--bg-success-primary",
  "--bg-success-subtle",
  "--bg-warning-primary",
  "--bg-warning-subtle",
  "--bg-danger-primary",
  "--bg-danger-subtle",
];

const PRIORITIES = ["--priority-urgent", "--priority-high", "--priority-medium", "--priority-low", "--priority-none"];

const BRAND = Array.from({ length: 12 }, (_, index) => `--brand-${index === 0 ? 50 : index * 100}`);
const NEUTRALS = [
  "--neutral-black",
  ...Array.from({ length: 12 }, (_, index) => `--neutral-${(index + 1) * 100}`),
  "--neutral-white",
];

export const SuperficiesYTexto: Story = {
  name: "Superficies y texto",
  render: () => (
    <div className="max-w-6xl space-y-8">
      <Section title="Superficies" description="Fondos de página, superficie y capas.">
        <SwatchGrid tokens={SURFACES} />
      </Section>
      <Section title="Texto" description="Jerarquía de texto, acentos y colores semánticos.">
        <SwatchGrid tokens={TEXT_TOKENS} kind="text" />
      </Section>
      <Section title="Bordes" description="Bordes sutiles, fuertes y de estado.">
        <SwatchGrid tokens={BORDERS} kind="border" />
      </Section>
    </div>
  ),
};

export const MarcaYEstados: Story = {
  name: "Marca, neutros y estados",
  render: () => (
    <div className="max-w-6xl space-y-8">
      <Section title="Escala de marca" description="Rampa `--brand-50` a `--brand-1200`.">
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {BRAND.map((token) => (
            <div key={token} className="space-y-1">
              <div className="h-12 rounded-md border border-subtle" style={{ background: `var(${token})` }} />
              <p className="font-mono truncate text-caption-sm-regular text-tertiary">{token.replace("--", "")}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Escala neutra" description="Rampa de neutros usada para superficies, bordes y texto.">
        <div className="grid grid-cols-4 gap-2 sm:grid-cols-7 lg:grid-cols-14">
          {NEUTRALS.map((token) => (
            <div key={token} className="space-y-1">
              <div className="h-12 rounded-md border border-subtle" style={{ background: `var(${token})` }} />
              <p className="font-mono truncate text-caption-sm-regular text-tertiary">{token.replace("--", "")}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Estados" description="Fondos de acento e intención, y colores de prioridad.">
        <Surface className="space-y-6">
          <SwatchGrid tokens={STATUS_FILLS} />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {PRIORITIES.map((token) => (
              <div key={token} className="flex items-center gap-3 rounded-md border border-subtle bg-layer-1 p-3">
                <span className="size-4 rounded-full" style={{ background: `var(${token})` }} />
                <span className="font-mono truncate text-caption-sm-regular text-secondary">{token}</span>
              </div>
            ))}
          </div>
        </Surface>
      </Section>
    </div>
  ),
};
