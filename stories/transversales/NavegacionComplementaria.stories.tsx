import { useMemo, useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AddOutline,
  CalendarOutline,
  HomeOutline,
  InboxOutline,
  LinkOutline,
  MoreHorizontalOutline,
  ProjectsOutline,
  SearchOutline,
  StarOutline,
} from "@makeplane/propel/icons";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { Button } from "@makeplane/propel/components/button";
import { Icon } from "@makeplane/propel/components/icon";
import { IconButton } from "@makeplane/propel/components/icon-button";
import { Badge } from "@makeplane/propel/components/badge";
import { Separator } from "@makeplane/propel/components/separator";
import { Tab, Tabs, TabsList, TabsPanel } from "@makeplane/propel/components/tabs";
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarInput,
  ToolbarLink,
  ToolbarSeparator,
  ToolbarToggle,
} from "@makeplane/propel/components/toolbar";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemLink,
} from "@makeplane/propel/components/list";
import { Pagination } from "@makeplane/propel/components/pagination";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@makeplane/propel/components/table";
import { Card } from "@plane/blocks/card";
import { EHeaderVariant, Header } from "@plane/blocks/layout";
import { PlaneLogo } from "@plane/blocks/icons";
import { ContentWrapper as AppContentWrapper } from "@/components/core/content-wrapper";
import { SwitcherLabel } from "@/components/common/switcher-label";
import { SettingsHeading } from "@/components/settings/heading";
import { SettingsPageHeader } from "@/components/settings/page-header";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/03 Navegación y estructura",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Pestañas, página, listas, tablas y paginación. Propel aporta Tabs, Toolbar, List, Table, Pagination y Separator; la aplicación compone encabezados de ajustes; Base UI Tabs se muestra con su interfaz directa.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Pestanas: Story = {
  name: "Pestañas",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Section
        title="Tabs · subrayado (underline)"
        description="Pestaña con etiqueta e icono, indicador deslizante y pestaña deshabilitada."
      >
        <Surface>
          <Tabs variant="underline" defaultValue="resumen">
            <TabsList aria-label="Secciones del proyecto">
              <Tab value="resumen" label="Resumen" icon={<Icon icon={HomeOutline} />} />
              <Tab value="actividad" label="Actividad" icon={<Icon icon={InboxOutline} />} />
              <Tab value="equipo" label="Equipo" icon={<Icon icon={ProjectsOutline} />} />
              <Tab value="configuracion" label="Configuración avanzada" disabled />
            </TabsList>
            <TabsPanel value="resumen">Resumen ejecutivo del proyecto y sus indicadores principales.</TabsPanel>
            <TabsPanel value="actividad">Últimos eventos, comentarios y cambios de estado.</TabsPanel>
            <TabsPanel value="equipo">Miembros del proyecto y sus responsabilidades.</TabsPanel>
            <TabsPanel value="configuracion">Contenido no disponible mientras la pestaña está deshabilitada.</TabsPanel>
          </Tabs>
        </Surface>
      </Section>
      <Section
        title="Tabs · contenido (contained) y ancho completo"
        description="Variante contenida con stretch=full y paneles de contenido."
      >
        <Surface>
          <div className="max-w-md">
            <Tabs variant="contained" stretch="full" defaultValue="lista">
              <TabsList aria-label="Vistas de proyectos">
                <Tab value="lista" label="Lista" />
                <Tab value="tablero" label="Tablero" />
                <Tab value="calendario" label="Calendario" />
              </TabsList>
              <TabsPanel value="lista">Vista de lista con columnas ordenables.</TabsPanel>
              <TabsPanel value="tablero">Vista de tablero agrupada por estado.</TabsPanel>
              <TabsPanel value="calendario">Vista de calendario con hitos del proyecto.</TabsPanel>
            </Tabs>
          </div>
        </Surface>
      </Section>
      <Section
        title="Tabs · activación manual y layout de relleno"
        description="activateOnFocus=false mueve el foco con flechas sin activar hasta Enter o Espacio; layout=fill ocupa la altura."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Surface className="flex h-56 flex-col">
            <Tabs variant="underline" layout="fill" defaultValue="detalle">
              <TabsList aria-label="Detalle con relleno">
                <Tab value="detalle" label="Detalle" />
                <Tab value="historial" label="Historial" />
              </TabsList>
              <TabsPanel value="detalle">
                <div className="h-full rounded-md bg-layer-1 p-3 text-body-xs-regular text-secondary">
                  Panel flexible que ocupa el alto restante.
                </div>
              </TabsPanel>
              <TabsPanel value="historial">Registro cronológico de cambios.</TabsPanel>
            </Tabs>
          </Surface>
          <Surface>
            <Tabs variant="contained" defaultValue="uno">
              <TabsList aria-label="Activación manual" activateOnFocus={false}>
                <Tab value="uno" label="Uno" />
                <Tab value="dos" label="Dos" />
                <Tab value="tres" label="Tres" />
              </TabsList>
              <TabsPanel value="uno">Contenido de la pestaña uno.</TabsPanel>
              <TabsPanel value="dos">Contenido de la pestaña dos.</TabsPanel>
              <TabsPanel value="tres">Contenido de la pestaña tres.</TabsPanel>
            </Tabs>
          </Surface>
        </div>
      </Section>
      <Section
        title="Base UI Tabs · composición directa"
        description="Raíz, lista, pestañas y paneles de Base UI con estilos de tokens de Plane."
      >
        <Surface>
          <BaseTabs.Root defaultValue="general" className="space-y-3">
            <BaseTabs.List
              aria-label="Secciones de configuración"
              className="inline-flex gap-1 rounded-md border border-subtle bg-layer-1 p-1"
            >
              <BaseTabs.Tab
                value="general"
                className="rounded-sm px-3 py-1 text-body-xs-medium text-secondary outline-none aria-selected:bg-accent-primary aria-selected:text-on-color focus-visible:outline-2 focus-visible:outline-accent-strong"
              >
                General
              </BaseTabs.Tab>
              <BaseTabs.Tab
                value="miembros"
                className="rounded-sm px-3 py-1 text-body-xs-medium text-secondary outline-none aria-selected:bg-accent-primary aria-selected:text-on-color focus-visible:outline-2 focus-visible:outline-accent-strong"
              >
                Miembros
              </BaseTabs.Tab>
              <BaseTabs.Tab
                value="facturacion"
                disabled
                className="rounded-sm px-3 py-1 text-body-xs-medium text-disabled outline-none"
              >
                Facturación
              </BaseTabs.Tab>
            </BaseTabs.List>
            <BaseTabs.Panel value="general" className="rounded-md border border-subtle bg-surface-1 p-3 text-body-xs-regular text-secondary">
              Ajustes generales del espacio de trabajo.
            </BaseTabs.Panel>
            <BaseTabs.Panel value="miembros" className="rounded-md border border-subtle bg-surface-1 p-3 text-body-xs-regular text-secondary">
              Invitaciones, roles y accesos del espacio.
            </BaseTabs.Panel>
            <BaseTabs.Panel value="facturacion" className="rounded-md border border-subtle bg-surface-1 p-3 text-body-xs-regular text-secondary">
              Contenido no disponible mientras la pestaña está deshabilitada.
            </BaseTabs.Panel>
          </BaseTabs.Root>
        </Surface>
      </Section>
    </div>
  ),
};

