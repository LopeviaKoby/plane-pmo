import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { AddOutline, CalendarOutline, SearchOutline, StarOutline, UserOutline } from "@makeplane/propel/icons";
import { Badge } from "@makeplane/propel/components/badge";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxSearch,
  ComboboxTrigger,
} from "@makeplane/propel/components/combobox";
import { ComboboxField } from "@makeplane/propel/components/combobox-field";
import {
  DEFAULT_SWATCH_COLORS,
  ColorPicker,
  ColorSwatchPicker,
  DragHandle,
  DropIndicator,
  FavoriteStar,
  Sortable,
} from "@plane/blocks/common";
import {
  CycleSelect,
  DateRangeSelect,
  DateSelect,
  EstimateSelect,
  IntakeStateSelect,
  LabelSelect,
  MemberSelect,
  ModuleSelect,
  PrioritySelect,
  ProjectSelect,
  StateSelect,
} from "@plane/blocks/property-select";
import type {
  CycleOption,
  EstimateOption,
  IntakeStateOption,
  LabelOption,
  MemberOption,
  ModuleOption,
  ProjectOption,
  StateOption,
} from "@plane/blocks/property-select";
import { Select } from "@plane/blocks/select";
import { DotSeparator } from "@plane/blocks/utils";
import { InfiniteVirtualList, VirtualList, VirtualListSkeleton } from "@plane/blocks/virtual-list";
import {
  PropertiesOverflowRow,
  WorkItemPropertiesList,
  WorkItemPropertyCountChip,
} from "@plane/blocks/work-item-properties";
import type { WorkItemPropertyEntry } from "@plane/blocks/work-item-properties";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/06 Datos y selección",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Selectores genéricos y de propiedades, Combobox y Select de Propel, Base UI Combobox, edición de color, ordenación y listas virtualizadas. Todos los bloques provienen de `@plane/blocks` y usan datos sintéticos locales.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type DirectoryOption = { id: string; name: string; email: string; color: string };

const DIRECTORY: DirectoryOption[] = [
  { id: "ana", name: "Ana Torres", email: "ana@plane.so", color: "#e57a00" },
  { id: "bruno", name: "Bruno Díaz", email: "bruno@plane.so", color: "#02b5ed" },
  { id: "carla", name: "Carla Ruiz", email: "carla@plane.so", color: "#5e6ad2" },
  { id: "diego", name: "Diego Paz", email: "diego@plane.so", color: "#02b55c" },
  { id: "elena", name: "Elena Gómez", email: "elena@plane.so", color: "#f38e82" },
];

const CYCLE_OPTIONS: CycleOption[] = [
  { id: "cycle-1", name: "Sprint 12 · Plataforma", status: "current", identifier: "WEB" },
  { id: "cycle-2", name: "Sprint 13 · móvil", status: "upcoming", identifier: "APP" },
];

const ESTIMATE_OPTIONS: EstimateOption[] = [
  { id: "est-1", displayValue: "1 punto" },
  { id: "est-2", displayValue: "2 puntos" },
  { id: "est-3", displayValue: "3 puntos" },
  { id: "est-5", displayValue: "5 puntos" },
  { id: "est-8", displayValue: "8 puntos" },
];

const STATE_OPTIONS: StateOption[] = [
  { id: "backlog", name: "Backlog", color: "#95999f", group: "backlog", order: 0 },
  { id: "todo", name: "Por hacer", color: "#e57a00", group: "unstarted", order: 1 },
  { id: "in-progress", name: "En curso", color: "#f2be02", group: "started", order: 2 },
  { id: "done", name: "Hecho", color: "#02b55c", group: "completed", order: 3 },
  { id: "cancelled", name: "Cancelado", color: "#6d7b8a", group: "cancelled", order: 4 },
];

const INTAKE_OPTIONS: IntakeStateOption[] = [
  { id: "intake-triage", name: "Triaje", color: "#5e6ad2", group: "triage" },
];

const LABEL_OPTIONS: LabelOption[] = [
  { id: "label-bug", name: "Error", color: "#f38e82", identifier: "ERR" },
  { id: "label-feature", name: "Mejora", color: "#02b55c", identifier: "MEJ" },
  { id: "label-design", name: "Diseño", color: "#5e6ad2", identifier: "DIS" },
];

