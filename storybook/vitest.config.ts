import path from 'node:path';

import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import { defineProject } from 'vitest/config';

const braidSrc = path.join(
  import.meta.dirname,
  '../packages/braid-design-system/src',
);

export default defineProject({
  test: {
    globals: true,
    css: true,
  },
  resolve: {
    alias: {
      'braid-src': braidSrc,
      'braid-storybook': import.meta.dirname,
    },
  },
  ssr: {
    resolve: {
      conditions: ['braid-dev'],
    },
  },
  plugins: [vanillaExtractPlugin()],
});
