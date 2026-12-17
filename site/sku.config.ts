import path from 'node:path';

import { sourceMacroPlugin } from '@braid-design-system/source.macro';
import type { SkuConfig } from 'sku';
import { defaultClientConditions, defaultServerConditions } from 'vite';

import routes from './sku.routes';

const __dirname = import.meta.dirname;
const braidRoot = path.join(__dirname, '../packages/braid-design-system');
const resolveFromBraid = (p: string) => path.join(braidRoot, p);

const playroomEnvironmentConfig = {
  define: {
    'globalThis.__IS_PLAYROOM_ENVIRONMENT__': JSON.stringify('clearly'),
  },
};

const skuConfig: SkuConfig = {
  clientEntry: './src/client.tsx',
  renderEntry: './src/render.tsx',
  routes,
  public: './src/public',
  target: './dist',
  // GitHub Pages deploys `./site/dist` as a flat folder alongside Playroom.
  distSubfolders: false,
  publicPath: process.env.BASE_NAME ?? '/',
  displayNamesProd: true,
  compilePackages: ['@braid-design-system/docs-ui'],
  // Required for ThemeSettingContext (`import { useLocalStorage } from 'react-use'`).
  __UNSAFE_EXPERIMENTAL__cjsInteropDependencies: ['react-use'],
  sourceMapsProd: false,
  bundler: 'vite',
  dangerouslySetVitePlugins: [sourceMacroPlugin()],
  dangerouslySetViteConfig: () => ({
    resolve: {
      alias: {
        'braid-src': resolveFromBraid('src'),
        site: path.join(__dirname, './src'),
      },
    },
    environments: {
      client: {
        ...playroomEnvironmentConfig,
        resolve: {
          conditions: ['braid-dev', ...defaultClientConditions],
        },
      },
      ssr: {
        ...playroomEnvironmentConfig,
        resolve: {
          conditions: ['braid-dev', ...defaultServerConditions],
          externalConditions: ['braid-dev', ...defaultServerConditions],
        },
      },
    },
    assetsInclude: ['**/*.md'],
  }),
  skipPackageCompatibilityCompilation: ['lodash', 'prettier'],
};

export default skuConfig;