const MEMBER_OPTIONS: MemberOption[] = DIRECTORY.map((person) => ({
  id: person.id,
  display_name: person.name,
  name: person.name,
}));

const MODULE_OPTIONS: ModuleOption[] = [
  { id: "module-core", name: "Núcleo de la plataforma", identifier: "WEB" },
  { id: "module-billing", name: "Facturación", identifier: "WEB" },
  { id: "module-mobile", name: "Aplicación móvil", identifier: "APP" },
];

const PROJECT_OPTIONS: ProjectOption[] = [
  { id: "proj-web", name: "Plataforma web", identifier: "WEB" },
  { id: "proj-mobile", name: "Aplicación móvil", identifier: "APP" },
  { id: "proj-api", name: "API pública", identifier: "API" },
];

function Initials({ name, color }: { name: string; color: string }) {
  return (
    <span
      className="grid size-5 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white"
      style={{ backgroundColor: color }}
    >
      {name
        .split(" ")
        .map((part) => part[0])
        .join("")
        .slice(0, 2)}
    </span>
  );
}

function SingleSelectDemo() {
  const [value, setValue] = useState<DirectoryOption | null>(DIRECTORY[1]);
  return (
    <Select<DirectoryOption>
      getValues={() => DIRECTORY}
      value={value}
      onChange={(id) => setValue(DIRECTORY.find((item) => item.id === id) ?? null)}
      getOptionValue={(option) => option.id}
      getOptionLabel={(option) => option.name}
      getOptionSearchText={(option) => `${option.name} ${option.email}`}
      getOptionDescription={(option) => option.email}
      getOptionIcon={(option) => <Initials name={option.name} color={option.color} />}
      placeholder="Asignar responsable"
      searchPlaceholder="Buscar por nombre o correo…"
    >
      <Select.Trigger<DirectoryOption> variant="select-lg" className="w-64">
        <Select.Value<DirectoryOption> placeholder="Asignar responsable" />
      </Select.Trigger>
    </Select>
  );
}

function MultiSelectDemo() {
  const [valueIds, setValueIds] = useState<string[]>(["ana", "carla"]);
  return (
    <Select<DirectoryOption>
      multiple
      valueIds={valueIds}
      onChange={setValueIds}
      getValues={() => DIRECTORY}
      getOptionValue={(option) => option.id}
      getOptionLabel={(option) => option.name}
      getOptionIcon={(option) => <Initials name={option.name} color={option.color} />}
      getOptionDescription={(option) => option.email}
      placeholder="Selecciona miembros"
      searchPlaceholder="Buscar miembros…"
    >
      <Select.Trigger<DirectoryOption> variant="select-lg" className="w-64">
        <Select.Value<DirectoryOption> placeholder="Selecciona miembros" />
      </Select.Trigger>
    </Select>
  );
}

function SearchInputSelectDemo() {
  const [valueIds, setValueIds] = useState<string[]>(["diego"]);
  return (
    <Select<DirectoryOption>
      multiple
      valueIds={valueIds}
      onChange={setValueIds}
      getValues={() => DIRECTORY}
      getOptionValue={(option) => option.id}
      getOptionLabel={(option) => option.name}
      getOptionIcon={(option) => <Initials name={option.name} color={option.color} />}
      renderChip={(option) => (
        <span className="flex items-center gap-1.5 text-body-xs-medium">
          <Initials name={option.name} color={option.color} />
          {option.name}
        </span>
      )}
      placeholder="Añade miembros"
    >
      <Select.Trigger<DirectoryOption> variant="search-input" className="w-80" />
    </Select>
  );
}

type TimezoneOption = { id: string; name: string; query: string };
const TIMEZONE_OPTIONS: TimezoneOption[] = [
  { id: "utc", name: "UTC", query: "utc coordinated universal" },
  { id: "santiago", name: "America/Santiago", query: "santiago chile" },
  { id: "madrid", name: "Europe/Madrid", query: "madrid españa" },
  { id: "bogota", name: "America/Bogota", query: "bogota colombia" },
  { id: "mexico", name: "America/Mexico_City", query: "mexico ciudad" },
];

