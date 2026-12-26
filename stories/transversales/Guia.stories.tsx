import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Transversales/00 Guía rápida",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Índice del catálogo de Plane: familias, orden y enlaces directos a cada historia con componentes, bloques, primitivos de Propel y Base UI.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type StoryLink = readonly [label: string, id: string];

const FAMILIES: readonly { family: string; description: string; stories: readonly StoryLink[] }[] = [
  {
    family: "Transversales · 01 Acciones y enlaces",
    description: "PillButton, Button, IconButton, AnchorButton, TextButton, Pill, ControlLink y chips.",
    stories: [
      ["Botones", "transversales-01-acciones-y-enlaces--botones"],
      ["Enlaces y chips", "transversales-01-acciones-y-enlaces--enlaces-y-chips"],
    ],
  },
  {
    family: "Transversales · 02 Formularios",
    description: "Campos, búsqueda, áreas de texto, validación, contraseña, fortaleza, selección, OAuth y Field.",
    stories: [
      ["Campos de texto", "transversales-02-formularios--campos-de-texto"],
      ["Contraseña y fortaleza", "transversales-02-formularios--contrasena-y-fortaleza"],
      ["Selección", "transversales-02-formularios--seleccion"],
      ["Acceso con proveedores", "transversales-02-formularios--acceso-con-proveedores"],
    ],
  },
  {
    family: "Transversales · 03 Navegación y estructura",
    description: "Encabezados, breadcrumbs, pestañas, tarjetas, página, listas, tablas y paginación.",
    stories: [
      ["Encabezados", "transversales-03-navegación-y-estructura--encabezados"],
      ["Migas y selector de navegación", "transversales-03-navegación-y-estructura--migas-y-pestanas"],
      ["Pestañas", "transversales-03-navegación-y-estructura--pestanas"],
      ["Tarjetas y contenedores", "transversales-03-navegación-y-estructura--tarjetas-y-contenedores"],
      ["Página", "transversales-03-navegación-y-estructura--pagina"],
      ["Listas, tablas y paginación", "transversales-03-navegación-y-estructura--listas-tablas-y-paginacion"],
    ],
  },
  {
    family: "Transversales · 04 Capas y menús",
    description: "Diálogos, alertas, drawer, menús, popovers, tooltips, scroll, collapsible y capas anidadas.",
    stories: [
      ["Diálogo y confirmación", "transversales-04-capas-y-menús--dialogo-y-confirmacion"],
      ["Menús y tooltips", "transversales-04-capas-y-menús--menus-y-tooltips"],
      ["Desplazamiento y plegado", "transversales-04-capas-y-menús--desplazamiento-y-plegado"],
      ["Capas anidadas", "transversales-04-capas-y-menús--capas-anidadas"],
    ],
  },
  {
    family: "Transversales · 05 Estados y mensajes",
    description: "Carga, progreso, esqueletos, estados vacíos, banners, toasts, insignias, avatares y grupos.",
    stories: [
      ["Cargando y placeholders", "transversales-05-estados-y-mensajes--cargando-y-placeholders"],
      ["Estados vacíos", "transversales-05-estados-y-mensajes--estados-vacios"],
      ["Avisos y notificaciones", "transversales-05-estados-y-mensajes--avisos-y-notificaciones"],
      ["Insignias y avatares", "transversales-05-estados-y-mensajes--insignias-y-avatares"],
    ],
  },
  {
    family: "Transversales · 06 Datos y selección",
    description: "Selectores, combobox, propiedades, calendario, color, favoritos, orden y listas virtualizadas.",
    stories: [
      ["Selector buscable", "transversales-06-datos-y-selección--selector-buscable"],
      ["Propiedades de trabajo", "transversales-06-datos-y-selección--propiedades-de-trabajo"],
      ["Calendario", "transversales-06-datos-y-selección--calendario"],
      ["Color, favoritos y orden", "transversales-06-datos-y-selección--color-y-orden"],
      ["Listas virtualizadas", "transversales-06-datos-y-selección--listas-virtualizadas"],
    ],
  },
  {
    family: "Transversales · 07 Selector de emojis e iconos",
    description: "Selector de emojis e iconos, reacciones e iconografía de producto.",
    stories: [
      ["Selector de emojis e iconos", "transversales-07-selector-de-emojis-e-iconos--selector-de-emojis"],
      ["Iconografía de producto", "transversales-07-selector-de-emojis-e-iconos--iconografia-de-producto"],
    ],
  },
  {
    family: "Transversales · 08 Datos y visualización",
    description: "Gráficos de área, barras, línea, pastel, radar y mapa de árbol.",
    stories: [["Gráficos de análisis", "transversales-08-datos-y-visualización--graficos"]],
  },
  {
    family: "Foundations · Colors",
    description: "Tokens de color reales de Plane: superficies, texto, bordes, marca, neutros, estados y prioridades.",
    stories: [
      ["Superficies y texto", "foundations-colors--superficies-y-texto"],
      ["Marca, neutros y estados", "foundations-colors--marca-y-estados"],
    ],
  },
  {
    family: "Foundations · Typography",
    description: "Escala tipográfica de Propel, familias Inter Variable, IBM Plex Mono y Material Symbols.",
    stories: [
      ["Escala tipográfica", "foundations-typography--escala-tipografica"],
      ["Familias y pesos", "foundations-typography--familias-y-pesos"],
    ],
  },
  {
    family: "Editor · Componentes del editor",
    description: "Documento, texto enriquecido, texto ligero, barra de comandos, enlaces y selector de emoji.",
    stories: [
      ["Documento", "editor-componentes-del-editor--documento"],
      ["Texto enriquecido", "editor-componentes-del-editor--texto-enriquecido"],
      ["Menús y enlaces", "editor-componentes-del-editor--menus-y-enlaces"],
    ],
  },
  {
    family: "Producto · Alta de usuario y espacio de trabajo",
    description: "Alta de usuario, acceso y creación de espacio con bloques reales.",
    stories: [
      ["Alta de usuario", "producto-alta-de-usuario-y-espacio-de-trabajo--alta-de-usuario"],
      ["Alta de espacio de trabajo", "producto-alta-de-usuario-y-espacio-de-trabajo--alta-de-espacio-de-trabajo"],
    ],
  },
  {
    family: "Producto · Actividad y detalle",
    description: "Tarjetas de actividad, comentarios, widgets de detalle, votos y acciones.",
    stories: [
      ["Actividad y comentarios", "producto-actividad-y-detalle--actividad-y-comentarios"],
      ["Detalle de entidad", "producto-actividad-y-detalle--detalle-de-entidad"],
    ],
  },
];

