import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AddOutline,
  CalendarOutline,
  DeleteOutline,
  InboxOutline,
  LinkOutline,
  SearchOutline,
  StarOutline,
  TickCircleOutline,
} from "@makeplane/propel/icons";
import { Avatar } from "@makeplane/propel/components/avatar";
import { AvatarGroup } from "@makeplane/propel/components/avatar-group";
import { Badge } from "@makeplane/propel/components/badge";
import { Banner } from "@makeplane/propel/components/banner";
import { Button } from "@makeplane/propel/components/button";
import { CircularProgress } from "@makeplane/propel/components/circular-progress";
import { Icon } from "@makeplane/propel/components/icon";
import { WorkspaceAvatar } from "@makeplane/propel/components/workspace-avatar";
import { EmptyStateCompact, EmptyStateDetailed } from "@plane/blocks/empty-state";
import { DetailedEmptyState } from "@/components/empty-state/detailed-empty-state-root";
import { SimpleEmptyState } from "@/components/empty-state/simple-empty-state-root";
import { LogoSpinner } from "@/components/common/logo-spinner";
import { ProgressRing, SegmentedProgress } from "@plane/blocks/progress";
import { Loader, Skeleton } from "@plane/blocks/skeleton";
import { CircularBarSpinner, Spinner } from "@plane/blocks/spinner";
import { setPromiseToast, setToast, toastManager } from "@plane/blocks/toast";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/05 Estados y mensajes",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Indicadores de carga, esqueletos, estados vacíos, avisos, notificaciones, insignias, avatares y grupos. Los bloques de estado viven en `@plane/blocks`; `CircularProgress`, `Banner`, `Badge`, `Avatar`, `AvatarGroup` y `WorkspaceAvatar` son primitivos de Propel.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const IMAGE_SRC =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#044D8C"/><circle cx="32" cy="25" r="11" fill="#FFFFFF"/><path d="M12 60c2-14 10-20 20-20s18 6 20 20" fill="#FFFFFF"/></svg>'
  );

export const CargandoYPlaceholders: Story = {
  name: "Cargando y placeholders",
  render: () => (
    <div className="max-w-5xl space-y-8">
      <Section title="Spinners" description="Spinner circular y barra circular de `@plane/blocks/spinner`.">
        <Surface>
          <div className="flex flex-wrap items-center gap-8">
            <Spinner height="20px" width="20px" />
            <Spinner height="32px" width="32px" />
            <Spinner height="48px" width="48px" />
            <CircularBarSpinner height="16px" width="16px" className="text-accent-primary" />
            <CircularBarSpinner height="24px" width="24px" className="text-secondary" />
          </div>
        </Surface>
      </Section>
      <Section title="CircularProgress (Propel)" description="Progreso determinado e indeterminado en tamaños y tonos.">
        <Surface>
          <div className="flex flex-wrap items-center gap-8">
            <CircularProgress value={25} size="sm" variant="brand" aria-label="Progreso 25 por ciento" />
            <CircularProgress value={55} size="md" variant="success" aria-label="Progreso 55 por ciento" />
            <CircularProgress value={80} size="md" variant="warning" aria-label="Progreso 80 por ciento" />
            <CircularProgress value={100} size="sm" variant="brand" aria-label="Progreso completo" />
            <CircularProgress value={40} size="md" variant="danger" indeterminate aria-label="Progreso indeterminado" />
            <span className="text-caption-sm-regular text-tertiary">25% · 55% · 80% · 100% · indeterminado</span>
          </div>
        </Surface>
      </Section>
      <Section title="ProgressRing y SegmentedProgress (blocks)" description="Anillo con contenido central y barra segmentada por estado.">
        <Surface className="space-y-6">
          <div className="flex flex-wrap items-center gap-8">
            <ProgressRing value={42} aria-label="Avance 42 por ciento">
              <span className="text-caption-sm-medium text-primary">42%</span>
            </ProgressRing>
            <ProgressRing value={100} size={48} strokeWidth={5} arcClassName="stroke-accent-primary" aria-label="Avance completo">
              <TickCircleOutline className="size-5 text-accent-primary" />
            </ProgressRing>
            <ProgressRing value={10} size={32} strokeWidth={4} aria-label="Avance inicial" />
            <span className="text-caption-sm-regular text-tertiary">Anillo con slot central y variante decorativa.</span>
          </div>
          <div className="max-w-xl space-y-2">
            <SegmentedProgress
              aria-label="Distribución por estado"
              size="md"
              data={[
                { id: "backlog", name: "Backlog", value: 12, color: "var(--bg-layer-2)" },
                { id: "todo", name: "Por hacer", value: 18, color: "var(--bg-warning-primary)" },
                { id: "started", name: "En curso", value: 23, color: "var(--bg-accent-primary)" },
                { id: "done", name: "Hecho", value: 31, color: "var(--bg-success-primary)" },
                { id: "cancelled", name: "Cancelado", value: 7, color: "var(--bg-danger-primary)" },
              ]}
            />
            <SegmentedProgress
              aria-label="Aprovechamiento"
              size="sm"
              isPercentage
              data={[
                { id: "used", name: "Uso", value: 72, color: "var(--bg-accent-primary)" },
                { id: "free", name: "Disponible", value: 28, color: "var(--bg-layer-2)" },
              ]}
            />
          </div>
        </Surface>
      </Section>
      <Section title="LogoSpinner (aplicación)" description="Indicador de carga de la aplicación con variante de tema.">
        <Surface className="flex min-h-24 items-center justify-center">
          <LogoSpinner />
        </Surface>
      </Section>
      <Section title="Skeleton y Loader" description="Marcadores de carga con distintos anchos y alturas.">
        <div className="grid gap-4 md:grid-cols-2">
          <Surface className="space-y-3">
            <Skeleton className="space-y-2" ariaLabel="Cargando tarjeta">
              <Skeleton.Item height="14px" width="35%" />
              <Skeleton.Item height="22px" width="80%" />
              <Skeleton.Item height="14px" width="60%" />
            </Skeleton>
          </Surface>
          <Surface className="space-y-3">
            <Loader className="space-y-2">
              <Loader.Item height="12px" width="45%" />
              <Loader.Item height="12px" width="100%" />
              <Loader.Item height="12px" width="70%" />
            </Loader>
          </Surface>
        </div>
      </Section>
    </div>
  ),
};

