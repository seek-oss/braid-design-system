import { createRequire } from 'node:module';
import path from 'node:path';

import MiniCssExtractPlugin from 'mini-css-extract-plugin';
import { PlayroomWebpackPlugin } from 'playroom/webpack';
import { SkuWebpackPlugin } from 'sku/webpack-plugin';
import type {} from 'webpack-dev-server';
import webpackPkg, { type Configuration } from 'webpack';

const { DefinePlugin } = webpackPkg;

const require = createRequire(import.meta.url);

const braidSrc = path.join(
  import.meta.dirname,
  '../packages/braid-design-system/src',
);
const resolveFromBraid = (p: string) => require.resolve(path.join(braidSrc, p));

const { frameSettings } = await import(
  resolveFromBraid('playroom/frameSettings.ts')
);

const siteSrc = path.join(import.meta.dirname, 'src');

export default {
  output: {
    path: path.join(import.meta.dirname, 'dist/playroom'),
    filename: '[name].[contenthash].js',
    clean: true,
  },
  resolve: {
    alias: {
      'braid-src': braidSrc,
    },
    conditionNames: ['...', 'braid-dev'],
  },
  plugins: [
    new PlayroomWebpackPlugin({
      components: require.resolve('./src/playroom.components.ts'),
      snippets: resolveFromBraid('playroom/snippets.ts'),
      themes: resolveFromBraid('lib/themes/index.ts'),
      defaultVisibleThemes: ['seekJobs'],
      frameComponent: require.resolve('./src/playroom.frame.ts'),
      scope: require.resolve('./src/playroom.scope.ts'),
      typeScriptFiles: [resolveFromBraid('playroom/components.ts')],
      widths: [320, 390, 768, 1024, 1280, 1440, 1600],
      defaultVisibleWidths: [390, 768, 1280],
      frameSettings,
    }),
    new MiniCssExtractPlugin({
      ignoreOrder: true,
    }),
    new SkuWebpackPlugin({
      include: [braidSrc, siteSrc],
      target: 'browser',
      mode:
        process.env.NODE_ENV === 'production' ? 'production' : 'development',
      displayNamesProd: true,
      removeAssertionsInProduction: false,
      MiniCssExtractPlugin,
    }),
    new DefinePlugin({
      'globalThis.__IS_PLAYROOM_ENVIRONMENT__': JSON.stringify('clearly'),
    }),
  ],
  devServer: {
    port: 8082,
    open: false,
  },
} satisfies Configuration;