function StoryAnchor({ label, id }: { label: string; id: string }) {
  return (
    <a
      href={`/?path=/story/${encodeURIComponent(id)}`}
      target="_top"
      data-guide-link={id}
      className="inline-flex h-6 items-center rounded-sm border border-subtle bg-layer-1 px-2 text-caption-sm-medium text-accent-primary hover:bg-layer-1-hover"
    >
      {label}
    </a>
  );
}

export const Inicio: Story = {
  name: "Inicio",
  render: () => (
    <main className="mx-auto max-w-3xl space-y-6">
      <header className="space-y-2">
        <p className="text-caption-sm-medium tracking-wide text-tertiary uppercase">Plane · Catálogo aislado</p>
        <h1 className="text-h4-semibold text-primary">Storybook de componentes de Plane</h1>
        <p className="text-body-sm-regular text-secondary">
          Organizado en Transversales (00 a 08), Foundations, Editor y Producto, con componentes, bloques y tokens
          propios de Plane. Cambia entre <strong>Light</strong> y <strong>Dark</strong> desde la barra de herramientas.
        </p>
      </header>
      <section className="rounded-lg border border-subtle bg-surface-1 p-5">
        <h2 className="text-body-sm-semibold text-primary">Familias incluidas</h2>
        <dl className="mt-4 divide-y divide-subtle">
          {FAMILIES.map((entry) => (
            <div key={entry.family} className="grid gap-2 py-3 sm:grid-cols-[minmax(0,17rem)_1fr] sm:gap-4">
              <dt className="text-body-xs-semibold text-primary">{entry.family}</dt>
              <dd className="space-y-2">
                <p className="text-body-xs-regular text-secondary">{entry.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {entry.stories.map(([label, id]) => (
                    <StoryAnchor key={id} label={label} id={id} />
                  ))}
                </div>
              </dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="rounded-lg border border-subtle bg-surface-1 p-5 text-body-xs-regular text-secondary">
        <h2 className="text-body-sm-semibold text-primary">Alcance del catálogo</h2>
        <p className="mt-2">
          Se documentan primitivos de Propel y Base UI, bloques de <code className="font-mono">@plane/blocks</code>,
          componentes reales de la aplicación, editores de <code className="font-mono">@plane/editor</code> y las
          visualizaciones de producto. Las historias usan datos sintéticos locales y no consultan servicios externos.
        </p>
      </section>
    </main>
  ),
};
