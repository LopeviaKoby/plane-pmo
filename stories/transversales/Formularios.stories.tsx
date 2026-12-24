import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AtOutline, HideOutline, LockOutline, MailOutline, SearchOutline, UserOutline } from "@makeplane/propel/icons";
import { InputField } from "@makeplane/propel/components/input-field";
import { CheckboxField } from "@makeplane/propel/components/checkbox-field";
import { SwitchField } from "@makeplane/propel/components/switch-field";
import { OAuthOptions, PasswordInput, PasswordStrengthIndicator } from "@plane/blocks/auth";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/02 Formularios",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Campos de texto, contraseña, selección y acceso con proveedores. `InputField`, `CheckboxField` y `SwitchField` provienen de `@makeplane/propel`; `PasswordInput`, `PasswordStrengthIndicator` y `OAuthOptions` de `@plane/blocks/auth`.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function PasswordStrengthDemo({ initial }: { initial: string }) {
  const [password, setPassword] = useState(initial);
  return (
    <div className="w-full max-w-sm space-y-4">
      <PasswordInput
        id="storybook-password"
        label="Contraseña"
        value={password}
        onChange={setPassword}
        autoComplete="new-password"
      />
      <PasswordStrengthIndicator password={password} showCriteria isFocused />
    </div>
  );
}

function SelectionDemo() {
  const [checked, setChecked] = useState(true);
  const [enabled, setEnabled] = useState(true);
  const [digest, setDigest] = useState(false);

  return (
    <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
      <CheckboxField
        name="storybook-terms"
        label="Aceptar términos del espacio de trabajo"
        description="Aplica a todos los miembros nuevos."
        size="lg"
        checked={checked}
        onCheckedChange={(value) => setChecked(value === true)}
      />
      <SwitchField
        name="storybook-notifications"
        label="Notificaciones por correo"
        description="Resumen diario de actividad."
        size="md"
        switchSize="md"
        checked={enabled}
        onCheckedChange={setEnabled}
      />
      <SwitchField
        name="storybook-digest"
        label="Resumen semanal"
        hint="Se envía los lunes."
        size="md"
        switchSize="md"
        checked={digest}
        onCheckedChange={setDigest}
      />
    </div>
  );
}

export const CamposDeTexto: Story = {
  name: "Campos de texto",
  render: () => (
    <div className="max-w-3xl space-y-8">
      <Section title="InputField · apilado" description="Etiqueta arriba, ayuda y error debajo del control.">
        <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
          <InputField
            size="xl"
            orientation="vertical"
            label="Correo de trabajo"
            placeholder="nombre@empresa.com"
            type="email"
            startIcon={<AtOutline className="size-4 text-tertiary" />}
            hint="Lo usamos para invitaciones al espacio de trabajo."
          />
          <InputField
            size="xl"
            orientation="vertical"
            label="Nombre del proyecto"
            placeholder="Ej. Renovación web"
            startIcon={<SearchOutline className="size-4 text-tertiary" />}
          />
          <InputField
            size="xl"
            orientation="vertical"
            label="Clave de acceso"
            type="password"
            defaultValue="secreto"
            endIcon={<HideOutline className="size-4 text-tertiary" />}
          />
          <InputField
            size="xl"
            orientation="vertical"
            label="Identificador"
            placeholder="mi-proyecto"
            required
            startIcon={<UserOutline className="size-4 text-tertiary" />}
            error="Este identificador ya está en uso."
          />
        </div>
      </Section>
      <Section title="InputField · tamaños y estados">
        <div className="grid max-w-2xl gap-4 sm:grid-cols-3">
          <InputField size="lg" orientation="vertical" label="Grande" placeholder="lg" />
          <InputField size="xl" orientation="vertical" label="Extra grande" placeholder="xl" />
          <InputField size="2xl" orientation="vertical" label="Doble extra" placeholder="2xl" />
          <InputField size="lg" orientation="horizontal" label="Horizontal" placeholder="Etiqueta al lado" />
          <InputField size="lg" orientation="vertical" label="Deshabilitado" value="Solo lectura" disabled />
          <InputField
            size="lg"
            orientation="vertical"
            label="Con icono final"
            placeholder="Buscar"
            endIcon={<LockOutline className="size-4 text-tertiary" />}
          />
        </div>
      </Section>
    </div>
  ),
};

export const ContrasenaYFortaleza: Story = {
  name: "Contraseña y fortaleza",
  render: () => (
    <div className="max-w-4xl space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <Surface>
          <PasswordStrengthDemo initial="abc" />
        </Surface>
        <Surface>
          <PasswordStrengthDemo initial="Plane2026" />
        </Surface>
        <Surface>
          <PasswordStrengthDemo initial="Plane2026!segura" />
        </Surface>
      </div>
      <Section
        title="PasswordInput · error"
        description="El bloque real de contraseña con estado inválido y sin botón de visibilidad."
      >
        <div className="max-w-sm">
          <PasswordInput
            id="storybook-password-error"
            label="Contraseña actual"
            value=""
            onChange={() => {}}
            error
            showToggle={false}
            placeholder="Ingresa tu contraseña"
          />
        </div>
      </Section>
    </div>
  ),
};

export const Seleccion: Story = {
  name: "Selección",
  render: () => (
    <div className="max-w-3xl space-y-8">
      <Section
        title="CheckboxField y SwitchField"
        description="Controles reales de Propel con etiqueta, descripción y ayuda."
      >
        <SelectionDemo />
      </Section>
      <Section title="Campos de acceso" description="Variantes de PasswordInput usadas en formularios de cuenta.">
        <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
          <InputField
            size="2xl"
            orientation="vertical"
            label="Correo electrónico"
            placeholder="tu@empresa.com"
            startIcon={<MailOutline className="size-4 text-tertiary" />}
          />
          <PasswordInput
            id="storybook-signup-password"
            label="Nueva contraseña"
            value="Plane2026!segura"
            onChange={() => {}}
            autoComplete="new-password"
          />
        </div>
      </Section>
    </div>
  ),
};

export const AccesoConProveedores: Story = {
  name: "Acceso con proveedores",
  render: () => (
    <div className="max-w-3xl space-y-8">
      <Section title="OAuthOptions · lista vertical" description="Botones de proveedor con divisor «or».">
        <div className="max-w-sm">
          <OAuthOptions
            options={[
              {
                id: "google",
                text: "Continuar con Google",
                icon: (
                  <span className="grid size-5 place-items-center rounded-full border border-subtle bg-on-color text-body-sm-semibold text-[#4285F4]">
                    G
                  </span>
                ),
                onClick: () => {},
              },
              {
                id: "github",
                text: "Continuar con GitHub",
                icon: (
                  <span className="grid size-5 place-items-center rounded-full bg-inverse text-caption-sm-medium text-on-color">
                    GH
                  </span>
                ),
                onClick: () => {},
              },
            ]}
          />
        </div>
      </Section>
      <Section title="OAuthOptions · compacto" description="Sin texto, solo iconos; útil cuando hay poco espacio.">
        <OAuthOptions
          compact
          showDivider={false}
          options={[
            {
              id: "google",
              text: "Google",
              icon: <span className="text-body-sm-semibold text-accent-primary">G</span>,
              onClick: () => {},
            },
            {
              id: "github",
              text: "GitHub",
              icon: <span className="text-body-sm-semibold text-primary">GH</span>,
              onClick: () => {},
            },
            {
              id: "disabled",
              text: "Deshabilitado",
              icon: <span className="text-body-sm-semibold text-disabled">X</span>,
              onClick: () => {},
              enabled: false,
            },
          ]}
        />
      </Section>
    </div>
  ),
};
