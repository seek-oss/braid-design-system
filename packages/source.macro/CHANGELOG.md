# @braid-design-system/source.macro

## 2.0.0

### Major Changes

- Replace the Babel macro with a Rolldown plugin ([#2218](https://github.com/seek-oss/braid-design-system/pull/2218))
  
  **BREAKING CHANGE**:
  
  `source.macro` is no longer a [`babel-plugin-macros`](https://github.com/kentcdodds/babel-plugin-macros) macro. Calls to `source` are now replaced by a plugin for [Rolldown](https://rolldown.rs) (and Vite 8+), built on [`oxc-parser`](https://oxc.rs/docs/guide/usage/parser).
  
  The package is now ESM only, and exports:
  
  - `source`: the macro, now available as a named export. The default export is still supported
  - `sourceMacroPlugin`: the Rolldown/Vite plugin
  - `transformSourceMacro`: the underlying transform, for programmatic use
  
  **MIGRATION GUIDE**:
  
  Remove `babel-plugin-macros` and add the plugin to your Rolldown or Vite config instead:
  
  ```js
  import { sourceMacroPlugin } from '@braid-design-system/source.macro';
  
  export default {
    plugins: [sourceMacroPlugin()],
  };
  ```
  
  The `codeOnly` option is now passed to the plugin directly, rather than nested under `source` in the `babel-plugin-macros` config. The `formatWithPrettier` option has been removed, and code strings are always formatted with Prettier.
  
  Only `source` imported without being renamed, either as the default or named export of `@braid-design-system/source.macro`, is supported. The macro can no longer be renamed, imported via a relative path or passed around as a value.
  
  The code string for object, function and class arguments is now formatted as an expression, so objects are correctly formatted rather than being treated as a block statement.

## 1.0.0

### Major Changes

- Run `prettier` on macro code output ([#1770](https://github.com/seek-oss/braid-design-system/pull/1770))

  **BREAKING CHANGE**:

  The code string returned by the macro is now formatted with `prettier` by default. The resulting code string may be different relative to previous versions of the macro, so please ensure it aligns with your expectations.

  Prettier formatting can be disabled via the `formatWithPrettier` configuration option2️⃣:

  ```js
  const babelTransformOptions = {
    plugins: [
      [
        require.resolve('babel-plugin-macros'),
        { source: { formatWithPrettier: false } },
      ],
    ],
  };
  ```

## 0.1.3

### Patch Changes

- Apply import order rules internally ([#1689](https://github.com/seek-oss/braid-design-system/pull/1689))

## 0.1.2

### Patch Changes

- Update Crackle CLI dependency ([#1480](https://github.com/seek-oss/braid-design-system/pull/1480))

## 0.1.1

### Patch Changes

- Preserve new lines in the output code ([#1372](https://github.com/seek-oss/braid-design-system/pull/1372))

  Before:

  ```ts
  const responsiveValue = useResponsiveValue();
  const isMobile = responsiveValue({
    mobile: true,
    tablet: false,
  });
  const isDesktopOrAbove = responsiveValue({
    mobile: false,
    desktop: true,
  });
  ```

  After:

  ```ts
  const responsiveValue = useResponsiveValue();

  const isMobile = responsiveValue({
    mobile: true,
    tablet: false,
  });

  const isDesktopOrAbove = responsiveValue({
    mobile: false,
    desktop: true,
  });
  ```

## 0.1.0

### Minor Changes

- Initial release of the `source.macro` package ([#1362](https://github.com/seek-oss/braid-design-system/pull/1362))
