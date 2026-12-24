import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmojiPicker, LUCIDE_ICONS_LIST, MATERIAL_ICONS_LIST, Logo } from "@plane/blocks/emoji-icon-picker";
import type { ChangeHandlerPayload } from "@plane/blocks/emoji-icon-picker";
import {
  EmojiReaction,
  EmojiReactionButton,
  EmojiReactionGroup,
  EmojiReactionPicker,
} from "@plane/blocks/emoji-reaction";
import type { EmojiReactionType } from "@plane/blocks/emoji-reaction";
import {
  AccentureLogo,
  BlockedIcon,
  BlockerIcon,
  CalendarAfterIcon,
  CalendarBeforeIcon,
  CycleGroupIcon,
  DolbyLogo,
  FavoriteFolderIcon,
  IntakeStateGroupIcon,
  LabelPropertyIcon,
  LayerStackIcon,
  ModuleStatusIcon,
  PlaneLockup,
  PlaneLogo,
  PriorityIcon,
  SansSerifIcon,
  SerifIcon,
  SonyLogo,
  StateGroupIcon,
  ZerodhaLogo,
} from "@plane/blocks/icons";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/07 Selector de emojis e iconos",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Selector de emoji e icono de `@plane/blocks/emoji-icon-picker`, reacciones de `@plane/blocks/emoji-reaction` e iconografía de dominio de `@plane/blocks/icons`.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function EmojiPickerDemo({
  initialOpen = false,
  iconType = "lucide",
  showEmojiTab = true,
  label = "Elegir emoji o icono",
}: {
  initialOpen?: boolean;
  iconType?: "material" | "lucide";
  showEmojiTab?: boolean;
  label?: string;
}) {
  const [open, setOpen] = useState(initialOpen);
  const [value, setValue] = useState<ChangeHandlerPayload | null>(null);

  return (
    <div className="flex flex-col gap-3">
      <EmojiPicker
        isOpen={open}
        handleToggle={setOpen}
        onChange={setValue}
        iconType={iconType}
        showEmojiTab={showEmojiTab}
        label={
          <span className="inline-flex h-8 items-center gap-2 rounded-md border border-subtle bg-layer-1 px-3 text-body-xs-medium text-primary hover:bg-layer-1-hover">
            {label}
          </span>
        }
      />
      <code className="font-mono max-w-72 truncate rounded-md bg-layer-1 px-2 py-1 text-caption-sm-regular text-tertiary">
        {value ? JSON.stringify(value) : "Sin selección"}
      </code>
    </div>
  );
}

function ReactionsDemo() {
  const [reactions, setReactions] = useState<EmojiReactionType[]>([
    { emoji: "👍", count: 4, reacted: true, users: ["Ana", "Bruno", "Carla", "Diego"] },
    { emoji: "🎉", count: 2, reacted: false, users: ["Elena", "Ana"] },
    { emoji: "👀", count: 1, reacted: false, users: ["Bruno"] },
  ]);
  const [pickerOpen, setPickerOpen] = useState(false);

  const toggleReaction = (emoji: string) => {
    setReactions((current) => {
      const existing = current.find((reaction) => reaction.emoji === emoji);
      if (!existing) {
        return [...current, { emoji, count: 1, reacted: true, users: ["Tú"] }];
      }
      const nextCount = existing.count + (existing.reacted ? -1 : 1);
      if (nextCount <= 0) return current.filter((reaction) => reaction.emoji !== emoji);
      return current.map((reaction) =>
        reaction.emoji === emoji
          ? {
              ...reaction,
              count: nextCount,
              reacted: !reaction.reacted,
              users: reaction.reacted
                ? (reaction.users ?? []).filter((user) => user !== "Tú")
                : [...(reaction.users ?? []), "Tú"],
            }
          : reaction
      );
    });
  };

  return (
    <div className="flex flex-wrap items-start gap-4">
      <EmojiReactionGroup
        reactions={reactions}
        onReactionClick={toggleReaction}
        showAddButton
        onAddReaction={() => setPickerOpen(true)}
      />
      <div className="flex items-center gap-2">
        <EmojiReaction emoji="🔥" count={3} onReactionClick={toggleReaction} />
        <EmojiReactionButton onAddReaction={() => setPickerOpen(true)} />
      </div>
      <EmojiReactionPicker
        isOpen={pickerOpen}
        handleToggle={setPickerOpen}
        label={
          <span className="inline-flex h-8 items-center rounded-md border border-subtle bg-layer-1 px-3 text-body-xs-medium text-secondary hover:bg-layer-1-hover">
            Abrir selector de reacción
          </span>
        }
        onChange={(emoji) => {
          toggleReaction(emoji);
          setPickerOpen(false);
        }}
      />
    </div>
  );
}

