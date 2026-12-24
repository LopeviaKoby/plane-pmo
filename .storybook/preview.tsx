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
        order: ["Transversales", "Foundations", "Producto", "Fixtures"],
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