export const EstadosVacios: Story = {
  name: "Estados vacíos",
  render: () => (
    <div className="max-w-5xl space-y-8">
      <Section title="EmptyStateCompact" description="Estado vacío breve con ilustración horizontal y acciones.">
        <div className="grid gap-4 md:grid-cols-2">
          <Surface className="flex min-h-64 items-center justify-center">
            <EmptyStateCompact
              assetKey="search-compact"
              title="No se encontraron elementos"
              description="Prueba con otros términos o limpia los filtros activos."
              actions={[{ label: "Limpiar filtros", variant: "secondary", onClick: () => {} }]}
            />
          </Surface>
          <Surface className="flex min-h-64 items-center justify-center">
            <EmptyStateCompact
              assetKey="project"
              title="Aún no hay proyectos"
              description="Crea tu primer proyecto para empezar a planificar el trabajo."
              actions={[
                { label: "Nuevo proyecto", variant: "primary", prependIcon: <AddOutline />, onClick: () => {} },
              ]}
            />
          </Surface>
          <Surface className="flex min-h-56 items-center justify-center">
            <EmptyStateCompact
              assetKey="unknown"
              title="Sin resultados"
              description="No hay coincidencias para la búsqueda actual."
              align="center"
            />
          </Surface>
          <Surface className="flex min-h-56 items-center justify-center">
            <EmptyStateCompact
              title="Estado compacto sin ilustración"
              description="Variante textual para espacios reducidos."
              actions={[{ label: "Crear elemento", variant: "primary", onClick: () => {} }]}
            />
          </Surface>
        </div>
      </Section>
      <Section title="EmptyStateDetailed" description="Estado vacío detallado con ilustración vertical.">
        <div className="grid gap-4 md:grid-cols-2">
          <Surface className="flex min-h-96 items-center justify-center">
            <EmptyStateDetailed
              assetKey="inbox"
              title="Tu bandeja está al día"
              description="Las notificaciones y menciones nuevas aparecerán aquí."
            />
          </Surface>
          <Surface className="flex min-h-96 items-center justify-center">
            <EmptyStateDetailed
              assetKey="no-access"
              title="Sin acceso a este espacio"
              description="Pide a un administrador que te invite o cambia de espacio de trabajo."
              actions={[
                { label: "Solicitar acceso", variant: "primary", onClick: () => {} },
                { label: "Volver al inicio", variant: "secondary", onClick: () => {} },
              ]}
            />
          </Surface>
          <Surface className="flex min-h-80 items-center justify-center md:col-span-2">
            <EmptyStateDetailed
              align="center"
              title="Sin información para el periodo seleccionado"
              description="Cuando existan registros se mostrarán aquí con su detalle completo y enlaces relacionados."
            />
          </Surface>
        </div>
      </Section>
      <Section
        title="SimpleEmptyState y DetailedEmptyState (aplicación)"
        description="Envoltorios reales de la aplicación para estados vacíos simples y detallados con acciones."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Surface className="flex min-h-48 items-center justify-center">
            <SimpleEmptyState
              title="Sin resultados"
              description="Prueba con otra búsqueda o cambia los filtros."
            />
          </Surface>
          <Surface className="flex min-h-64 items-center justify-center">
            <DetailedEmptyState
              size="sm"
              title="Aún no hay ciclos"
              description="Crea un ciclo para organizar el trabajo del equipo."
              primaryButton={{ text: "Crear ciclo", onClick: () => {} }}
              secondaryButton={{ text: "Más tarde", onClick: () => {} }}
            />
          </Surface>
        </div>
      </Section>
    </div>
  ),
};

