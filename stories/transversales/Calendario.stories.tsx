import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Calendar } from "@makeplane/propel/components/calendar";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/06 Datos y selección",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Calendario base de Plane basado en el componente `Calendar` de Propel sobre react-day-picker. Selección individual y por rangos, límites, meses y años; los selectores compuestos `DateSelect` y `DateRangeSelect` se muestran en Propiedades de trabajo.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const TODAY = new Date(2026, 11, 25);
const DECEMBER_2026 = new Date(2026, 11, 1);

function formatDate(date: Date | undefined): string {
  if (!date) return "—";
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function SingleCalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 18));
  return (
    <div className="space-y-2">
      <Calendar
        mode="single"
        selected={date}
        defaultMonth={DECEMBER_2026}
        onSelect={(next) => setDate(next)}
        showOutsideDays
        today={TODAY}
        disabled={[{ before: new Date(2026, 11, 4) }, { after: new Date(2027, 2, 15) }]}
        aria-label="Calendario de fecha individual"
      />
      <p className="text-caption-sm-regular text-tertiary">Selección: {formatDate(date)}</p>
    </div>
  );
}

function RangeCalendarDemo() {
  const [range, setRange] = useState<{ from: Date | undefined; to: Date | undefined }>({
    from: new Date(2026, 11, 3),
    to: new Date(2026, 11, 12),
  });
  return (
    <div className="space-y-2">
      <Calendar
        mode="range"
        selected={range}
        defaultMonth={DECEMBER_2026}
        onSelect={(next) => setRange({ from: next?.from, to: next?.to })}
        showOutsideDays
        today={TODAY}
        aria-label="Calendario de rango"
      />
      <p className="text-caption-sm-regular text-tertiary">
        Rango: {formatDate(range.from)} – {formatDate(range.to)}
      </p>
    </div>
  );
}

function BoundedCalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date(2026, 11, 10));
  return (
    <div className="space-y-2">
      <Calendar
        mode="single"
        selected={date}
        defaultMonth={DECEMBER_2026}
        onSelect={(next) => setDate(next)}
        showOutsideDays
        today={TODAY}
        disabled={[{ dayOfWeek: [0, 6] }, new Date(2026, 11, 24), new Date(2026, 11, 25)]}
        aria-label="Calendario con días deshabilitados"
      />
      <p className="text-caption-sm-regular text-tertiary">Día laborable: {formatDate(date)}</p>
    </div>
  );
}

export const Calendario: Story = {
  name: "Calendario",
  render: () => (
    <div className="max-w-5xl space-y-8">
      <Section
        title="Selección individual y rango"
        description="Cuadrícula base de Propel; la selección individual y el rango mantienen estado local."
      >
        <Surface>
          <div className="flex flex-wrap items-start gap-10">
            <SingleCalendarDemo />
            <RangeCalendarDemo />
          </div>
        </Surface>
      </Section>
      <Section
        title="Límites y día actual"
        description="Fechas mínima/máxima, fines de semana y días puntuales deshabilitados; el día de hoy queda señalado."
      >
        <Surface>
          <div className="flex flex-wrap items-start gap-10">
            <BoundedCalendarDemo />
            <div className="space-y-2">
              <Calendar mode="single" defaultMonth={DECEMBER_2026} showOutsideDays today={TODAY} aria-label="Calendario sin selección" />
              <p className="text-caption-sm-regular text-tertiary">Sin selección inicial.</p>
            </div>
            <div className="space-y-2">
              <Calendar defaultView="months" defaultMonth={DECEMBER_2026} today={TODAY} aria-label="Vista de meses" />
              <p className="text-caption-sm-regular text-tertiary">Vista de meses.</p>
            </div>
            <div className="space-y-2">
              <Calendar defaultView="years" defaultMonth={DECEMBER_2026} today={TODAY} aria-label="Vista de años" />
              <p className="text-caption-sm-regular text-tertiary">Vista de años.</p>
            </div>
          </div>
        </Surface>
      </Section>
    </div>
  ),
};