function PageDemo() {
  const [bold, setBold] = useState(true);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(true);
  const items = [
    { id: "1", title: "Resumen del proyecto", status: "En curso" },
    { id: "2", title: "Riesgos y dependencias", status: "En revisión" },
    { id: "3", title: "Registro de decisiones", status: "Hecho" },
  ];
  const filtered = items.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="space-y-6">
      <SettingsPageHeader
        leftItem={<span className="text-body-sm-semibold text-primary">Configuración del proyecto</span>}
        rightItem={<Button stretch="auto" label="Guardar" variant="primary" size="sm" />}
      />
      <div className="flex flex-wrap items-center gap-4 rounded-lg border border-subtle bg-layer-1 p-3">
        <SwitcherLabel name="Plataforma web" LabelIcon={PlaneLogo} />
        <SwitcherLabel
          name="Aplicación móvil"
          LabelIcon={PlaneLogo}
          logo_props={{ in_use: "emoji", emoji: { value: "🚀" } }}
        />
        <span className="text-caption-sm-regular text-tertiary">Logo, emoji o icono de entidad en el selector de proyecto.</span>
      </div>
      <SettingsHeading
        title="Documento de trabajo"
        description="Herramientas de formato, búsqueda y ajustes de visibilidad."
        docHref="https://plane.so"
        control={<Button stretch="auto" label="Publicar" variant="primary" size="sm" onClick={() => undefined} />}
      />
      <Toolbar size="sm" elevation="raised" aria-label="Barra de herramientas del documento">
        <ToolbarGroup>
          <ToolbarToggle
            aria-label="Negrita"
            icon={<Icon icon={AddOutline} />}
            pressed={bold}
            onPressedChange={setBold}
          />
          <ToolbarToggle aria-label="Favorito" icon={<Icon icon={StarOutline} />} />
          <ToolbarButton aria-label="Más acciones" icon={<Icon icon={MoreHorizontalOutline} />} />
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup>
          <ToolbarButton
            aria-label="Insertar enlace"
            icon={<Icon icon={LinkOutline} />}
            onClick={() => undefined}
          />
          <ToolbarButton aria-label="Insertar fecha" icon={<Icon icon={CalendarOutline} />} />
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup>
          <ToolbarInput aria-label="Filtrar contenido" placeholder="Filtrar…" value={query} onChange={(event) => setQuery(event.target.value)} />
        </ToolbarGroup>
        <ToolbarSeparator />
        <ToolbarGroup>
          <ToolbarLink label="Historial" href="#historial" />
        </ToolbarGroup>
      </Toolbar>
      <Separator orientation="horizontal" decorative />
      <Header variant={EHeaderVariant.SECONDARY} className="rounded-md bg-layer-2 px-3">
        <Header.LeftItem>
          <span className="text-body-xs-medium text-secondary">
            {filtered.length} elementos · {bold ? "negrita activa" : "negrita inactiva"}
          </span>
        </Header.LeftItem>
        <Header.RightItem>
          <IconButton
            aria-label={visible ? "Ocultar detalles" : "Mostrar detalles"}
            variant="ghost"
            size="sm"
            icon={<Icon icon={InboxOutline} />}
            onClick={() => setVisible((value) => !value)}
          />
        </Header.RightItem>
      </Header>
      {visible ? (
        <AppContentWrapper className="h-56 rounded-lg border border-subtle bg-surface-1">
          <div className="space-y-2 p-3">
            {filtered.map((item) => (
              <Card key={item.id} variant="without-shadow" spacing="sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-body-xs-medium text-primary">{item.title}</span>
                  <Badge label={item.status} variant={item.status === "Hecho" ? "success" : "info"} size="sm" />
                </div>
              </Card>
            ))}
            {filtered.length === 0 ? (
              <p className="text-body-xs-regular text-tertiary">Sin resultados para «{query}».</p>
            ) : null}
          </div>
        </AppContentWrapper>
      ) : (
        <p className="text-body-xs-regular text-tertiary">Detalle oculto.</p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <Button stretch="auto"
          label="Restablecer vista"
          variant="secondary"
          size="sm"
          icon={<Icon icon={SearchOutline} />}
          onClick={() => {
            setQuery("");
            setBold(true);
            setVisible(true);
          }}
        />
        <span className="text-caption-sm-regular text-tertiary">Toolbar, Header, Separator, Card y ContentWrapper en una página.</span>
      </div>
    </div>
  );
}

export const Pagina: Story = {
  name: "Página",
  render: () => (
    <div className="max-w-5xl">
      <Section
        title="Composición de página"
        description="Encabezado de ajustes, barra de herramientas de Propel, separador, tarjetas y contenedor con desplazamiento."
      >
        <Surface className="p-5">
          <PageDemo />
        </Surface>
      </Section>
    </div>
  ),
};

type Row = {
  id: string;
  name: string;
  status: "Backlog" | "En curso" | "Hecho";
  priority: string;
  owner: string;
};

const TABLE_ROWS: Row[] = [
  { id: "WEB-101", name: "Rediseño del portal de clientes", status: "En curso", priority: "Alta", owner: "Ana Torres" },
  { id: "WEB-102", name: "Integración de notificaciones", status: "Backlog", priority: "Media", owner: "Bruno Díaz" },
  { id: "WEB-103", name: "Exportar reporte de avance", status: "Hecho", priority: "Baja", owner: "Carla Ruiz" },
  { id: "WEB-104", name: "Revisar permisos de espacio", status: "En curso", priority: "Urgente", owner: "Diego Paz" },
];

export const ListasTablasYPaginacion: Story = {
  name: "Listas, tablas y paginación",
  render: () => {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(2);
    const [sort, setSort] = useState<"none" | "asc" | "desc">("none");
    const sortedRows = useMemo(() => {
      if (sort === "none") return TABLE_ROWS;
      const rows = TABLE_ROWS.slice();
      // oxlint-disable-next-line unicorn/no-array-sort -- El target ES2022 de la app aún no habilita toSorted.
      return rows.sort((a, b) =>
        sort === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
      );
    }, [sort]);
    const pageCount = Math.max(1, Math.ceil(sortedRows.length / pageSize));
    const currentPage = Math.min(page, pageCount);
    const pageRows = sortedRows.slice((currentPage - 1) * pageSize, currentPage * pageSize);
    return (
      <div className="max-w-5xl space-y-8">
        <Section
          title="List (Propel)"
          description="Lista con roving tabindex, enlaces, botón de acción y sección plegable."
        >
          <Surface>
            <div className="max-w-sm">
            <List aria-label="Navegación del espacio">
              <ListItem density="comfortable">
                <ListItemLink
                  href="#inicio"
                  aria-current="page"
                  label="Inicio"
                  startIcon={<Icon icon={HomeOutline} />}
                  count={<Badge label="4" size="xs" variant="neutral" />}
                />
              </ListItem>
              <ListItem density="comfortable">
                <ListItemLink href="#proyectos" label="Proyectos" startIcon={<Icon icon={ProjectsOutline} />} />
              </ListItem>
              <ListItem density="compact">
                <ListItemButton
                  type="button"
                  label="Bandeja de entrada"
                  startIcon={<Icon icon={InboxOutline} />}
                  onClick={() => undefined}
                />
              </ListItem>
              <ListItem density="compact">
                <ListItemButton
                  type="button"
                  label="Más opciones"
                  startIcon={<Icon icon={MoreHorizontalOutline} />}
                  onClick={() => undefined}
                />
              </ListItem>
            </List>
            </div>
          </Surface>
        </Section>
        <Section
          title="Table (Propel) · tabla ordenable"
          description="Encabezados con orden, celdas con icono y variantes table/plain."
        >
          <Table variant="table">
            <TableHeader>
              <TableRow>
                <TableHead
                  label="Elemento"
                 
                  pinned="none"
                  sortable
                  sort={sort}
                  onSort={() => setSort((value) => (value === "none" ? "asc" : value === "asc" ? "desc" : "none"))}
                />
                <TableHead label="Estado" pinned="none" />
                <TableHead label="Prioridad" pinned="none" />
                <TableHead label="Responsable" pinned="none" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {pageRows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell pinned="none" padding="cell" startIcon={<Icon icon={LinkOutline} />}>
                    {row.name}
                  </TableCell>
                  <TableCell pinned="none" padding="cell">
                    <Badge
                      label={row.status}
                      size="sm"
                      variant={row.status === "Hecho" ? "success" : row.status === "En curso" ? "brand" : "neutral"}
                    />
                  </TableCell>
                  <TableCell pinned="none" padding="cell">
                    {row.priority}
                  </TableCell>
                  <TableCell pinned="none" padding="cell">
                    {row.owner}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <p className="text-caption-sm-regular text-tertiary">
            Orden: {sort} · Mostrando {pageRows.length} de {sortedRows.length} filas
          </p>
          <Table variant="plain">
            <TableHeader>
              <TableRow>
                <TableHead label="Variante" pinned="none" />
                <TableHead label="Uso" pinned="none" />
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell pinned="none" padding="cell">
                  plain
                </TableCell>
                <TableCell pinned="none" padding="cell">
                  Tablas embebidas sin marco
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Section>
        <Section title="Pagination (Propel)" description="Control de páginas con tamaño y resumen accesibles.">
          <Surface className="space-y-3">
            <Pagination
              page={currentPage}
              pageCount={pageCount}
              onPageChange={setPage}
              pageSize={{
                value: pageSize,
                options: [2, 4],
                onValueChange: (value) => {
                  setPageSize(value);
                  setPage(1);
                },
              }}
              range={{
                current: `${(currentPage - 1) * pageSize + 1}-${Math.min(currentPage * pageSize, sortedRows.length)}`,
                total: sortedRows.length,
              }}
              labels={{
                root: "Paginación de elementos",
                previous: "Página anterior",
                next: "Página siguiente",
                page: (value) => `Ir a la página ${value}`,
                perPage: "Elementos por página",
                perPageValue: (value) => `${value} por página`,
              }}
            />
            <span className="text-caption-sm-regular text-tertiary">
              Página {currentPage} de {pageCount} · tamaño {pageSize}
            </span>
          </Surface>
        </Section>
      </div>
    );
  },
};