function DismissibleBannerDemo() {
  const [dismissed, setDismissed] = useState(false);
  return dismissed ? (
    <Button stretch="auto" label="Restaurar aviso" variant="secondary" size="sm" onClick={() => setDismissed(false)} />
  ) : (
    <Banner
      placement="inline"
      variant="info"
      title="Nueva versión disponible"
      description="Actualiza la aplicación para ver las últimas mejoras."
      onDismiss={() => setDismissed(true)}
      dismissLabel="Cerrar aviso"
    />
  );
}

export const AvisosYNotificaciones: Story = {
  name: "Avisos y notificaciones",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Section
        title="Banner · variantes"
        description="Mensajes en línea de Propel con título, descripción, acciones, cierre y variante de página."
      >
        <div className="space-y-3">
          <DismissibleBannerDemo />
          <Banner
            placement="inline"
            variant="warning"
            title="Límite de almacenamiento cercano"
            description="Has usado el 92 % de tu plan actual."
            actions={<Button stretch="auto" label="Revisar plan" variant="secondary" size="sm" />}
          />
          <Banner
            placement="inline"
            variant="danger"
            title="No se pudo sincronizar el espacio"
            description="Revisa la conexión e inténtalo de nuevo."
            onDismiss={() => {}}
            dismissLabel="Cerrar aviso"
          />
          <Banner
            placement="inline"
            variant="accent"
            title="Tip"
            description="Puedes invitar a tu equipo desde Configuración del espacio."
          />
          <Banner
            placement="inline"
            variant="neutral"
            size="sm"
            title="Aviso compacto"
            description="Mantiene título y reduce descripción y relleno."
          />
          <Banner
            placement="inline"
            variant="info"
            title="Título extenso para comprobar el comportamiento en anchos reducidos"
            description="La descripción también puede ocupar varias líneas sin desbordar el contenedor ni empujar las acciones fuera de la pantalla."
            actions={
              <>
                <Button stretch="auto" label="Revisar" variant="secondary" size="sm" />
                <Button stretch="auto" label="Más tarde" variant="ghost" size="sm" />
              </>
            }
          />
          <Banner
            placement="page"
            variant="info"
            title="Modo de solo lectura"
            description="El proyecto está cerrado y no admite edición hasta que se reabra."
          />
        </div>
      </Section>
      <Section
        title="Toasts (Propel vía PlaneToastProvider)"
        description="Notificaciones imperativas con acciones, promesa y actualización de estado."
      >
        <Surface>
          <div className="flex flex-wrap gap-3">
            <Button stretch="auto"
              label="Éxito"
              variant="secondary"
              size="sm"
              onClick={() =>
                setToast({
                  type: "success",
                  title: "Cambios guardados",
                  message: "La vista se actualizó correctamente.",
                  actionItems: [
                    { label: "Deshacer", onClick: () => {} },
                    { label: "Ver detalle", onClick: () => {}, primary: true },
                  ],
                })
              }
            />
            <Button stretch="auto"
              label="Error"
              variant="secondary"
              size="sm"
              onClick={() =>
                setToast({ type: "error", title: "Error al guardar", message: "No se pudo conectar con el servidor." })
              }
            />
            <Button stretch="auto"
              label="Información"
              variant="secondary"
              size="sm"
              onClick={() =>
                setToast({ type: "info", title: "Invitación enviada", message: "Ana recibirá un correo en breve." })
              }
            />
            <Button stretch="auto"
              label="Advertencia"
              variant="secondary"
              size="sm"
              onClick={() =>
                setToast({
                  type: "warning",
                  title: "Cambios sin publicar",
                  message: "Recuerda publicar la vista al terminar.",
                })
              }
            />
            <Button stretch="auto"
              label="Cargando persistente"
              variant="secondary"
              size="sm"
              onClick={() => setToast({ type: "loading-toast", title: "Sincronizando cambios…" })}
            />
            <Button stretch="auto"
              label="Promesa"
              variant="secondary"
              size="sm"
              onClick={() =>
                setPromiseToast(
                  new Promise((resolve) => {
                    window.setTimeout(resolve, 1500);
                  }),
                  {
                    loading: "Guardando proyecto…",
                    success: {
                      title: "Proyecto guardado",
                      message: () => "Todos los cambios están al día.",
                    },
                    error: { title: "No se pudo guardar" },
                  }
                )
              }
            />
            <Button stretch="auto" label="Limpiar toasts" variant="tertiary" size="sm" onClick={() => toastManager.close()} />
          </div>
        </Surface>
      </Section>
    </div>
  ),
};