function PropelComboboxDemo() {
  const [value, setValue] = useState<string | null>("bruno");
  return (
    <Combobox<DirectoryOption, false>
      items={DIRECTORY}
      value={DIRECTORY.find((person) => person.id === value) ?? null}
      onValueChange={(person) => setValue(person?.id ?? null)}
      itemToStringLabel={(person) => person.name}
      itemToStringValue={(person) => person.id}
      isItemEqualToValue={(a, b) => a.id === b.id}
    >
      <ComboboxTrigger variant="secondary" size="lg" placeholder="Asignar responsable" />
      <ComboboxContent aria-label="Personas" search={<ComboboxSearch placeholder="Buscar persona…" aria-label="Buscar persona" />}>
        <ComboboxList aria-label="Personas">
          {DIRECTORY.map((person) => (
            <ComboboxItem
              key={person.id}
              value={person}
              label={person.name}
              icon={<span className="size-4 rounded-full" style={{ backgroundColor: person.color }} />}
              trailing={person.email}
            />
          ))}
          <ComboboxEmpty>Sin coincidencias</ComboboxEmpty>
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}

function PropelComboboxFieldDemo() {
  const [value, setValue] = useState<string | null>("santiago");
  return (
    <ComboboxField<string, TimezoneOption>
      aria-label="Zona horaria"
      size="lg"
      items={TIMEZONE_OPTIONS}
      value={value}
      onValueChange={(next) => setValue(next)}
      getItemValue={(option) => option.id}
      getItemLabel={(option) => option.name}
      filter={(option, query) => option.query.includes(query.toLowerCase())}
      empty="Sin zonas horarias"
      searchLabel="Buscar zona horaria"
      placeholder="Zona horaria"
      hint="Se usa para mostrar fechas y recordatorios."
    />
  );
}

function BaseComboboxDemo() {
  const [value, setValue] = useState<DirectoryOption | null>(DIRECTORY[0]);
  const [query, setQuery] = useState("");
  const filtered = DIRECTORY.filter((person) =>
    `${person.name} ${person.email}`.toLowerCase().includes(query.toLowerCase())
  );
  return (
    <BaseCombobox.Root
      items={DIRECTORY}
      value={value}
      onValueChange={(next) => setValue(next ?? null)}
      itemToStringLabel={(person) => person.name}
      itemToStringValue={(person) => person.id}
      isItemEqualToValue={(a, b) => a.id === b.id}
    >
      <div className="flex w-72 items-center gap-2 rounded-md border border-subtle bg-layer-1 px-2.5 py-1.5 focus-within:border-accent-strong">
        <SearchOutline className="size-4 shrink-0 text-tertiary" />
        <BaseCombobox.Input
          aria-label="Buscar persona en Base UI"
          placeholder="Buscar persona…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-5 min-w-0 flex-1 bg-transparent text-body-xs-regular text-primary outline-none placeholder:text-placeholder"
        />
      </div>
      <BaseCombobox.Portal>
        <BaseCombobox.Positioner sideOffset={6} className="z-50">
          <BaseCombobox.Popup className="min-w-64 rounded-lg border border-subtle bg-surface-1 p-1 shadow-overlay outline-none">
            <BaseCombobox.Empty className="px-2.5 py-2 text-caption-sm-regular text-tertiary">
              Sin coincidencias
            </BaseCombobox.Empty>
            <BaseCombobox.List aria-label="Personas">
              {filtered.map((person) => (
                <BaseCombobox.Item
                  key={person.id}
                  value={person}
                  className="flex cursor-pointer items-center gap-2 rounded-md px-2.5 py-1.5 text-body-xs-medium text-primary outline-none data-highlighted:bg-layer-1-hover"
                >
                  <span className="size-4 rounded-full" style={{ backgroundColor: person.color }} />
                  <span className="min-w-0 flex-1 truncate">{person.name}</span>
                  <span className="text-caption-sm-regular text-tertiary">{person.email}</span>
                </BaseCombobox.Item>
              ))}
            </BaseCombobox.List>
          </BaseCombobox.Popup>
        </BaseCombobox.Positioner>
      </BaseCombobox.Portal>
      <span className="text-caption-sm-regular text-tertiary">Seleccionado: {value?.name ?? "ninguno"}</span>
    </BaseCombobox.Root>
  );
}

export const SelectorBuscable: Story = {
  name: "Selector buscable",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Section
        title="Select (blocks) · selección única"
        description="Búsqueda local, descripción secundaria e icono por opción."
      >
        <Surface>
          <SingleSelectDemo />
        </Surface>
      </Section>
      <Section
        title="Select (blocks) · selección múltiple"
        description="Resolución por identificadores (`valueIds`) y resumen en el disparador."
      >
        <Surface>
          <MultiSelectDemo />
        </Surface>
      </Section>
      <Section
        title="Select (blocks) · chips de búsqueda"
        description="Variante `search-input` con chips seleccionados en el propio campo."
      >
        <Surface>
          <SearchInputSelectDemo />
        </Surface>
      </Section>
      <Section
        title="Combobox (Propel) y ComboboxField (Propel)"
        description="Primitivas de Propel sobre Base UI: selección con búsqueda, vacío y zona horaria tipada."
      >
        <Surface className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <p className="text-caption-sm-medium text-tertiary">Combobox</p>
            <PropelComboboxDemo />
          </div>
          <div className="space-y-3">
            <p className="text-caption-sm-medium text-tertiary">ComboboxField</p>
            <PropelComboboxFieldDemo />
          </div>
        </Surface>
      </Section>
      <Section
        title="Base UI Combobox · composición directa"
        description="Root, Input, Portal, Positioner, Popup, List y Item de Base UI con estilos de tokens."
      >
        <Surface>
          <BaseComboboxDemo />
        </Surface>
      </Section>
    </div>
  ),
};

