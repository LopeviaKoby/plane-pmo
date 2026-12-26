import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  AddOutline,
  ArrowDownOutline,
  ChatOutline,
  CopyOutline,
  DeleteOutline,
  EditOutline,
  LinkOutline,
  MoreHorizontalOutline,
  SearchOutline,
  TopArrowOutline,
} from "@makeplane/propel/icons";
import { Avatar } from "@makeplane/propel/components/avatar";
import { Button } from "@makeplane/propel/components/button";
import { UserOutline } from "@makeplane/propel/icons";
import { SidebarPropertyListItem } from "@/components/common/layout/sidebar/property-list-item";
import { Icon } from "@makeplane/propel/components/icon";
import { IconButton } from "@makeplane/propel/components/icon-button";
import { Badge } from "@makeplane/propel/components/badge";
import {
  ActivityCommentCard,
  ActivityCommentHeader,
  ActivityTimelineItem,
  ActivityTimelineTimestamp,
} from "@plane/blocks/activity";
import { CommentBox } from "@plane/blocks/comment-box";
import {
  EntityDetailVotes,
  EntityDetailVotesModal,
  EntityDetailWidgetSection,
  EntityDetailWidgetToolbar,
  EntityDetailWidgetToolbarGroup,
  EntityDetailWidgetToolbarIconButton,
  EntityDetailWidgetToolbarTextButton,
} from "@plane/blocks/entity-detail";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Producto/Actividad y detalle",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Bloques de producto de `@plane/blocks/activity`, `@plane/blocks/comment-box` y `@plane/blocks/entity-detail`: línea de actividad, tarjetas de comentario, compositor y widgets de detalle con votos. Usan datos sintéticos locales.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function ActivityDemo() {
  const [draft, setDraft] = useState("");
  const [comments, setComments] = useState([
    {
      id: "comment-1",
      author: "Ana Torres",
      content: "Listo el alcance del portal para revisión del equipo.",
      time: "hace 2 horas",
      absolute: "18 dic 2026, 10:15",
    },
    {
      id: "comment-2",
      author: "Bruno Díaz",
      content: "Revisé las dependencias; falta confirmar la fecha de entrega.",
      time: "hace 35 minutos",
      absolute: "18 dic 2026, 11:40",
    },
  ]);

  return (
    <div className="max-w-3xl space-y-6">
      <div className="space-y-0">
        {comments.map((comment, index) => (
          <ActivityCommentCard
            key={comment.id}
            avatar={<Avatar size="sm" alt={comment.author} fallback={comment.author.slice(0, 2).toUpperCase()} />}
            header={
              <ActivityCommentHeader
                author={comment.author}
                action="comentó"
                timestamp={
                  <ActivityTimelineTimestamp tooltip={comment.absolute}>{comment.time}</ActivityTimelineTimestamp>
                }
                actions={
                  <IconButton
                    variant="ghost"
                    size="xs"
                    aria-label={`Acciones de ${comment.author}`}
                    icon={<Icon icon={MoreHorizontalOutline} />}
                  />
                }
              />
            }
            showConnector={index < comments.length - 1}
            highlighted={index === 0}
          >
            <p className="text-body-xs-regular text-primary">{comment.content}</p>
          </ActivityCommentCard>
        ))}
        <ActivityTimelineItem
          icon={<Icon icon={AddOutline} />}
          actor="Carla Ruiz"
          showConnector={false}
          timestamp={<ActivityTimelineTimestamp>hace 5 minutos</ActivityTimelineTimestamp>}
        >
          cambió el estado de «En curso» a «Hecho».
        </ActivityTimelineItem>
      </div>
      <CommentBox
        editor={
          <textarea
            aria-label="Escribir comentario"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Escribe un comentario…"
            rows={3}
            className="w-full resize-none bg-transparent text-body-xs-regular text-primary outline-none placeholder:text-placeholder"
          />
        }
        toolbar={
          <div className="flex items-center gap-1">
            <IconButton
              variant="ghost"
              size="xs"
              aria-label="Adjuntar archivo"
              icon={<Icon icon={LinkOutline} />}
            />
            <IconButton variant="ghost" size="xs" aria-label="Mencionar" icon={<Icon icon={ChatOutline} />} />
          </div>
        }
        submitLabel="Comentar"
        canSubmit={draft.trim().length > 0}
        onSubmit={() => {
          const content = draft.trim();
          if (!content) return;
          setComments((current) => [
            ...current,
            {
              id: `comment-${current.length + 1}`,
              author: "Tú",
              content,
              time: "ahora",
              absolute: "ahora",
            },
          ]);
          setDraft("");
        }}
      />
    </div>
  );
}