const BADGE_VARIANTS = [
  { variant: "neutral", label: "Neutral" },
  { variant: "grey", label: "Gris" },
  { variant: "brand", label: "Marca" },
  { variant: "info", label: "Información" },
  { variant: "purple", label: "Púrpura" },
  { variant: "indigo", label: "Índigo" },
  { variant: "success", label: "Éxito" },
  { variant: "emerald", label: "Esmeralda" },
  { variant: "warning", label: "Advertencia" },
  { variant: "yellow", label: "Amarillo" },
  { variant: "danger", label: "Peligro" },
  { variant: "crimson", label: "Carmesí" },
  { variant: "orange", label: "Naranja" },
] as const;

const AVATAR_SIZES = ["2xs", "xs", "sm", "md", "lg", "xl", "2xl", "3xl"] as const;
const PEOPLE = [
  { name: "Ana Torres", initials: "AT" },
  { name: "Bruno Díaz", initials: "BD" },
  { name: "Carla Ruiz", initials: "CR" },
  { name: "Diego Paz", initials: "DP" },
  { name: "Elena Gómez", initials: "EG" },
  { name: "Fernando Sol", initials: "FS" },
  { name: "Gabriela Núñez", initials: "GN" },
  { name: "Hugo Lagos", initials: "HL" },
];

