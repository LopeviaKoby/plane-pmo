import { useState } from "react";
import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AddOutline, HomeOutline, InboxOutline, ProjectsOutline, SearchOutline } from "@makeplane/propel/icons";
import { Button } from "@makeplane/propel/components/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@makeplane/propel/components/breadcrumb";
import { BreadcrumbItemLoader, Breadcrumbs, BreadcrumbNavigationSelect } from "@plane/blocks/breadcrumb";
import { Card } from "@plane/blocks/card";
import { ContentWrapper, EHeaderVariant, ERowVariant, Header, Row } from "@plane/blocks/layout";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/03 Navegación y estructura",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Migas de pan, encabezados, filas, tarjetas y contenedores de `@plane/blocks`. Los colores y tipografías provienen de los tokens de Propel.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function Crumb({ children, isLast = false, label }: { children: ReactNode; isLast?: boolean; label: string }) {
  return (
    <Breadcrumbs.Item
      label={label}
      isLast={isLast}
      component={
        <Breadcrumbs.ItemWrapper label={label} isLast={isLast} type={isLast ? "text" : "link"}>
          {children}
        </Breadcrumbs.ItemWrapper>
      }
    />
  );
}

export const Encabezados: Story = {
  name: "Encabezados",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Section title="Header · variantes" description="Primary con fondo de página, secondary y ternary compactos.">
        <div className="space-y-4">
          <Surface className="overflow-hidden p-0">
            <Header variant={EHeaderVariant.PRIMARY}>
              <Header.LeftItem>
                <HomeOutline className="size-4 text-secondary" />
                <span className="text-body-sm-semibold text-primary">Resumen del proyecto</span>
              </Header.LeftItem>
              <Header.RightItem>
                <Button stretch="auto" label="Nuevo" variant="primary" size="sm" icon={<AddOutline className="size-3.5" />} />
              </Header.RightItem>
            </Header>
            <div className="p-4 text-body-xs-regular text-secondary">Contenido de la página debajo del encabezado.</div>
          </Surface>
          <Surface className="space-y-3">
            <Header variant={EHeaderVariant.SECONDARY} className="rounded-md bg-layer-1 px-3">
              <Header.LeftItem>
                <InboxOutline className="size-4 text-secondary" />
                <span className="text-body-xs-medium text-secondary">Bandeja de entrada</span>
              </Header.LeftItem>
              <Header.RightItem>
                <span className="text-caption-sm-regular text-tertiary">12 sin leer</span>
              </Header.RightItem>
            </Header>
            <Header variant={EHeaderVariant.TERNARY} className="px-1">
              <Header.LeftItem>
                <span className="text-caption-sm-medium tracking-wide text-tertiary uppercase">Filtros activos</span>
              </Header.LeftItem>
              <Header.RightItem>
                <button type="button" className="text-caption-sm-medium text-accent-primary hover:underline">
                  Limpiar
                </button>
              </Header.RightItem>
            </Header>
          </Surface>
        </div>
      </Section>
      <Section
        title="Row · variantes"
        description="Contenedores flexibles usados como base de encabezados y contenido."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Row variant={ERowVariant.REGULAR} className="rounded-md border border-subtle bg-surface-1 p-4">
            <span className="text-body-xs-regular text-secondary">Row regular · ocupa el ancho disponible</span>
          </Row>
          <Row variant={ERowVariant.HUGGING} className="rounded-md border border-subtle bg-surface-1 p-4">
            <span className="text-body-xs-regular text-secondary">Row hugging · se ajusta al contenido</span>
          </Row>
        </div>
      </Section>
    </div>
  ),
};

function BreadcrumbTrail() {
  return (
    <Breadcrumbs>
      <Crumb label="Inicio">
        <Breadcrumbs.Icon>
          <HomeOutline />
        </Breadcrumbs.Icon>
        <Breadcrumbs.Label>Inicio</Breadcrumbs.Label>
      </Crumb>
      <Crumb label="Proyectos">
        <Breadcrumbs.Label>Proyectos</Breadcrumbs.Label>
      </Crumb>
      <Crumb label="Plataforma web">
        <Breadcrumbs.Icon>
          <ProjectsOutline />
        </Breadcrumbs.Icon>
        <Breadcrumbs.Label>Plataforma web</Breadcrumbs.Label>
      </Crumb>
      <Crumb label="Elementos de trabajo" isLast>
        <Breadcrumbs.Label>Elementos de trabajo</Breadcrumbs.Label>
      </Crumb>
    </Breadcrumbs>
  );
}