function EntityDetailDemo() {
  const [openSection, setOpenSection] = useState(true);
  const [upVotes, setUpVotes] = useState(4);
  const [downVotes, setDownVotes] = useState(1);
  const [upVoted, setUpVoted] = useState(true);
  const [downVoted, setDownVoted] = useState(false);
  const [votesModal, setVotesModal] = useState<"upvotes" | "downvotes" | null>(null);

  return (
    <div className="max-w-3xl space-y-6">
      <EntityDetailWidgetToolbar aria-label="Acciones del detalle">
        <EntityDetailWidgetToolbarGroup>
          <EntityDetailWidgetToolbarTextButton
            icon={<Icon icon={AddOutline} />}
            label="Añadir subelemento"
            onClick={() => undefined}
          />
          <EntityDetailWidgetToolbarIconButton
            icon={<Icon icon={LinkOutline} />}
            aria-label="Vincular elemento"
          />
        </EntityDetailWidgetToolbarGroup>
        <EntityDetailWidgetToolbarGroup>
          <EntityDetailWidgetToolbarTextButton
            icon={<Icon icon={EditOutline} />}
            label="Editar"
            onClick={() => undefined}
          />
          <EntityDetailWidgetToolbarIconButton
            icon={<Icon icon={CopyOutline} />}
            aria-label="Duplicar"
          />
          <EntityDetailWidgetToolbarIconButton
            icon={<Icon icon={DeleteOutline} />}
            aria-label="Eliminar"
          />
        </EntityDetailWidgetToolbarGroup>
      </EntityDetailWidgetToolbar>

      <Surface className="space-y-4">
        <EntityDetailVotes
          upVotesCount={upVotes}
          downVotesCount={downVotes}
          isUpVotedByUser={upVoted}
          isDownVotedByUser={downVoted}
          upVoteLabel="Votar a favor"
          downVoteLabel="Votar en contra"
          viewUpVotesLabel="Ver votos a favor"
          viewDownVotesLabel="Ver votos en contra"
          onUpVote={() => {
            setUpVoted((current) => !current);
            setUpVotes((count) => count + (upVoted ? -1 : 1));
            if (downVoted) {
              setDownVoted(false);
              setDownVotes((count) => Math.max(0, count - 1));
            }
          }}
          onDownVote={() => {
            setDownVoted((current) => !current);
            setDownVotes((count) => count + (downVoted ? -1 : 1));
            if (upVoted) {
              setUpVoted(false);
              setUpVotes((count) => Math.max(0, count - 1));
            }
          }}
          onCountClick={(type) => setVotesModal(type)}
        />
        <div className="border-t border-subtle pt-4">
          <EntityDetailWidgetSection
            title="Subelementos"
            count={3}
            isOpen={openSection}
            onToggle={() => setOpenSection((value) => !value)}
            titleAccessory={<Badge label="2 hechos" variant="success" size="xs" />}
            actions={
              <IconButton
                variant="ghost"
                size="xs"
                aria-label="Añadir subelemento"
                icon={<Icon icon={AddOutline} />}
              />
            }
          >
            <ul className="space-y-2">
              {["Preparar entorno", "Migrar datos", "Validar accesos"].map((item, index) => (
                <li
                  key={item}
                  className="flex items-center justify-between gap-2 rounded-md border border-subtle bg-layer-1 px-3 py-2 text-body-xs-regular text-secondary"
                >
                  <span>{item}</span>
                  {index < 2 ? (
                    <Badge label="Hecho" variant="success" size="xs" />
                  ) : (
                    <Badge label="En curso" variant="brand" size="xs" />
                  )}
                </li>
              ))}
            </ul>
          </EntityDetailWidgetSection>
          <EntityDetailWidgetSection
            title="Vínculos"
            isOpen={false}
            onToggle={() => undefined}
            titleAccessory={null}
          >
            <p className="text-body-xs-regular text-tertiary">Sin vínculos visibles.</p>
          </EntityDetailWidgetSection>
        </div>
      </Surface>

      <div className="flex items-center gap-3">
        <Button stretch="auto"
          label="Abrir lista de votos"
          variant="secondary"
          size="sm"
          icon={<Icon icon={TopArrowOutline} />}
          onClick={() => setVotesModal("upvotes")}
        />
        <Button stretch="auto"
          label="Abrir votos en contra"
          variant="ghost"
          size="sm"
          icon={<Icon icon={ArrowDownOutline} />}
          onClick={() => setVotesModal("downvotes")}
        />
        <span className="text-caption-sm-regular text-tertiary">Iconos de voto y listas en diálogo.</span>
      </div>

      <EntityDetailVotesModal
        isOpen={votesModal !== null}
        initialTab={votesModal ?? "upvotes"}
        onClose={() => setVotesModal(null)}
        upVoters={[
          { id: "ana", displayName: "Ana Torres" },
          { id: "bruno", displayName: "Bruno Díaz" },
          { id: "carla", displayName: "Carla Ruiz" },
          { id: "diego", displayName: "Diego Paz" },
        ].slice(0, upVotes)}
        downVoters={[{ id: "elena", displayName: "Elena Gómez" }].slice(0, downVotes)}
        title="Votos del elemento"
        upVotesTabLabel={`A favor (${upVotes})`}
        downVotesTabLabel={`En contra (${downVotes})`}
        emptyUpVotesMessage="Todavía no hay votos a favor."
        emptyDownVotesMessage="Todavía no hay votos en contra."
        closeLabel="Cerrar"
      />
      <Section title="Referencias" description="Fila de propiedad lateral, iconos y acciones usadas en los bloques de detalle.">
        <div className="max-w-md space-y-2">
          <SidebarPropertyListItem icon={UserOutline} label="Responsable">
            <Avatar size="xs" alt="Ana Torres" fallback="AT" />
            <span className="text-body-xs-medium text-primary">Ana Torres</span>
          </SidebarPropertyListItem>
          <SidebarPropertyListItem icon={SearchOutline} label="Prioridad">
            <Badge label="Alta" size="sm" variant="warning" />
          </SidebarPropertyListItem>
        </div>
        <div className="flex flex-wrap gap-3 text-secondary">
          <Icon icon={SearchOutline} />
          <Icon icon={LinkOutline} />
          <Icon icon={EditOutline} />
          <Icon icon={CopyOutline} />
        </div>
      </Section>
    </div>
  );
}

export const ActividadYComentarios: Story = {
  name: "Actividad y comentarios",
  render: () => <ActivityDemo />,
};

export const DetalleDeEntidad: Story = {
  name: "Detalle de entidad",
  render: () => <EntityDetailDemo />,
};