function staticPage<T>(results: T[]) {
  return () => Promise.resolve({ results, next_page_results: false });
}

function PropertySelectDemo() {
  const [priority, setPriority] = useState<"urgent" | "high" | "medium" | "low" | "none" | null>("high");
  const [state, setState] = useState<StateOption | null>(STATE_OPTIONS[2]);
  const [cycle, setCycle] = useState<CycleOption | null>(CYCLE_OPTIONS[0]);
  const [estimate, setEstimate] = useState<EstimateOption | null>(ESTIMATE_OPTIONS[2]);
  const [intake, setIntake] = useState<IntakeStateOption | null>(INTAKE_OPTIONS[0]);
  const [labels, setLabels] = useState<LabelOption[]>([LABEL_OPTIONS[0], LABEL_OPTIONS[2]]);
  const [members, setMembers] = useState<MemberOption[]>([MEMBER_OPTIONS[0], MEMBER_OPTIONS[2]]);
  const [module, setModule] = useState<ModuleOption | null>(MODULE_OPTIONS[0]);
  const [project, setProject] = useState<ProjectOption | null>(PROJECT_OPTIONS[0]);

  const page = staticPage;

  return (
    <div className="grid max-w-5xl gap-4 md:grid-cols-2">
      <Surface className="space-y-2">
        <p className="text-caption-sm-medium text-tertiary">PrioritySelect</p>
        <PrioritySelect value={priority} onChange={setPriority} variant="pill-md" placeholder="Prioridad" />
      </Surface>
      <Surface className="space-y-2">
        <p className="text-caption-sm-medium text-tertiary">StateSelect</p>
        <StateSelect
          getValues={page(STATE_OPTIONS)}
          value={state}
          onChange={(id) => setState(STATE_OPTIONS.find((item) => item.id === id) ?? null)}
          variant="pill-md"
          placeholder="Estado"
        />
      </Surface>
      <Surface className="space-y-2">
        <p className="text-caption-sm-medium text-tertiary">CycleSelect</p>
        <CycleSelect
          getValues={page(CYCLE_OPTIONS)}
          value={cycle}
          onChange={(id) => setCycle(CYCLE_OPTIONS.find((item) => item.id === id) ?? null)}
          variant="select-lg"
          placeholder="Ciclo"
          showIdentifier
          className="w-64"
        />
      </Surface>
      <Surface className="space-y-2">
        <p className="text-caption-sm-medium text-tertiary">EstimateSelect</p>
        <EstimateSelect
          getValues={page(ESTIMATE_OPTIONS)}
          value={estimate}
          onChange={(id) => setEstimate(ESTIMATE_OPTIONS.find((item) => item.id === id) ?? null)}
          variant="select-lg"
          placeholder="Estimación"
          className="w-64"
        />
      </Surface>
      <Surface className="space-y-2">
        <p className="text-caption-sm-medium text-tertiary">IntakeStateSelect</p>
        <IntakeStateSelect
          getValues={page(INTAKE_OPTIONS)}
          value={intake}
          onChange={(id) => setIntake(INTAKE_OPTIONS.find((item) => item.id === id) ?? null)}
          variant="pill-md"
          placeholder="Entrada"
        />
      </Surface>
      <Surface className="space-y-2">
        <p className="text-caption-sm-medium text-tertiary">ModuleSelect</p>
        <ModuleSelect
          getValues={page(MODULE_OPTIONS)}
          value={module}
          onChange={(id) => setModule(MODULE_OPTIONS.find((item) => item.id === id) ?? null)}
          variant="pill-md"
          placeholder="Módulo"
        />
      </Surface>
      <Surface className="space-y-2">
        <p className="text-caption-sm-medium text-tertiary">ProjectSelect</p>
        <ProjectSelect
          getValues={page(PROJECT_OPTIONS)}
          value={project}
          onChange={(id) => setProject(PROJECT_OPTIONS.find((item) => item.id === id) ?? null)}
          variant="select-lg"
          placeholder="Proyecto"
          className="w-64"
        />
      </Surface>
      <Surface className="space-y-2">
        <p className="text-caption-sm-medium text-tertiary">LabelSelect (múltiple)</p>
        <LabelSelect
          getValues={page(LABEL_OPTIONS)}
          value={labels}
          onChange={(ids) => setLabels(LABEL_OPTIONS.filter((item) => ids.includes(item.id)))}
          variant="select-lg"
          placeholder="Etiquetas"
        />
      </Surface>
      <Surface className="space-y-2">
        <p className="text-caption-sm-medium text-tertiary">MemberSelect (múltiple)</p>
        <MemberSelect
          multiple
          getValues={page(MEMBER_OPTIONS)}
          value={members}
          onChange={(ids) => setMembers(MEMBER_OPTIONS.filter((item) => ids.includes(item.id)))}
          variant="avatar-group-md"
          placeholder="Miembros"
        />
      </Surface>
    </div>
  );
}

