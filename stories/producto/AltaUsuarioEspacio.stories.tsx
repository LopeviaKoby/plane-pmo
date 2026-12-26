import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ArrowNarrowLeftOutline, AtOutline, TickCircleFilled } from "@makeplane/propel/icons";
import { Button } from "@makeplane/propel/components/button";
import { InputField } from "@makeplane/propel/components/input-field";
import { OAuthOptions, PasswordInput, PasswordStrengthIndicator } from "@plane/blocks/auth";
import { Card } from "@plane/blocks/card";
import { PlaneLockup, PlaneLogo } from "@plane/blocks/icons";
import { MemberSelect } from "@plane/blocks/property-select";
import type { MemberOption } from "@plane/blocks/property-select";
import { AuthFooter } from "@/components/auth-screens/footer";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Producto/Alta de usuario y espacio de trabajo",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Composición de los flujos de alta con componentes reales de Plane: `@plane/blocks/auth`, `@plane/blocks/property-select`, primitivos de Propel y el pie de marcas real de `apps/web/components/auth-screens/footer`. No usa stores, router ni servicios de red.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6">
      <PlaneLockup width={100} height={22} className="text-primary" />
      <div className="rounded-lg border border-subtle bg-surface-1 p-6">{children}</div>
    </div>
  );
}

function ProviderOptions() {
  return (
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
  );
}

function SignUpDemo() {
  const [step, setStep] = useState<"email" | "password" | "done">("email");
  const [email, setEmail] = useState("ana@plane.so");
  const [password, setPassword] = useState("Plane2026!segura");
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  if (step === "done") {
    return (
      <AuthShell>
        <div className="space-y-4 text-center">
          <div className="mx-auto grid size-10 place-items-center rounded-full bg-success-subtle text-success-primary">
            <TickCircleFilled className="size-5" />
          </div>
          <div className="space-y-1">
            <h2 className="text-h5-semibold text-primary">Cuenta creada</h2>
            <p className="text-body-xs-regular text-secondary">
              Te enviamos un enlace de verificación a <strong>{email}</strong>.
            </p>
          </div>
          <Button stretch="auto" label="Cambiar de correo" variant="secondary" size="md" onClick={() => setStep("email")} />
        </div>
      </AuthShell>
    );
  }

  return (
    <AuthShell>
      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-h5-semibold text-primary">
            {step === "email" ? "Crea tu cuenta en Plane" : "Crea tu contraseña"}
          </h2>
          <p className="text-body-xs-regular text-secondary">
            {step === "email" ? "Empieza a planificar proyectos con tu equipo." : `Configura el acceso para ${email}.`}
          </p>
        </div>

        {step === "email" ? (
          <>
            <ProviderOptions />
            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault();
                if (emailIsValid) setStep("password");
              }}
            >
              <InputField
                size="2xl"
                orientation="vertical"
                label="Correo electrónico"
                type="email"
                placeholder="tu@empresa.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                startIcon={<AtOutline className="size-4 text-tertiary" />}
                error={email.length > 0 && !emailIsValid ? "Introduce un correo válido." : undefined}
              />
              <Button
                label="Continuar con correo"
                variant="primary"
                size="lg"
                stretch="full"
                type="submit"
                disabled={!emailIsValid}
              />
            </form>
            <p className="text-center text-body-xs-regular text-tertiary">
              ¿Ya tienes cuenta? <span className="font-medium text-accent-primary">Inicia sesión</span>
            </p>
          </>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              setStep("done");
            }}
          >
            <PasswordInput
              id="storybook-sign-up-password"
              label="Contraseña"
              value={password}
              onChange={setPassword}
              autoComplete="new-password"
            />
            <PasswordStrengthIndicator password={password} showCriteria isFocused />
            <Button label="Crear cuenta" variant="primary" size="lg" stretch="full" type="submit" />
            <Button
              label="Usar otro correo"
              variant="ghost"
              size="md"
              stretch="full"
              icon={<ArrowNarrowLeftOutline className="size-4" />}
              onClick={() => setStep("email")}
            />
          </form>
        )}
      </div>
    </AuthShell>
  );
}

function SignInDemo() {
  const [email, setEmail] = useState("ana@plane.so");
  const [password, setPassword] = useState("Plane2026!segura");

  return (
    <AuthShell>
      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="text-h5-semibold text-primary">Bienvenido de nuevo</h2>
          <p className="text-body-xs-regular text-secondary">Inicia sesión para continuar en tu espacio de trabajo.</p>
        </div>
        <ProviderOptions />
        <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
          <InputField
            size="2xl"
            orientation="vertical"
            label="Correo electrónico"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            startIcon={<AtOutline className="size-4 text-tertiary" />}
          />
          <div className="space-y-1">
            <PasswordInput
              id="storybook-sign-in-password"
              label="Contraseña"
              value={password}
              onChange={setPassword}
              autoComplete="current-password"
            />
            <div className="text-right">
              <button type="button" className="text-caption-sm-medium text-accent-primary hover:underline">
                ¿Olvidaste tu contraseña?
              </button>
            </div>
          </div>
          <Button label="Iniciar sesión" variant="primary" size="lg" stretch="full" type="submit" />
        </form>
      </div>
    </AuthShell>
  );
}

