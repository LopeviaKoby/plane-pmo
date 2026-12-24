import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/postcss";
import type { StorybookConfig } from "@storybook/react-vite";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const config: StorybookConfig = {
  stories: ["../stories/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  docs: {
    autodocs: "tag",
  },
  async viteFinal(config) {
    config.resolve = config.resolve ?? {};
    config.resolve.dedupe = ["react", "react-dom", "@base-ui/react"];
    config.resolve.alias = {
      ...(config.resolve.alias ?? {}),
      "@": path.resolve(rootDir, "apps/web"),
      // The published @plane/i18n points at a relative `locales` symlink that
      // Windows checkouts materialize as a plain file; resolve the real source
      // so the locale JSON imports work in Storybook on every OS.
      "@plane/i18n": path.resolve(rootDir, "packages/i18n/src/index.ts"),
    };
    const viteEnv = Object.fromEntries(Object.entries(process.env).filter(([key]) => key.startsWith("VITE_")));
    config.define = {
      ...(config.define ?? {}),
      "process.env": JSON.stringify(viteEnv),
    };
    config.css = {
      ...config.css,
      postcss: {
        plugins: [tailwindcss()],
      },
    };
    return config;
  },
};

export default config;
