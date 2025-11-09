import { defineConfig } from '@rsbuild/core';
import { pluginReact } from '@rsbuild/plugin-react';
const pkg = require("./package.json");

export default defineConfig({
  plugins: [pluginReact()],
  environments: {
    web: {
      source: {
        entry: {
          index: './src/client/index.tsx',
        },
      },
      output: {
        distPath: {
          root: 'dist/client',
        },
      }
    },
    node: {
      output: {
        target: 'node',
        distPath: {
          root: 'dist/server',
        },
        minify: false,
        assetPrefix: ''
      },
      source: {
        entry: {
          index: './src/server/index.ts',
        },
      },
    },
  },
  html: {
    template: './template.html',
  },
  dev: {
    assetPrefix: `/${pkg.version}/`,
    writeToDisk: true,
  }
});