const INVITE_CANDIDATES: MemberOption[] = [
  { id: "ana", display_name: "Ana Torres" },
  { id: "bruno", display_name: "Bruno Díaz" },
  { id: "carla", display_name: "Carla Ruiz" },
  { id: "diego", display_name: "Diego Paz" },
];

function WorkspaceSetupDemo() {
  const [name, setName] = useState("Equipo de producto");
  const [slug, setSlug] = useState("equipo-producto");
  const [invitees, setInvitees] = useState<MemberOption[]>([INVITE_CANDIDATES[0], INVITE_CANDIDATES[2]]);
  const previewIdentifiers = useMemo(() => invitees.map((member) => member.display_name.split(" ")[0]), [invitees]);

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-8 md:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="space-y-6">
        <div className="space-y-1">
          <p className="text-caption-sm-medium tracking-wide text-tertiary uppercase">Nuevo espacio de trabajo</p>
          <h2 className="text-h4-semibold text-primary">Datos del espacio</h2>
          <p className="text-body-xs-regular text-secondary">
            Configura el nombre, la URL y las personas que colaborarán.
          </p>
        </div>
        <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
          <InputField
            size="2xl"
            orientation="vertical"
            label="Nombre del espacio"
            value={name}
            onChange={(event) => setName(event.target.value)}
            hint="Visible para todos los miembros."
          />
          <InputField
            size="2xl"
            orientation="vertical"
            label="Dirección web"
            value={slug}
            onChange={(event) => setSlug(event.target.value.toLowerCase().replace(/[^a-z0-9-]/g, "-"))}
            startIcon={<span className="font-mono pl-2 text-caption-sm-regular text-tertiary">plane.so/</span>}
            hint="Solo minúsculas, números y guiones."
          />
          <div className="space-y-2">
            <p className="text-body-xs-medium text-primary">Invitar miembros</p>
            <MemberSelect
              multiple
              getValues={() => Promise.resolve({ results: INVITE_CANDIDATES, next_page_results: false })}
              value={invitees}
              onChange={(ids) => setInvitees(INVITE_CANDIDATES.filter((member) => ids.includes(member.id)))}
              variant="avatar-group-md"
              placeholder="Añade personas al espacio"
            />
            <p className="text-caption-sm-regular text-tertiary">
              Seleccionados: {previewIdentifiers.length > 0 ? previewIdentifiers.join(", ") : "ninguno"}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button stretch="auto" label="Crear espacio de trabajo" variant="primary" size="lg" type="submit" />
            <Button stretch="auto" label="Cancelar" variant="secondary" size="lg" />
          </div>
        </form>
      </div>
      <aside className="space-y-4">
        <p className="text-caption-sm-medium text-tertiary">Vista previa</p>
        <Card variant="with-shadow" spacing="lg" className="space-y-4">
          <div className="flex size-10 items-center justify-center rounded-md bg-accent-subtle text-accent-primary">
            <PlaneLogo width={22} height={22} />
          </div>
          <div className="space-y-1">
            <p className="text-body-sm-semibold text-primary">{name || "Sin nombre"}</p>
            <p className="font-mono text-caption-sm-regular text-tertiary">plane.so/{slug || "espacio"}</p>
          </div>
          <div className="border-t border-subtle pt-3">
            <p className="text-caption-sm-regular text-secondary">
              {invitees.length === 0
                ? "Sin invitaciones todavía"
                : `${invitees.length} ${invitees.length === 1 ? "invitación" : "invitaciones"}`}
            </p>
          </div>
        </Card>
      </aside>
    </div>
  );
}

export const AltaDeUsuario: Story = {
  name: "Alta de usuario",
  render: () => (
    <div className="max-w-5xl space-y-10">
      <div className="grid gap-8 lg:grid-cols-2">
        <Section title="Crear cuenta" description="Flujo de dos pasos: correo y creación de contraseña con fortaleza.">
          <SignUpDemo />
        </Section>
        <Section title="Iniciar sesión" description="Acceso con proveedores, correo y contraseña.">
          <SignInDemo />
        </Section>
      </div>
      <Section
        title="Pie de marcas del alta"
        description="Componente real `AuthFooter` importado desde `apps/web/components/auth-screens/footer`."
      >
        <Surface className="max-w-lg">
          <AuthFooter />
        </Surface>
      </Section>
    </div>
  ),
};

export const AltaDeEspacioDeTrabajo: Story = {
  name: "Alta de espacio de trabajo",
  render: () => (
    <div className="max-w-5xl">
      <Surface className="p-6 md:p-8">
        <WorkspaceSetupDemo />
      </Surface>
    </div>
  ),
};