function DateSelectDemo() {
  const [date, setDate] = useState<Date | null>(new Date(2026, 11, 18));
  const [range, setRange] = useState<{ from: Date | null; to: Date | null }>({
    from: new Date(2026, 11, 1),
    to: new Date(2026, 11, 15),
  });
  return (
    <div className="flex flex-wrap items-start gap-6">
      <div className="space-y-2">
        <p className="text-caption-sm-medium text-tertiary">DateSelect</p>
        <DateSelect
          value={date}
          onChange={setDate}
          variant="select-lg"
          placeholder="Fecha límite"
          clearable
          formatToken="dd/MM/yyyy"
          className="w-56"
        />
      </div>
      <div className="space-y-2">
        <p className="text-caption-sm-medium text-tertiary">DateRangeSelect</p>
        <DateRangeSelect
          value={range}
          onChange={setRange}
          variant="select-lg"
          placeholder="Rango de fechas"
          mergeDates
          clearable
          formatToken="dd/MM/yyyy"
          className="w-64"
        />
      </div>
    </div>
  );
}

const WORK_ITEM_ENTRIES: WorkItemPropertyEntry[] = [
  {
    key: "state",
    hidePriority: 0,
    chip: <Badge label="En curso" variant="brand" size="sm" />,
    menuRow: { icon: <UserOutline className="size-4" />, label: "Estado", preview: "En curso" },
  },
  {
    key: "priority",
    hidePriority: 1,
    chip: <Badge label="Alta" variant="warning" size="sm" startIcon={<StarOutline />} />,
    menuRow: { icon: <StarOutline className="size-4" />, label: "Prioridad", preview: "Alta" },
  },
  {
    key: "assignee",
    hidePriority: 2,
    chip: <Badge label="Ana Torres" variant="info" size="sm" />,
    menuRow: { icon: <UserOutline className="size-4" />, label: "Responsable", preview: "Ana Torres" },
  },
  {
    key: "due",
    hidePriority: 3,
    chip: <Badge label="18 dic" variant="neutral" size="sm" startIcon={<CalendarOutline />} />,
    menuRow: { icon: <CalendarOutline className="size-4" />, label: "Fecha límite", preview: "18 dic" },
  },
  {
    key: "module",
    hidePriority: 4,
    chip: <Badge label="Facturación" variant="indigo" size="sm" />,
    menuRow: { icon: <SearchOutline className="size-4" />, label: "Módulo", preview: "Facturación" },
  },
];

