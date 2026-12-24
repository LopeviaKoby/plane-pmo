import type { Meta, StoryObj } from "@storybook/react-vite";
import { AddOutline, SearchOutline } from "@makeplane/propel/icons";
import { Avatar } from "@makeplane/propel/components/avatar";
import { Badge } from "@makeplane/propel/components/badge";
import { Banner } from "@makeplane/propel/components/banner";
import { Button } from "@makeplane/propel/components/button";
import { EmptyStateCompact, EmptyStateDetailed } from "@plane/blocks/empty-state";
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
          "Indicadores de carga, esqueletos, estados vacíos, avisos, notificaciones, insignias y avatares. Los bloques de estado viven en `@plane/blocks`; `Banner`, `Badge` y `Avatar` son primitivos de Propel.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const CargandoYPlaceholders: Story = {
  name: "Cargando y placeholders",
  render: () => (
    <div className="max-w-4xl space-y-8">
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
        </div>
      </Section>
    </div>
  ),
};

export const AvisosYNotificaciones: Story = {
  name: "Avisos y notificaciones",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Section
        title="Banner · variantes"
        description="Mensajes en línea de Propel con título, descripción y acción de cierre."
      >
        <div className="space-y-3">
          <Banner
            placement="inline"
            variant="info"
            title="Nueva versión disponible"
            description="Actualiza la aplicación para ver las últimas mejoras."
            onDismiss={() => {}}
            dismissLabel="Cerrar aviso"
          />
          <Banner
            placement="inline"
            variant="warning"
            title="Límite de almacenamiento cercano"
            description="Has usado el 92 % de tu plan actual."
            actions={<Button label="Revisar plan" variant="secondary" size="sm" />}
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
        </div>
      </Section>
      <Section title="Toasts" description="Notificaciones imperativas con el `PlaneToastProvider` global del preview.">
        <Surface>
          <div className="flex flex-wrap gap-3">
            <Button
              label="Éxito"
              variant="secondary"
              size="sm"
              onClick={() =>
                setToast({
                  type: "success",
                  title: "Cambios guardados",
                  message: "La vista se actualizó correctamente.",
                })
              }
            />
            <Button
              label="Error"
              variant="secondary"
              size="sm"
              onClick={() =>
                setToast({ type: "error", title: "Error al guardar", message: "No se pudo conectar con el servidor." })
              }
            />
            <Button
              label="Información"
              variant="secondary"
              size="sm"
              onClick={() =>
                setToast({ type: "info", title: "Invitación enviada", message: "Ana recibirá un correo en breve." })
              }
            />
            <Button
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
            <Button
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
                    success: { title: "Proyecto guardado", message: "Todos los cambios están al día." },
                    error: { title: "No se pudo guardar" },
                  }
                )
              }
            />
            <Button
              label="Limpiar toasts"
              variant="tertiary"
              size="sm"
              icon={<SearchOutline className="size-3.5" />}
              onClick={() => toastManager.close()}
            />
          </div>
        </Surface>
      </Section>
    </div>
  ),
};

export const InsigniasYAvatares: Story = {
  name: "Insignias y avatares",
  render: () => (
    <div className="max-w-4xl space-y-8">
      <Section title="Badge · variantes y tamaños" description="Insignias de Propel para estados y etiquetas.">
        <Surface>
          <div className="flex flex-wrap items-center gap-3">
            <Badge label="Neutral" variant="neutral" size="sm" />
            <Badge label="Marca" variant="brand" size="sm" />
            <Badge label="Información" variant="info" size="sm" />
            <Badge label="Éxito" variant="success" size="sm" />
            <Badge label="Advertencia" variant="warning" size="sm" />
            <Badge label="Peligro" variant="danger" size="sm" />
            <Badge label="Púrpura" variant="purple" size="sm" />
            <Badge label="Índigo" variant="indigo" size="sm" />
            <Badge label="Amarillo" variant="yellow" size="sm" />
            <Badge label="Naranja" variant="orange" size="sm" />
            <Badge label="Pequeña" variant="neutral" size="xs" />
            <Badge label="Mediana" variant="neutral" size="md" />
          </div>
        </Surface>
      </Section>
      <Section title="Avatar · tamaños" description="Avatar con iniciales y fallback cuando no hay imagen.">
        <Surface>
          <div className="flex flex-wrap items-end gap-4">
            <Avatar size="xs" alt="Ana Torres" fallback="AT" />
            <Avatar size="sm" alt="Bruno Díaz" fallback="BD" />
            <Avatar size="md" alt="Carla Ruiz" fallback="CR" tooltip />
            <Avatar size="lg" alt="Diego Paz" fallback="DP" />
            <Avatar size="xl" alt="Elena Gómez" fallback="EG" />
            <Avatar size="2xl" alt="Fernando Sol" fallback="FS" />
            <Avatar size="3xl" alt="Gabriela Núñez" fallback="GN" />
          </div>
        </Surface>
      </Section>
    </div>
  ),
};
