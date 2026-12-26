import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Field as BaseField } from "@base-ui/react/field";
import {
  AddOutline,
  AtOutline,
  CalendarOutline,
  CloseOutline,
  HideOutline,
  LockOutline,
  MailOutline,
  SearchOutline,
  UserOutline,
} from "@makeplane/propel/icons";
import { InputField } from "@makeplane/propel/components/input-field";
import { Input, InputGroup } from "@makeplane/propel/components/input";
import { TextAreaField } from "@makeplane/propel/components/text-area-field";
import { TextArea } from "@makeplane/propel/components/text-area";
import { ExpandableSearch } from "@makeplane/propel/components/expandable-search";
import { Field, FieldDescription, FieldError, FieldLabel } from "@makeplane/propel/components/field";
import { Checkbox } from "@makeplane/propel/components/checkbox";
import { CheckboxField } from "@makeplane/propel/components/checkbox-field";
import { Switch } from "@makeplane/propel/components/switch";
import { SwitchField } from "@makeplane/propel/components/switch-field";
import { RadioGroup } from "@makeplane/propel/components/radio";
import { RadioGroupFieldOption } from "@makeplane/propel/components/radio-group-field";
import { Toggle } from "@makeplane/propel/components/toggle";
import { Select, SelectContent, SelectItem, SelectList, SelectTrigger } from "@makeplane/propel/components/select";
import { SelectField } from "@makeplane/propel/components/select-field";
import { Icon } from "@makeplane/propel/components/icon";
import { Button } from "@makeplane/propel/components/button";
import { OAuthOptions, PasswordInput, PasswordStrengthIndicator } from "@plane/blocks/auth";
import { SettingsBoxedControlItem } from "@/components/settings/boxed-control-item";
import { SettingsControlItem } from "@/components/settings/control-item";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Transversales/02 Formularios",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Campos de texto, búsqueda, áreas de texto, validación, contraseña, fortaleza, selección y acceso con proveedores. `InputField`, `Input`, `TextAreaField`, `CheckboxField`, `SwitchField`, `RadioGroupField`, `Toggle`, `Select`, `SelectField` y `Field` son primitivos de Propel sobre Base UI; `PasswordInput`, `PasswordStrengthIndicator` y `OAuthOptions` son bloques de autenticación.",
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
  const [priority, setPriority] = useState("medium");
  const [showArchived, setShowArchived] = useState(false);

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
      <Field>
        <RadioGroup
          density="comfortable"
          aria-label="Prioridad de la tarea"
          value={priority}
          onValueChange={(value) => setPriority(value ?? "medium")}
        >
          <RadioGroupFieldOption size="md" value="high" label="Alta" description="Requiere atención inmediata." />
          <RadioGroupFieldOption size="md" value="medium" label="Media" description="Orden habitual del ciclo." />
          <RadioGroupFieldOption size="md" value="low" label="Baja" description="Puede esperar al siguiente ciclo." />
        </RadioGroup>
      </Field>
      <div className="flex flex-col gap-3">
        <Toggle
          size="sm"
          label="Solo tareas activas"
          pressed={showArchived}
          onPressedChange={setShowArchived}
        />
        <span className="text-caption-sm-regular text-tertiary">
          Filtro: {showArchived ? "activo" : "inactivo"} · Prioridad: {priority}
        </span>
      </div>
    </div>
  );
}