function WorkItemPropertiesDemo() {
  return (
    <div className="space-y-4">
      <WorkItemPropertiesList
        className="flex flex-wrap items-center gap-2"
        entries={WORK_ITEM_ENTRIES.map(({ key, chip }) => ({ key, chip }))}
      />
      <div className="flex flex-wrap items-center gap-3">
        <WorkItemPropertyCountChip icon={AddOutline} count={3} label="Subelementos" />
        <WorkItemPropertyCountChip icon={SearchOutline} count={2} label="Vínculos" tooltipDisabled />
        <span className="text-caption-sm-regular text-tertiary">Contadores de propiedades del elemento.</span>
      </div>
      <div className="max-w-md rounded-lg border border-subtle bg-layer-1 p-3">
        <p className="mb-2 text-caption-sm-medium text-tertiary">PropertiesOverflowRow · ancho disponible 280 px</p>
        <PropertiesOverflowRow
          entries={WORK_ITEM_ENTRIES}
          availableWidth={280}
          menuLabel="Propiedades"
          getTriggerAriaLabel={(hidden) => `${hidden} propiedades más`}
          className="flex flex-wrap items-center gap-2"
        />
      </div>
    </div>
  );
}

export const PropiedadesDeTrabajo: Story = {
  name: "Propiedades de trabajo",
  render: () => (
    <div className="space-y-8">
      <Section
        title="Selectores de propiedad"
        description="Cada control es el bloque real de `@plane/blocks/property-select` con estado local."
      >
        <PropertySelectDemo />
      </Section>
      <Section title="Fechas" description="Calendario de un día y rango con limpieza opcional.">
        <Surface>
          <DateSelectDemo />
        </Surface>
      </Section>
      <Section
        title="WorkItemProperties (blocks)"
        description="Chips de propiedades en orden, contadores y fila con desbordamiento +N."
      >
        <Surface>
          <WorkItemPropertiesDemo />
        </Surface>
      </Section>
    </div>
  ),
};

type SortableTask = { id: string; title: string };

function ColorOrderDemo() {
  const [color, setColor] = useState("#5e6ad2");
  const [favorite, setFavorite] = useState(true);
  const [tasks, setTasks] = useState<SortableTask[]>([
    { id: "t-1", title: "Definir alcance del ciclo" },
    { id: "t-2", title: "Revisar diseño de la bandeja" },
    { id: "t-3", title: "Preparar notas de versión" },
  ]);

  return (
    <div className="max-w-5xl space-y-8">
      <Section title="Color" description="Selector de color nativo y paleta con campo hexadecimal.">
        <Surface>
          <div className="flex flex-wrap items-start gap-10">
            <div className="space-y-3">
              <p className="text-caption-sm-medium text-tertiary">ColorPicker</p>
              <div className="flex items-center gap-3">
                <ColorPicker value={color} onChange={setColor} />
                <code className="font-mono text-body-xs-medium text-secondary">{color}</code>
              </div>
              <p className="text-caption-sm-medium text-tertiary">ColorSwatchPicker</p>
              <ColorSwatchPicker value={color} onChange={setColor} colors={DEFAULT_SWATCH_COLORS} />
            </div>
            <div className="space-y-4">
              <p className="text-caption-sm-medium text-tertiary">FavoriteStar</p>
              <div className="flex items-center gap-4">
                <FavoriteStar selected={favorite} onClick={() => setFavorite((value) => !value)} />
                <FavoriteStar selected={false} onClick={() => setFavorite(true)} />
              </div>
              <p className="text-caption-sm-medium text-tertiary">DotSeparator</p>
              <div className="flex items-center gap-2 text-body-xs-regular text-secondary">
                <span>Prioridad alta</span>
                <DotSeparator />
                <span>Vence el 18 dic</span>
              </div>
            </div>
          </div>
        </Surface>
      </Section>
      <Section title="Arrastrar y soltar" description="DragHandle, DropIndicator y lista Sortable con estado local.">
        <div className="grid gap-6 md:grid-cols-2">
          <Surface className="space-y-4">
            <div className="flex items-center gap-3">
              <DragHandle />
              <span className="text-caption-sm-regular text-secondary">Asa de arrastre</span>
            </div>
            <div className="space-y-2">
              <DropIndicator isVisible />
              <p className="text-caption-sm-regular text-tertiary">Indicador de destino visible</p>
            </div>
          </Surface>
          <Surface className="space-y-2">
            <p className="text-caption-sm-medium text-tertiary">Sortable</p>
            <Sortable
              data={tasks}
              keyExtractor={(item) => item.id}
              onChange={(next) => setTasks(next)}
              containerClassName="space-y-2"
              render={(item, index) => (
                <div className="flex items-center gap-3 rounded-md border border-subtle bg-surface-1 p-3">
                  <DragHandle />
                  <span className="text-body-xs-medium text-primary">
                    {index + 1}. {item.title}
                  </span>
                </div>
              )}
            />
          </Surface>
        </div>
      </Section>
    </div>
  );
}