function NavigationSelectDemo() {
  const items = [
    { key: "web", label: "Plataforma web", icon: <ProjectsOutline className="size-4" />, description: "PROJ-12" },
    { key: "mobile", label: "Aplicación móvil", icon: <ProjectsOutline className="size-4" />, description: "PROJ-15" },
    { key: "api", label: "API pública", icon: <SearchOutline className="size-4" />, description: "PROJ-18" },
  ];
  const [selected, setSelected] = useState("web");

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Breadcrumbs>
        <Crumb label="Proyectos">
          <Breadcrumbs.Label>Proyectos</Breadcrumbs.Label>
        </Crumb>
        <Breadcrumbs.Item
          isLast
          label={items.find((item) => item.key === selected)?.label}
          component={
            <BreadcrumbNavigationSelect
              navigationItems={items.map((item) => ({
                key: item.key,
                label: item.label,
                icon: item.icon,
                description: item.description,
                onClick: () => setSelected(item.key),
              }))}
              selectedItemKey={selected}
              onChange={setSelected}
              isLast
              placeholder="Proyecto"
            />
          }
        />
      </Breadcrumbs>
      <span className="text-caption-sm-regular text-tertiary">Selección actual: {selected}</span>
    </div>
  );
}

export const MigasYPestanas: Story = {
  name: "Migas y selector de navegación",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Section
        title="Breadcrumbs · ruta completa"
        description="Los últimos tramos colapsan en un menú cuando falta espacio."
      >
        <Surface>
          <BreadcrumbTrail />
        </Surface>
      </Section>
      <Section
        title="BreadcrumbNavigationSelect"
        description="Miga con selector desplegable y búsqueda para cambiar de destino."
      >
        <Surface>
          <NavigationSelectDemo />
        </Surface>
      </Section>
      <Section title="Breadcrumbs · carga" description="Marcador pulsante mientras se resuelven los datos de la ruta.">
        <Surface>
          <Breadcrumbs isLoading>
            <Breadcrumbs.Item component={<BreadcrumbItemLoader />} />
            <Breadcrumbs.Item component={<BreadcrumbItemLoader />} isLast />
          </Breadcrumbs>
        </Surface>
      </Section>
      <Section
        title="Breadcrumb (Propel) · composición directa"
        description="Lista ordenada con enlaces, separador y página actual sobre los primitives de Propel."
      >
        <Surface>
          <Breadcrumb aria-label="Ruta del proyecto">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink label="Inicio" href="#inicio" icon={<HomeOutline />} />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink label="Proyectos" href="#proyectos" icon={<ProjectsOutline />} />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage label="Elementos de trabajo" />
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </Surface>
      </Section>
    </div>
  ),
};

export const TarjetasYContenedores: Story = {
  name: "Tarjetas y contenedores",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Section
        title="Card · variantes"
        description="Con sombra o sin sombra, espaciado compacto o amplio y dirección en fila o columna."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Card variant="with-shadow" spacing="lg">
            <h3 className="text-body-sm-semibold text-primary">Tarjeta con sombra</h3>
            <p className="text-body-xs-regular text-secondary">Espaciado amplio en dirección columna.</p>
          </Card>
          <Card variant="without-shadow" spacing="sm">
            <h3 className="text-body-sm-semibold text-primary">Tarjeta sin sombra</h3>
            <p className="text-body-xs-regular text-secondary">Espaciado compacto con borde sutil.</p>
          </Card>
          <Card variant="with-shadow" spacing="sm" direction="row" className="md:col-span-2">
            <div className="grid size-10 place-items-center rounded-md bg-accent-subtle text-accent-primary">
              <ProjectsOutline className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-body-sm-semibold text-primary">Dirección en fila</p>
              <p className="text-body-xs-regular text-secondary">Icono, título y descripción en una sola línea base.</p>
            </div>
          </Card>
        </div>
      </Section>
      <Section title="ContentWrapper" description="Contenedor de contenido con scroll vertical y relleno de página.">
        <div className="h-56 w-full max-w-md overflow-hidden rounded-lg border border-subtle">
          <ContentWrapper className="bg-surface-1">
            <div className="w-full space-y-2 px-4">
              {Array.from({ length: 12 }, (_, index) => (
                <div
                  key={index}
                  className="rounded-md border border-subtle bg-layer-1 px-3 py-2 text-body-xs-regular text-secondary"
                >
                  Elemento de contenido {index + 1}
                </div>
              ))}
            </div>
          </ContentWrapper>
        </div>
      </Section>
    </div>
  ),
};