function TextFieldsDemo() {
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("portal");
  const [issueTitle, setIssueTitle] = useState("Preparar entrega del sprint");
  return (
    <div className="max-w-4xl space-y-8">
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
      <Section title="Input e InputGroup (Propel)" description="Entrada base y grupo con icono, prefijo y limpieza.">
        <div className="grid max-w-2xl gap-4">
          <InputGroup size="md">
            <Icon icon={SearchOutline} size="md" tint="placeholder" />
            <Input
              type="text"
              size="md"
              aria-label="Buscar en el espacio"
              placeholder="Buscar en el espacio"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query !== "" ? (
              <Button stretch="auto"
                variant="ghost"
                size="xs"
                label="Limpiar búsqueda"
                icon={<CloseOutline className="size-3.5" />}
                onClick={() => setQuery("")}
              />
            ) : null}
          </InputGroup>
          <InputGroup size="xl">
            <span className="pl-2 font-mono text-caption-sm-regular text-tertiary">plane.so/</span>
            <Input size="xl" aria-label="Dirección del espacio" defaultValue="equipo-producto" />
          </InputGroup>
          <Input size="lg" aria-label="Entrada simple" placeholder="Entrada sin grupo" />
          <Input size="2xl" aria-label="Entrada deshabilitada" defaultValue="Solo lectura" disabled />
        </div>
      </Section>
      <Section title="ExpandableSearch" description="Búsqueda que se expande al enfocar y se limpia con el control accesible.">
        <div className="flex flex-wrap items-center gap-4">
          <ExpandableSearch
            size="md"
            aria-label="Buscar miembros"
            clearLabel="Limpiar búsqueda"
            placeholder="Buscar miembros…"
            value={search}
            onValueChange={setSearch}
          />
          <span className="text-caption-sm-regular text-tertiary">Consulta: {search || "vacía"}</span>
          <ExpandableSearch
            size="md"
            aria-label="Búsqueda pequeña"
            clearLabel="Limpiar"
            placeholder="Buscar…"
            defaultExpanded
          />
        </div>
      </Section>
      <Section title="TextAreaField y TextArea" description="Área multilínea con etiqueta, ayuda, error y crecimiento automático.">
        <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
          <TextAreaField
            size="lg"
            label="Descripción"
            placeholder="Describe el contexto del proyecto"
            resize="none"
            autoResize
            maxRows={5}
            value={issueTitle}
            onChange={(event) => setIssueTitle(event.target.value)}
          />
          <TextAreaField size="xl" label="Observaciones" error="Las observaciones son obligatorias." defaultValue="" />
          <TextArea
            size="lg"
            surface="field"
            aria-label="Textarea simple"
            rows={3}
            defaultValue="Contenido sintético de ejemplo"
          />
        </div>
      </Section>
      <Section title="Field (Propel sobre Base UI)" description="Composición de etiqueta, control, descripción y error con asociación automática.">
        <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
          <Field name="issue-email">
            <FieldLabel size="md" inset={false}>
              Correo de notificación
            </FieldLabel>
            <InputGroup size="lg">
              <Icon icon={MailOutline} size="md" tint="placeholder" />
              <Input size="lg" placeholder="equipo@empresa.com" />
            </InputGroup>
            <FieldDescription size="md">Recibirá el resumen cuando cambie el estado.</FieldDescription>
          </Field>
          <Field name="issue-slug" invalid>
            <FieldLabel size="md" inset={false} required>
              Identificador
            </FieldLabel>
            <InputGroup size="lg">
              <Icon icon={UserOutline} size="md" tint="placeholder" />
              <Input size="lg" defaultValue="mi-proyecto" aria-invalid />
            </InputGroup>
            <FieldError size="md">Este identificador ya está en uso.</FieldError>
          </Field>
        </div>
      </Section>
    </div>
  );
}

