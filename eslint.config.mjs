import { readFileSync } from 'fs';
import { glob } from 'fs/promises';
import { dirname, join, relative } from 'path';

import { includeIgnoreFile } from '@eslint/compat';
import eslintConfigSeek from 'eslint-config-seek/vitest';
import { configs as storybookConfigs } from 'eslint-plugin-storybook';
import { load as loadYaml } from 'js-yaml';

const isDynamicPattern = (pattern) => /[*?[\]{}()!]/.test(pattern);

/**
 * Ignore linting for all files that are gitignored at the repo root and across
 * workspaces. Flat config does not read `.gitignore` itself, and un-ignoring
 * `.storybook` below otherwise lets ESLint walk other dot directories such as
 * `.nx/`.
 */
const rootDir = dirname(import.meta.filename);
const rootGitIgnore = includeIgnoreFile(join(rootDir, '.gitignore'));
const { packages: workspaces } = loadYaml(
  readFileSync(join(rootDir, 'pnpm-workspace.yaml'), 'utf8'),
);
const workspaceDirectories = [];
for (const workspace of workspaces) {
  const pathFromRoot = join(rootDir, workspace);

  if (isDynamicPattern(pathFromRoot)) {
    for await (const entry of glob(pathFromRoot, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        workspaceDirectories.push(join(entry.parentPath, entry.name));
      }
    }
  } else {
    workspaceDirectories.push(pathFromRoot);
  }
}

const gitIgnoresFromWorkspaces = workspaceDirectories
  // Resolve ignore paths from workspace gitignores and make paths root relative
  .map((workspacePath) => {
    try {
      const { ignores } = includeIgnoreFile(join(workspacePath, '.gitignore'));

      return {
        ignores: ignores.map((ignorePath) =>
          join(relative(rootDir, workspacePath), ignorePath),
        ),
      };
    } catch (e) {
      if (e.code !== 'ENOENT') {
        throw e;
      }
    }
  })
  // Filter out workspaces that didn't have a gitignore file
  .filter(Boolean);

export default [
  rootGitIgnore,
  {
    ignores: ['**/bin.js', '!**/.storybook'],
  },
  ...gitIgnoresFromWorkspaces,
  ...eslintConfigSeek,
  ...storybookConfigs['flat/recommended'].map((config) => ({
    ...config,
    files: ['**/*.screenshots.@(ts|tsx|js|jsx|mjs|cjs)'],
  })),
  {
    rules: {
      'import-x/no-cycle': 'warn',
      'import-x/no-relative-packages': 'error',
      'import-x/order': [
        'error',
        {
          'newlines-between': 'always',
          alphabetize: { order: 'asc' },
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
          ],
          // Keep pathGroup matches in the same group so `braid-design-system`
          // alphabetizes with other externals rather than forming its own section.
          distinctGroup: false,
          pathGroups: [
            // Self-imports resolve into this package's `dist/`/`src/` when
            // present, so import-x classifies them as `internal`. Force
            // `external` so order matches unresolved CI checkouts and consumer
            // import style.
            {
              pattern: 'braid-design-system{,/**}',
              group: 'external',
            },
            {
              pattern: '*.css',
              group: 'index',
              position: 'after',
              patternOptions: { matchBase: true },
            },
          ],
        },
      ],
    },
  },
  {
    files: ['packages/braid-design-system/**/*'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['braid-src/*'],
              message:
                'The `braid-src` alias should not be used within the `braid-design-system` package. Import from a public entrypoint or a relative path instead.',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['**/*.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          selector: 'CallExpression[callee.type="ArrowFunctionExpression"]',
          message:
            'Avoid IIFEs in the render cycle. Extract to a named function or use a conditional expression instead.',
        },
        {
          selector: 'CallExpression[callee.type="FunctionExpression"]',
          message:
            'Avoid IIFEs in the render cycle. Extract to a named function or use a conditional expression instead.',
        },
      ],
    },
  },
  {
    // Prevent importing via project paths, with exception for site-related files
    files: ['**/*.{js,ts,tsx}'],
    ignores: [
      'packages/braid-design-system/**/*.{docs,gallery,screenshots,stories}.tsx',
      'site/**/*.{ts,tsx}',
      'storybook/**/*.{ts,tsx}',
    ],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: ['braid-src/**', 'site/**', '**/site/**', 'storybook/**'],
        },
      ],
    },
  },
];
