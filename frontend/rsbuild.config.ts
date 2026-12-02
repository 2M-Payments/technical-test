import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss';

/**
 * Cascade-layer order: Tailwind preflight under Ant Design (injected into the
 * `antd` layer by StyleProvider), Tailwind utilities on top. Inlined into
 * <head> so it is the first CSS the page sees.
 */
const CSS_LAYER_ORDER = '@layer theme, base, antd, components, utilities;';

const apiProxyTarget = process.env.API_PROXY_TARGET ?? 'http://localhost:3000';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  plugins: [
    pluginReact({
      reactCompiler: true,
    }),
    pluginTailwindcss(),
  ],
  html: {
    title: 'Technical Test',
    favicon: './public/favicon.png',
    tags: [
      {
        tag: 'style',
        children: CSS_LAYER_ORDER,
        head: true,
        append: false,
      },
    ],
  },
  server: {
    port: 5173,
    historyApiFallback: true,
    // The API runs on another port: proxy it so the session cookie stays first-party.
    proxy: {
      '/api': {
        target: apiProxyTarget,
        changeOrigin: true,
      },
    },
  },
});