export const ColorYOrden: Story = {
  name: "Color, favoritos y orden",
  render: () => <ColorOrderDemo />,
};

const VIRTUAL_ROWS = Array.from({ length: 240 }, (_, index) => ({
  id: `row-${index + 1}`,
  title: `Elemento de trabajo ${String(index + 1).padStart(3, "0")}`,
  detail: `Proyecto ${index % 5 === 0 ? "Plataforma web" : index % 5 === 1 ? "Aplicación móvil" : "API pública"}`,
}));

function InfiniteDemo() {
  const [count, setCount] = useState(30);
  const [loading, setLoading] = useState(false);
  const rows = Array.from({ length: count }, (_, index) => `Registro ${String(index + 1).padStart(3, "0")}`);

  const handleLoadMore = () => {
    setLoading(true);
    return new Promise<void>((resolve) => {
      window.setTimeout(() => {
        setCount((value) => Math.min(value + 20, 100));
        setLoading(false);
        resolve();
      }, 500);
    });
  };

  return (
    <InfiniteVirtualList
      count={count}
      estimateSize={44}
      hasMore={count < 100}
      onLoadMore={handleLoadMore}
      className="h-64 w-full overflow-y-auto rounded-md border border-subtle bg-surface-1"
      getItemKey={(index) => `infinite-${index}`}
    >
      {(virtualItem) => (
        <div className="flex h-11 items-center border-b border-subtle px-4 text-body-xs-regular text-secondary">
          {rows[virtualItem.index]}
          {loading ? <span className="ml-auto text-caption-sm-regular text-tertiary">Cargando…</span> : null}
        </div>
      )}
    </InfiniteVirtualList>
  );
}

export const ListasVirtualizadas: Story = {
  name: "Listas virtualizadas",
  render: () => (
    <div className="max-w-5xl space-y-8">
      <Section title="VirtualList" description="240 filas con ventana virtual; solo se montan las visibles.">
        <VirtualList
          count={VIRTUAL_ROWS.length}
          estimateSize={46}
          getItemKey={(index) => VIRTUAL_ROWS[index].id}
          className="h-64 w-full max-w-xl overflow-y-auto rounded-md border border-subtle bg-surface-1"
        >
          {(virtualItem) => {
            const row = VIRTUAL_ROWS[virtualItem.index];
            return (
              <div className="flex h-[46px] items-center gap-3 border-b border-subtle px-4">
                <span className="font-mono text-caption-sm-regular text-tertiary">{virtualItem.index + 1}</span>
                <span className="text-body-xs-medium text-primary">{row.title}</span>
                <span className="ml-auto text-caption-sm-regular text-tertiary">{row.detail}</span>
              </div>
            );
          }}
        </VirtualList>
      </Section>
      <Section
        title="InfiniteVirtualList"
        description="Carga por lotes al acercarse al final; muestra el esqueleto por defecto mientras carga."
      >
        <div className="max-w-xl">
          <InfiniteDemo />
        </div>
      </Section>
      <Section title="VirtualListSkeleton" description="Esqueleto de filas para listas en carga inicial.">
        <Surface className="max-w-xl">
          <VirtualListSkeleton rows={4} rowHeight={44} />
        </Surface>
      </Section>
    </div>
  ),
};
