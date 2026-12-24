/* eslint-disable no-sync */
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

import type { SkuConfig } from 'sku';

import extractExports from './scripts/extractExports';
import { cssFoundationDocs } from './src/App/routes/foundations/cssDocs';
import { foundationPageDocs } from './src/App/routes/foundations/pageDocs';
import { patternCatalog } from './src/App/routes/patterns/catalog';
import { templatePathPrefix } from './src/App/routes/templates/templateDocs';
import { slugify } from './src/slugify';
import undocumentedExports from './src/undocumentedExports.json';

const require = createRequire(import.meta.url);
const __dirname = import.meta.dirname;

const braidSrc = '../packages/braid-design-system';

const getExports = (
  relativePath: string,
  exportType: keyof typeof undocumentedExports = 'components',
): string[] => {
  const sourcePath = require.resolve(
    path.join(__dirname, braidSrc, relativePath),
  );
  const source = extractExports(sourcePath);

  return source
    .filter((x: string) => !undocumentedExports[exportType].includes(x))
    .sort();
};

const getPages = (relativePath: string): NonNullable<SkuConfig['routes']> => {
  const sourcePath = require.resolve(path.join(__dirname, relativePath));
  const source = fs.readFileSync(sourcePath, 'utf-8');

  return (source.match(/('.*')(?=:)/g) ?? []).map((x) => ({
    route: x.split("'")[1],
  }));
};

// TODO: COLORMODE RELEASE
// Remove `colorModeStyle` from `undocumentedExports.json`
const cssFoundationSourceNames = new Set<string>(
  cssFoundationDocs.map((doc) => doc.docsFile ?? doc.name),
);
const cssNames = getExports('src/css.ts', 'css').filter(
  (name) => !cssFoundationSourceNames.has(name),
);
const componentNames = getExports('src/lib/components/index.ts');
const testNames = getExports('src/test.ts');
const iconNames = getExports('src/lib/components/icons/index.ts');

const templatesDir = path.join(
  __dirname,
  braidSrc,
  'src/lib/playroom/templates',
);

const getTemplateRoutes = (): NonNullable<SkuConfig['routes']> => {
  const templateRoutes: Array<{ route: string }> = [];
  const groups = new Set<string>();

  const scanDir = (dir: string, depth = 0) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        scanDir(path.join(dir, entry.name), depth + 1);
      } else if (entry.isFile() && entry.name.endsWith('.docs.tsx')) {
        const parts = path
          .relative(templatesDir, path.join(dir, entry.name))
          .split(path.sep);
        // expected shape: group/Name/Name.docs.tsx
        if (parts.length === 3) {
          const [group, name] = parts;
          groups.add(group);
          const routeName = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2');
          templateRoutes.push(
            {
              route: `${templatePathPrefix}/${group}/${slugify(routeName)}`,
            },
            {
              route: `/templates/${group}/${slugify(routeName)}`,
            },
          );
        }
      }
    }
  };

  scanDir(templatesDir);

  const groupRoutes = [...groups].flatMap((group) => [
    { route: `${templatePathPrefix}/${group}` },
    { route: `/templates/${group}` },
  ]);

  return [...groupRoutes, ...templateRoutes];
};

const routes: SkuConfig['routes'] = [
  { route: '/', name: 'home' },
  { route: '/releases', name: 'releases' },
  { route: '/gallery', name: 'gallery' },
  { route: '/guides', name: 'guides' },
  getPages('src/App/routes/guides/index.ts'),
  { route: '/getting-started' },
  { route: '/getting-started/job-summary' },
  { route: '/examples' },
  { route: '/examples/job-summary' },
  { route: '/examples/basic-form' },
  { route: '/examples/marketing-banner' },
  { route: '/guides/job-summary' },
  { route: '/guides/composition' },
  { route: '/guides/development-workflow-preview' },
  { route: '/foundations', name: 'foundations' },
  getPages('src/App/routes/foundations/index.ts'),
  foundationPageDocs.map((doc) => ({ route: doc.path })),
  { route: templatePathPrefix, name: 'templates' },
  { route: '/templates' },
  getTemplateRoutes(),
  { route: '/foundations/iconography/browse', name: 'browseIcons' },
  { route: '/patterns', name: 'patterns' },
  patternCatalog.map((entry) => ({ route: `/patterns/${entry.slug}` })),
  { route: '/patterns/revealing-secondary-information' },
  { route: '/components', name: 'components' }, // Pre-rendering this route for url backwards compatibility.
  { route: '/components/Icon' },
  { route: '/components/Icon/props' },
  [...componentNames, ...testNames].flatMap((name) =>
    [
      { route: `/components/${name}` },
      { route: `/components/${name}/releases` },
      { route: `/components/${name}/snippets` },
      {
        route: `/components/${name}/${name.startsWith('use') ? 'api' : 'props'}`,
      },
    ].filter((route) => route !== null),
  ),
  { route: '/styles', name: 'styles' },
  { route: '/css' },
  cssNames.flatMap((name) => [
    { route: `/styles/${name}` },
    { route: `/styles/${name}/releases` },
    { route: `/css/${name}` },
    { route: `/css/${name}/releases` },
  ]),
  cssFoundationDocs.flatMap((doc) => [
    { route: doc.path },
    { route: `${doc.path}/releases` },
    { route: `/css/${doc.name}` },
    { route: `/css/${doc.name}/releases` },
    ...(doc.redirectsFrom ?? []).flatMap((from) => [
      { route: from },
      { route: `${from}/releases` },
    ]),
  ]),
  iconNames.flatMap((name) => [
    { route: `/foundations/iconography/${name}`, name },
    { route: `/foundations/iconography/${name}/props` },
    { route: `/foundations/iconography/${name}/releases` },
    { route: `/components/${name}` },
    { route: `/components/${name}/props` },
    { route: `/components/${name}/releases` },
  ]),
].flat();

export default routes;