export const SelectorDeEmojis: Story = {
  name: "Selector de emojis e iconos",
  render: () => (
    <div className="max-w-5xl space-y-8">
      <Section
        title="EmojiPicker"
        description={`Catálogo local de Plane: ${LUCIDE_ICONS_LIST.length} iconos Lucide y ${MATERIAL_ICONS_LIST.length} iconos Material Symbols Rounded.`}
      >
        <Surface>
          <div className="flex flex-wrap items-start gap-10">
            <EmojiPickerDemo />
            <EmojiPickerDemo label="Abrir selector (Lucide)" initialOpen />
            <EmojiPickerDemo label="Solo iconos Material" iconType="material" showEmojiTab={false} />
          </div>
        </Surface>
      </Section>
      <Section
        title="EmojiReactionGroup y EmojiReactionPicker"
        description="Reacciones interactivas con contador y selector de emoji."
      >
        <Surface>
          <ReactionsDemo />
        </Surface>
      </Section>
      <Section title="Logo" description="Representación de logo de proyecto o entidad con emoji o icono.">
        <Surface>
          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <Logo logo={{ in_use: "emoji", emoji: { value: "🚀" } }} size={24} />
              <span className="text-caption-sm-regular text-secondary">Emoji</span>
            </div>
            <div className="flex items-center gap-3">
              <Logo logo={{ in_use: "icon", icon: { name: "Rocket", color: "#5e6ad2" } }} size={24} type="lucide" />
              <span className="text-caption-sm-regular text-secondary">Icono Lucide</span>
            </div>
            <div className="flex items-center gap-3">
              <Logo
                logo={{ in_use: "icon", icon: { name: "rocket_launch", color: "#02b55c" } }}
                size={24}
                type="material"
              />
              <span className="text-caption-sm-regular text-secondary">Icono Material</span>
            </div>
            <div className="flex items-center gap-3">
              <Logo logo={undefined} size={24} />
              <span className="text-caption-sm-regular text-secondary">Placeholder</span>
            </div>
          </div>
        </Surface>
      </Section>
    </div>
  ),
};

export const IconografiaDeProducto: Story = {
  name: "Iconografía de producto",
  render: () => (
    <div className="max-w-5xl space-y-8">
      <Section title="Marca" description="Logotipos y marcas de Plane.">
        <Surface>
          <div className="flex flex-wrap items-center gap-8 text-primary">
            <PlaneLogo width={32} height={32} />
            <PlaneLockup width={120} height={28} />
            <ZerodhaLogo className="h-7 w-24" />
            <SonyLogo className="h-7 w-16" />
            <DolbyLogo className="h-7 w-16" />
            <AccentureLogo className="h-7 w-24" />
          </div>
        </Surface>
      </Section>
      <Section title="Prioridades y estados" description="Iconos de estado de trabajo, módulo, ciclo y entrada.">
        <Surface className="space-y-6">
          <div className="flex flex-wrap items-center gap-4">
            {(["urgent", "high", "medium", "low", "none"] as const).map((priority) => (
              <div key={priority} className="flex items-center gap-2">
                <PriorityIcon priority={priority} className="size-4" />
                <span className="text-caption-sm-regular text-secondary">{priority}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {(["backlog", "unstarted", "started", "completed", "cancelled"] as const).map((stateGroup) => (
              <div key={stateGroup} className="flex items-center gap-2">
                <StateGroupIcon stateGroup={stateGroup} size="md" />
                <span className="text-caption-sm-regular text-secondary">{stateGroup}</span>
              </div>
            ))}
            <div className="flex items-center gap-2">
              <IntakeStateGroupIcon stateGroup="triage" size="md" />
              <span className="text-caption-sm-regular text-secondary">triage</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {(["backlog", "planned", "in-progress", "paused", "completed", "cancelled"] as const).map((status) => (
              <div key={status} className="flex items-center gap-2">
                <ModuleStatusIcon status={status} className="size-4" />
                <span className="text-caption-sm-regular text-secondary">{status}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {(["current", "upcoming", "completed", "draft"] as const).map((cycleGroup) => (
              <div key={cycleGroup} className="flex items-center gap-2">
                <CycleGroupIcon cycleGroup={cycleGroup} className="size-4" />
                <span className="text-caption-sm-regular text-secondary">{cycleGroup}</span>
              </div>
            ))}
          </div>
        </Surface>
      </Section>
      <Section title="Iconos de propiedades y utilidades" description="Glifos auxiliares de la biblioteca de bloques.">
        <Surface>
          <div className="flex flex-wrap items-center gap-8 text-primary">
            <LabelPropertyIcon className="size-4" />
            <LayerStackIcon className="size-4" />
            <FavoriteFolderIcon className="size-4" />
            <BlockedIcon className="size-4" />
            <BlockerIcon className="size-4" />
            <CalendarBeforeIcon className="size-4" />
            <CalendarAfterIcon className="size-4" />
            <SansSerifIcon className="size-4" />
            <SerifIcon className="size-4" />
          </div>
        </Surface>
      </Section>
    </div>
  ),
};