export const InsigniasYAvatares: Story = {
  name: "Insignias y avatares",
  render: () => (
    <div className="max-w-5xl space-y-8">
      <Section
        title="Badge · variantes"
        description="Trece variantes semánticas y de color de Propel, con tamaños e iconos opcionales."
      >
        <Surface className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            {BADGE_VARIANTS.map(({ variant, label }) => (
              <Badge key={variant} label={label} variant={variant} size="sm" />
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Badge label="Extra pequeño" variant="neutral" size="xs" />
            <Badge label="Pequeño" variant="brand" size="sm" />
            <Badge label="Mediano" variant="info" size="md" />
            <Badge label="Con icono inicial" variant="success" size="sm" startIcon={<TickCircleOutline />} />
            <Badge label="Con icono final" variant="warning" size="md" endIcon={<StarOutline />} />
            <Badge label="Solo icono" variant="danger" size="sm" startIcon={<DeleteOutline />} />
          </div>
        </Surface>
      </Section>
      <Section title="Avatar · tamaños y fallback" description="Escala 2xs a 3xl, imagen, iniciales, icono anónimo y tooltip.">
        <Surface className="space-y-5">
          <div className="flex flex-wrap items-end gap-4">
            {AVATAR_SIZES.map((size, index) => (
              <div key={size} className="flex flex-col items-center gap-1">
                <Avatar size={size} alt={PEOPLE[index].name} fallback={PEOPLE[index].initials} />
                <span className="text-caption-sm-regular text-tertiary">{size}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Avatar size="xl" alt="Ana Torres con imagen" src={IMAGE_SRC} tooltip />
            <Avatar size="xl" alt="Sin imagen ni iniciales" />
            <Avatar size="lg" alt="María de los Ángeles Fernández-Villalobos" fallback="MF" tooltip="María Fernández" />
            <Avatar size="sm" alt="Bruno Díaz" fallback="BD" />
          </div>
        </Surface>
      </Section>
      <Section title="AvatarGroup · grupos apilados" description="Tamaños compartidos, máximo visible, total y contador con tooltip.">
        <Surface className="space-y-4">
          <div className="flex flex-wrap items-center gap-8">
            <AvatarGroup size="2xs" max={2} label="Equipo de plataforma: 4 personas">
              {PEOPLE.slice(0, 4).map((person) => (
                <Avatar key={person.name} alt={person.name} fallback={person.initials} />
              ))}
            </AvatarGroup>
            <AvatarGroup
              size="xs"
              max={3}
              total={12}
              label="Comunidad: 12 personas"
              overflowLabel="9 personas más"
              overflowTooltip="Elena Gómez, Fernando Sol, Gabriela Núñez y 6 personas más"
            >
              {PEOPLE.slice(0, 3).map((person) => (
                <Avatar key={person.name} alt={person.name} fallback={person.initials} />
              ))}
            </AvatarGroup>
            <AvatarGroup size="sm" max={Infinity} label="Tres miembros visibles">
              {PEOPLE.slice(0, 3).map((person) => (
                <Avatar key={person.name} alt={person.name} fallback={person.initials} tooltip />
              ))}
            </AvatarGroup>
          </div>
          <p className="text-caption-sm-regular text-tertiary">Grupos de 2xs, xs y sm con contador accesible.</p>
        </Surface>
      </Section>
      <Section title="WorkspaceAvatar" description="Logo, iniciales derivadas del nombre, icono de edificio y tooltip.">
        <Surface className="space-y-5">
          <div className="flex flex-wrap items-end gap-4">
            {AVATAR_SIZES.map((size, index) => (
              <div key={size} className="flex flex-col items-center gap-1">
                <WorkspaceAvatar size={size} alt={`Espacio de trabajo ${PEOPLE[index].name}`} />
                <span className="text-caption-sm-regular text-tertiary">{size}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <WorkspaceAvatar size="xl" alt="Espacio Norte" src={IMAGE_SRC} />
            <WorkspaceAvatar size="xl" alt="Sin logo" />
            <WorkspaceAvatar size="xl" aria-hidden="true" />
            <WorkspaceAvatar size="xl" alt="Espacio con iniciales" fallback="EN" tooltip />
            <WorkspaceAvatar size="sm" alt="Espacio de trabajo internacional" fallback="EI" />
          </div>
        </Surface>
      </Section>
      <Section
        title="Personas y espacios en contexto"
        description="Composiciones reales de avatar, grupo, workspace y controles de icono."
      >
        <Surface className="flex flex-wrap items-center gap-6">
          <div className="inline-flex items-center gap-2">
            <Avatar alt="Ana Torres" size="xs" fallback="AT" />
            <span className="text-body-xs-medium text-primary">Ana Torres</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <WorkspaceAvatar alt="Espacio Norte" size="xs" />
            <span className="text-body-xs-medium text-primary">Espacio Norte</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <AvatarGroup size="xs" max={3} label="Miembros del proyecto">
              {PEOPLE.slice(0, 3).map((person) => (
                <Avatar key={person.name} alt={person.name} fallback={person.initials} />
              ))}
            </AvatarGroup>
            <span className="text-caption-sm-regular text-secondary">3 miembros</span>
          </div>
          <div className="inline-flex items-center gap-2">
            <Icon icon={InboxOutline} />
            <Icon icon={SearchOutline} />
            <Icon icon={CalendarOutline} />
            <Icon icon={LinkOutline} />
          </div>
        </Surface>
      </Section>
    </div>
  ),
};
