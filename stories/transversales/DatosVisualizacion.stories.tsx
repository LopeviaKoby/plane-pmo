import type { Meta, StoryObj } from "@storybook/react-vite";
import { AreaChart } from "@plane/blocks/charts/area-chart";
import { BarChart } from "@plane/blocks/charts/bar-chart";
import { LineChart } from "@plane/blocks/charts/line-chart";
import { PieChart } from "@plane/blocks/charts/pie-chart";
import { RadarChart } from "@plane/blocks/charts/radar-chart";
import { TreeMapChart } from "@plane/blocks/charts/tree-map";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/08 Datos y visualización",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Gráficos de `@plane/blocks/charts` construidos sobre Recharts con tokens de Propel. Usa datos sintéticos locales para mostrar variantes y estados.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const WEEK_DATA = [
  { name: "Lun", created: 14, resolved: 9 },
  { name: "Mar", created: 20, resolved: 13 },
  { name: "Mié", created: 17, resolved: 15 },
  { name: "Jue", created: 25, resolved: 18 },
  { name: "Vie", created: 22, resolved: 21 },
  { name: "Sáb", created: 9, resolved: 8 },
];

const PRIORITY_DATA = [
  { name: "Urgente", count: 6 },
  { name: "Alta", count: 14 },
  { name: "Media", count: 22 },
  { name: "Baja", count: 11 },
  { name: "Sin prioridad", count: 8 },
];

const STATE_DISTRIBUTION = [
  { key: "backlog", name: "Backlog", value: 12 },
  { key: "unstarted", name: "Por hacer", value: 18 },
  { key: "started", name: "En curso", value: 23 },
  { key: "completed", name: "Hecho", value: 31 },
  { key: "cancelled", name: "Cancelado", value: 7 },
];

const RADAR_DATA = [
  { name: "Calidad", count: 82 },
  { name: "Velocidad", count: 68 },
  { name: "Cobertura", count: 74 },
  { name: "Revisión", count: 58 },
  { name: "Documentación", count: 46 },
  { name: "Estabilidad", count: 79 },
];

const TREEMAP_DATA = [
  {
    name: "Plataforma",
    value: 38,
    label: "38",
    fillColor: "var(--bg-accent-subtle)",
    textClassName: "text-accent-primary",
  },
  {
    name: "Móvil",
    value: 24,
    label: "24",
    fillColor: "var(--bg-success-subtle)",
    textClassName: "text-success-primary",
  },
  { name: "API", value: 18, label: "18", fillColor: "var(--bg-blue-subtle)", textClassName: "text-blue-primary" },
  {
    name: "Diseño",
    value: 12,
    label: "12",
    fillColor: "var(--bg-warning-subtle)",
    textClassName: "text-warning-primary",
  },
  { name: "Datos", value: 8, label: "8", fillColor: "var(--bg-danger-subtle)", textClassName: "text-danger-primary" },
];

const LEGEND = {
  align: "left" as const,
  verticalAlign: "bottom" as const,
  layout: "horizontal" as const,
  wrapperStyles: { paddingTop: 12 },
};

export const Graficos: Story = {
  name: "Gráficos de análisis",
  render: () => (
    <div className="max-w-6xl space-y-8">
      <Section title="AreaChart" description="Dos series apiladas con relleno, trazo y leyenda.">
        <Surface>
          <AreaChart
            className="h-80 w-full"
            data={WEEK_DATA}
            xAxis={{ key: "name", label: "Día" }}
            yAxis={{ key: "created", label: "Elementos", allowDecimals: false }}
            legend={LEGEND}
            areas={[
              {
                key: "created",
                label: "Creados",
                fill: "color-mix(in srgb, var(--bg-accent-primary) 25%, transparent)",
                fillOpacity: 1,
                stackId: "area-one",
                showDot: false,
                smoothCurves: true,
                strokeColor: "var(--bg-accent-primary)",
                strokeOpacity: 1,
              },
              {
                key: "resolved",
                label: "Resueltos",
                fill: "color-mix(in srgb, var(--bg-success-primary) 25%, transparent)",
                fillOpacity: 1,
                stackId: "area-two",
                showDot: false,
                smoothCurves: true,
                strokeColor: "var(--bg-success-primary)",
                strokeOpacity: 1,
              },
            ]}
          />
        </Surface>
      </Section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="BarChart" description="Barras por prioridad con etiquetas de eje.">
          <Surface>
            <BarChart
              className="h-72 w-full"
              data={PRIORITY_DATA}
              xAxis={{ key: "name", label: "Prioridad" }}
              yAxis={{ key: "count", label: "Elementos", allowDecimals: false }}
              bars={[
                {
                  key: "count",
                  label: "Elementos",
                  fill: "var(--bg-accent-primary)",
                  textClassName: "text-primary",
                  stackId: "bar-one",
                  showTopBorderRadius: () => true,
                  showBottomBorderRadius: () => true,
                },
              ]}
            />
          </Surface>
        </Section>
        <Section title="LineChart" description="Evolución de creados y resueltos con curva suave.">
          <Surface>
            <LineChart
              className="h-72 w-full"
              data={WEEK_DATA}
              xAxis={{ key: "name", label: "Día" }}
              yAxis={{ key: "created", label: "Elementos", allowDecimals: false }}
              legend={LEGEND}
              lines={[
                {
                  key: "created",
                  label: "Creados",
                  fill: "var(--bg-accent-primary)",
                  stroke: "var(--bg-accent-primary)",
                  dashedLine: false,
                  showDot: true,
                  smoothCurves: true,
                },
                {
                  key: "resolved",
                  label: "Resueltos",
                  fill: "var(--bg-success-primary)",
                  stroke: "var(--bg-success-primary)",
                  dashedLine: true,
                  showDot: true,
                  smoothCurves: true,
                },
              ]}
            />
          </Surface>
        </Section>
        <Section title="PieChart" description="Dona por estado con etiqueta central y leyenda.">
          <Surface>
            <PieChart
              className="h-72 w-full"
              data={STATE_DISTRIBUTION}
              dataKey="value"
              cells={[
                { key: "backlog", fill: "var(--bg-layer-2)" },
                { key: "unstarted", fill: "var(--bg-warning-primary)" },
                { key: "started", fill: "var(--bg-accent-primary)" },
                { key: "completed", fill: "var(--bg-success-primary)" },
                { key: "cancelled", fill: "var(--bg-danger-primary)" },
              ]}
              innerRadius="55%"
              outerRadius="82%"
              paddingAngle={3}
              cornerRadius={4}
              showLabel={false}
              tooltipLabel="Elementos"
              centerLabel={{
                text: "91",
                fill: "var(--txt-primary)",
                style: { fontSize: 22, fontWeight: 600 },
              }}
              legend={LEGEND}
            />
          </Surface>
        </Section>
        <Section title="RadarChart" description="Dimensiones de salud del equipo.">
          <Surface>
            <RadarChart
              className="h-72 w-full"
              data={RADAR_DATA}
              dataKey="count"
              angleAxis={{ key: "name" }}
              radars={[
                {
                  key: "count",
                  name: "Salud",
                  fill: "var(--bg-accent-primary)",
                  stroke: "var(--bg-accent-primary)",
                  fillOpacity: 0.35,
                  dot: { r: 3, fillOpacity: 1 },
                },
              ]}
              showTooltip
            />
          </Surface>
        </Section>
      </div>

      <Section title="TreeMapChart" description="Distribución por área con colores de estado de Propel.">
        <Surface>
          <TreeMapChart className="h-80 w-full" data={TREEMAP_DATA} showTooltip />
        </Surface>
      </Section>
    </div>
  ),
};