function SelectionFieldsDemo() {
  const [checked, setChecked] = useState(true);
  const [selectValue, setSelectValue] = useState("in-progress");
  const [fieldValue, setFieldValue] = useState("medium");
  const [notify, setNotify] = useState(true);

  const options = [
    { value: "backlog", label: "Backlog" },
    { value: "todo", label: "Por hacer" },
    { value: "in-progress", label: "En curso" },
    { value: "done", label: "Hecho" },
  ];

  return (
    <div className="max-w-4xl space-y-8">
      <Section title="CheckboxField y SwitchField" description="Controles reales de Propel con etiqueta, descripción y ayuda.">
        <SelectionDemo />
      </Section>
      <Section title="Checkbox y Switch primitivos" description="Base UI gestiona el estado; las variantes de tamaño cambian pista e indicador.">
        <Surface className="space-y-4">
          <div className="flex flex-wrap items-center gap-6">
            <Checkbox label="Aceptar avisos" defaultChecked />
            <Checkbox label="Selección parcial" indeterminate defaultChecked />
            <span className="inline-flex items-center gap-2 text-body-xs-regular text-primary">
              <Switch size="sm" defaultChecked aria-label="Interruptor pequeño" />
              Pequeño
            </span>
            <span className="inline-flex items-center gap-2 text-body-xs-regular text-primary">
              <Switch size="md" defaultChecked aria-label="Interruptor mediano" />
              Mediano
            </span>
            <span className="inline-flex items-center gap-2 text-body-xs-regular text-primary">
              <Switch size="lg" defaultChecked aria-label="Interruptor grande" />
              Grande
            </span>
            <span className="inline-flex items-center gap-2 text-body-xs-regular text-primary">
              <Switch size="md" disabled aria-label="Interruptor deshabilitado" />
              Deshabilitado
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Checkbox label="Solo icono de estado" defaultChecked />
            <CheckboxField
              label="Con error de campo"
              error="Revisa esta casilla."
              size="md"
              checked={checked}
              onCheckedChange={(value) => setChecked(value === true)}
            />
          </div>
        </Surface>
      </Section>
      <Section title="RadioGroupField y Radio (Propel)" description="Opciones exclusivas con Base UI Field; flechas, foco y descripción.">
        <Surface>
          <Field>
            <RadioGroup
              density="comfortable"
              aria-label="Prioridad de la tarea"
              value={fieldValue}
              onValueChange={(value) => setFieldValue(value ?? "medium")}
            >
              <RadioGroupFieldOption size="md" value="high" label="Alta" description="Requiere atención inmediata." />
              <RadioGroupFieldOption size="md" value="medium" label="Media" description="Orden habitual del ciclo." />
              <RadioGroupFieldOption size="md" value="low" label="Baja" description="Puede esperar al siguiente ciclo." />
            </RadioGroup>
          </Field>
          <p className="mt-3 text-caption-sm-regular text-tertiary">Seleccionada: {fieldValue}</p>
        </Surface>
      </Section>
      <Section title="Toggle (Propel)" description="Botón de estado persistente para filtros y vistas.">
        <Surface className="space-y-4">
          <div className="flex flex-wrap gap-3">
            <Toggle size="xs" label="Mes" pressed={notify} onPressedChange={setNotify} />
            <Toggle size="sm" label="Semana" pressed={!notify} onPressedChange={(pressed) => setNotify(!pressed)} />
            <Toggle size="md" label="Lista" startIcon={<Icon icon={SearchOutline} />} pressed={notify} onPressedChange={setNotify} />
            <Toggle size="md" label="Deshabilitado" disabled />
          </div>
          <p className="text-caption-sm-regular text-tertiary">Estado del filtro: {notify ? "activo" : "inactivo"}</p>
        </Surface>
      </Section>
      <Section title="Select (Propel)" description="Select compuesto con disparador, lista y opciones; SelectField añade etiqueta y validación.">
        <Surface className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <p className="text-caption-sm-medium text-tertiary">Select</p>
            <Select items={options} value={selectValue} onValueChange={(value) => setSelectValue(value ?? "backlog")}>
              <SelectTrigger variant="secondary" size="lg" placeholder="Selecciona un estado" aria-label="Estado" />
              <SelectContent>
                <SelectList>
                  {options.map((option) => (
                    <SelectItem key={option.value} value={option.value} label={option.label} />
                  ))}
                </SelectList>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <p className="text-caption-sm-medium text-tertiary">SelectField</p>
            <SelectField<string>
              name="expiry"
              aria-label="Fecha de expiración"
              size="lg"
              variant="secondary"
              value="custom"
              options={[
                { value: "never", label: "Nunca expira" },
                { value: "30", label: "30 días" },
                { value: "custom", label: "Fecha personalizada" },
              ]}
              itemToStringLabel={(value) =>
                value === "custom" ? "Fecha personalizada" : value === "30" ? "30 días" : "Nunca expira"
              }
              icon={<Icon icon={CalendarOutline} />}
              placeholder="Selecciona expiración"
              hint="Puedes cambiarlo después."
            />
          </div>
        </Surface>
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
      <Section title="Base UI Field · composición directa" description="Field.Root, Field.Label, Field.Control y Field.Description sin capa adicional.">
        <Surface className="max-w-md">
          <BaseField.Root name="base-email" className="grid gap-1.5">
            <BaseField.Label className="text-body-xs-medium text-primary">Correo de contacto</BaseField.Label>
            <BaseField.Control
              type="email"
              placeholder="equipo@empresa.com"
              className="h-10 rounded-md border border-subtle bg-layer-1 px-2.5 text-body-xs-regular text-primary outline-none focus-visible:border-accent-strong focus-visible:ring-2 focus-visible:ring-accent-strong/20"
            />
            <BaseField.Description className="text-caption-sm-regular text-tertiary">
              Se usa para enviar notificaciones del espacio.
            </BaseField.Description>
          </BaseField.Root>
        </Surface>
      </Section>
      <Section
        title="ControlItem y BoxedControlItem (Base UI Field en la aplicación)"
        description="Composición real de ajustes con Field.Root, Field.Label y FieldDescription."
      >
        <Surface className="space-y-4">
          <SettingsControlItem
            title="Activar automatizaciones"
            description="Ejecuta reglas cuando cambie el estado de un elemento."
            control={<Switch size="md" checked={notify} onCheckedChange={setNotify} aria-label="Activar automatizaciones" />}
          />
          <SettingsBoxedControlItem
            title="Notificaciones de actividad"
            description="Recibe un resumen diario de los cambios del proyecto."
            icon={<Icon icon={AddOutline} />}
            control={
              <Switch
                size="md"
                checked={notify}
                onCheckedChange={setNotify}
                aria-label="Notificaciones de actividad"
              />
            }
            footer={<span className="text-caption-sm-regular text-tertiary">Se envía al correo de contacto.</span>}
          />
        </Surface>
      </Section>
    </div>
  );
}

export const CamposDeTexto: Story = {
  name: "Campos de texto",
  render: () => <TextFieldsDemo />,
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
  render: () => <SelectionFieldsDemo />,
};

export const AccesoConProveedores: Story = {
  name: "Acceso con proveedores",
  render: () => (
    <div className="max-w-3xl space-y-8">
      <Section title="OAuthOptions · lista vertical" description="Botones de proveedor con divisor «o».">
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
