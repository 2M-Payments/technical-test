import { defineConfig } from '@rspack/cli';
import path from 'node:path';
import { RunScriptWebpackPlugin } from 'run-script-webpack-plugin';
import nodeExternals from 'webpack-node-externals';

const isProd = process.env.NODE_ENV === 'production';

export default defineConfig({
  context: import.meta.dirname,
  target: 'node',
  entry: {
    main: isProd
      ? './src/main.ts'
      : ['@rspack/core/hot/poll?100', './src/main.ts'],
    migrate: './src/database/scripts/migrate.ts',
    seed: './src/database/scripts/seed.ts',
  },
  output: {
    clean: true,
    filename: '[name].js',
    module: true,
    publicPath: './',
  },
  resolve: {
    extensions: ['...', '.ts', '.tsx', '.jsx'],
    alias: {
      '~': path.resolve(import.meta.dirname, './src'),
    },
  },
  module: {
    rules: [
      {
        test: /\.(?:js|mjs|ts)$/,
        exclude: [/node_modules/],
        loader: 'builtin:swc-loader',
        options: {
          detectSyntax: 'auto',
          jsc: {
            parser: {
              decorators: true,
            },
            transform: {
              legacyDecorator: true,
              decoratorMetadata: true,
            },
          },
        },
      },
      {
        test: /\.node$/,
        type: 'asset/resource',
      },
    ],
  },
  externals: [
    nodeExternals({
      importType: 'module',
      allowlist: [/@rspack\/core\/hot\/poll/],
    }),
  ],
  plugins: [
    !isProd &&
      new RunScriptWebpackPlugin({
        name: 'main.js',
        nodeArgs: ['--enable-source-maps'],
        autoRestart: false,
      }),
  ],
  experiments: {
    outputModule: true,
  },
  devtool: isProd ? 'source-map' : 'cheap-module-source-map',
  devServer: {
    port: 3000,
    devMiddleware: {
      writeToDisk: true,
    },
  },
});
