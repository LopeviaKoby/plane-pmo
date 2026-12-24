import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Transversales/00 Guía rápida",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Catálogo aislado de componentes de Plane para comparar lado a lado con el catálogo de Meridian. Todo el contenido, los estilos y los datos provienen exclusivamente de este repositorio de Plane; no se reutiliza ningún artefacto de Meridian.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const FAMILIES = [
  ["Transversales/01 Acciones y enlaces", "PillButton, Button de Propel, ControlLink y chips."],
  ["Transversales/02 Formularios", "Campos, contraseñas, fortaleza y opciones OAuth."],
  ["Transversales/03 Navegación y estructura", "Breadcrumbs, encabezados, filas, tarjetas y contenedores."],
  ["Transversales/04 Capas y menús", "Diálogos, menús contextuales, portales y popovers."],
  ["Transversales/05 Estados y mensajes", "Spinners, esqueletos, estados vacíos y toasts."],
  ["Transversales/06 Datos y selección", "Selectores de entidad, propiedades, color y listas virtualizadas."],
  ["Transversales/07 Selector de emojis e iconos", "Selector de emoji/icono, reacciones e iconografía."],
  ["Transversales/08 Datos y visualización", "Gráficos de área, barras, línea, pastel, radar y mapa de árbol."],
  ["Foundations/Colors y Foundations/Typography", "Tokens de color y tipografía expuestos por Propel."],
  [
    "Producto/Alta de usuario y espacio de trabajo",
    "Alta de usuario, acceso y creación de espacio con bloques reales.",
  ],
] as const;

export const Inicio: Story = {
  name: "Inicio",
  render: () => (
    <main className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <p className="text-caption-sm-medium tracking-wide text-tertiary uppercase">Plane · Catálogo aislado</p>
        <h1 className="text-h4-semibold text-primary">Storybook de componentes de Plane</h1>
        <p className="text-body-sm-regular text-secondary">
          Organizado con la misma taxonomía de familias e historias que el catálogo de Meridian, pero con componentes,
          tokens y estilos propios de Plane. Cambia entre <strong>Light</strong> y <strong>Dark</strong> desde la barra
          de herramientas.
        </p>
      </header>
      <section className="rounded-lg border border-subtle bg-surface-1 p-5">
        <h2 className="text-body-sm-semibold text-primary">Familias incluidas</h2>
        <dl className="mt-4 divide-y divide-subtle">
          {FAMILIES.map(([family, description]) => (
            <div key={family} className="grid gap-1 py-3 sm:grid-cols-[minmax(0,17rem)_1fr] sm:gap-4">
              <dt className="text-body-xs-semibold text-primary">{family}</dt>
              <dd className="text-body-xs-regular text-secondary">{description}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="rounded-lg border border-subtle bg-surface-1 p-5 text-body-xs-regular text-secondary">
        <h2 className="text-body-sm-semibold text-primary">Alcance de esta primera entrega</h2>
        <p className="mt-2">
          Se documentan las familias y componentes principales de <code className="font-mono">@plane/blocks</code> y una
          composición de alta de usuario y espacio de trabajo con piezas reales de Plane. Las pantallas de aplicación
          que dependen de stores, router o servicios de red quedan fuera de esta entrega aislada.
        </p>
      </section>
    </main>
  ),
};
