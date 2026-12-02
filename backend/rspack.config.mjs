import { defineConfig } from '@rspack/cli';
import path from 'node:path';
import { RunScriptWebpackPlugin } from 'run-script-webpack-plugin';
import nodeExternals from 'webpack-node-externals';

import { SwaggerPlugin } from './swagger.config';

const isProd = process.env.NODE_ENV === 'production';

export default defineConfig({
  context: import.meta.dirname,
  target: 'node',
  entry: {
    main: './src/main.ts',
    'auth-migrate': './src/database/scripts/auth-migrate.ts',
    migrate: './src/database/scripts/migrate.ts',
    seed: './src/database/scripts/seed.ts',
  },
  optimization: {
    splitChunks: {
      chunks: 'all',
      minSize: 0,
    },
    minimize: false,
  },
  output: {
    clean: true,
    filename: '[name].js',
    chunkFilename: 'chunks/[name].js',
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
    new SwaggerPlugin(),
    !isProd &&
      new RunScriptWebpackPlugin({
        name: 'main.js',
        nodeArgs: ['--enable-source-maps', '--import=reflect-metadata'],
        autoRestart: true,
      }),
  ],
  experiments: {
    outputModule: true,
  },
  devtool: isProd ? 'source-map' : 'cheap-module-source-map',
  devServer: false,
  watchOptions: {
    ignored: /(?:node_modules|swagger\.json)/,
  },
});
