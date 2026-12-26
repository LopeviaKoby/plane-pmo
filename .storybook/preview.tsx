import type { Decorator, Preview } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { initPromise, TranslationProvider } from "@plane/i18n";
import { PlaneToastProvider } from "@plane/blocks/toast";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono";
import "@fontsource/material-symbols-rounded";
import "./storybook.css";

function TranslationGate({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;
    void initPromise.finally(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, []);

  if (!ready) {
    return <div className="p-6 text-body-sm-regular text-tertiary">Cargando traducciones de Plane…</div>;
  }

  return <>{children}</>;
}

const withPlaneProviders: Decorator = (Story) => (
  <TranslationProvider>
    <TranslationGate>
      <PlaneToastProvider>
        <Story />
      </PlaneToastProvider>
    </TranslationGate>
  </TranslationProvider>
);

const withPlaneTheme: Decorator = (Story, context) => {
  const theme = context.globals.theme === "dark" ? "dark" : "light";

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
  }, [theme]);

  return (
    <div data-storybook-surface="" className="min-h-screen bg-canvas p-6 text-primary">
      <Story />
    </div>
  );
};

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          "Transversales",
          [
            "00 Guía rápida",
            ["Inicio"],
            "01 Acciones y enlaces",
            ["Botones", "Enlaces y chips"],
            "02 Formularios",
            ["Campos de texto", "Contraseña y fortaleza", "Selección", "Acceso con proveedores"],
            "03 Navegación y estructura",
            [
              "Encabezados",
              "Migas y selector de navegación",
              "Pestañas",
              "Tarjetas y contenedores",
              "Página",
              "Listas, tablas y paginación",
            ],
            "04 Capas y menús",
            ["Diálogo y confirmación", "Menús y tooltips", "Desplazamiento y plegado", "Capas anidadas"],
            "05 Estados y mensajes",
            ["Cargando y placeholders", "Estados vacíos", "Avisos y notificaciones", "Insignias y avatares"],
            "06 Datos y selección",
            ["Selector buscable", "Propiedades de trabajo", "Calendario", "Color, favoritos y orden", "Listas virtualizadas"],
            "07 Selector de emojis e iconos",
            ["Selector de emojis e iconos", "Iconografía de producto"],
            "08 Datos y visualización",
            ["Gráficos de análisis"],
          ],
          "Foundations",
          [
            "Colors",
            ["Superficies y texto", "Marca, neutros y estados"],
            "Typography",
            ["Escala tipográfica", "Familias y pesos"],
          ],
          "Editor",
          ["Componentes del editor", ["Documento", "Texto enriquecido", "Menús y enlaces"]],
          "Producto",
          [
            "Alta de usuario y espacio de trabajo",
            ["Alta de usuario", "Alta de espacio de trabajo"],
            "Actividad y detalle",
            ["Actividad y comentarios", "Detalle de entidad"],
          ],
        ],
      },
    },
  },
  globalTypes: {
    theme: {
      description: "Tema de Plane",
      toolbar: {
        title: "Tema",
        icon: "circlehollow",
        items: [
          { value: "light", title: "Light", icon: "sun" },
          { value: "dark", title: "Dark", icon: "moon" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: "light",
  },
  decorators: [withPlaneProviders, withPlaneTheme],
};

export default preview;
