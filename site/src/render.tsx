import { UnheadProvider, createHead } from '@unhead/react/server';
import { colorModeQueryParamCheck } from 'braid-design-system/color-mode/query-param';
import packageJson from 'braid-design-system/package.json';
import dedent from 'dedent';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import type { Render } from 'sku';

import { App } from './App/App';
import { ConfigProvider } from './App/ConfigContext';
import { allThemes } from './App/ThemeSetting/allThemes';
import { initUpdates } from './App/Updates';
import { braidVersionToDate } from './getVersionDetails';
import type { RenderContext } from './types';

const { version } = packageJson;

const skuRender: Render<RenderContext> = {
  renderApp: async ({ route: inputRoute }) => {
    const {
      BASE_NAME: routerBasename = '',
      BRANCH_NAME: branchName = '',
      HEAD_BRANCH_NAME: headBranchName,
      GITHUB_SHA: prSha,
      CI,
    } = process.env;
    const githubUrl = 'https://github.com/seek-oss/braid-design-system/tree/';
    const versionMap = await braidVersionToDate();

    const sourceUrlPrefix = `${githubUrl}${prSha || 'master'}`;

    const route = `${routerBasename}${inputRoute}`;

    const playroomUrl = !CI
      ? 'http://127.0.0.1:8082'
      : `${routerBasename}/playroom`;

    const appConfig = {
      playroomUrl,
      sourceUrlPrefix,
      branchName,
      headBranchName: headBranchName || 'master',
    };

    const today = new Date();
    const head = createHead({ disableDefaults: true });

    const config = {
      routerBasename,
      appConfig,
      renderDate: today.getTime(),
      versionMap,
      currentVersion: version,
    };

    initUpdates(today, versionMap, version);

    const html = renderToString(
      <UnheadProvider value={head}>
        <StaticRouter location={route} basename={routerBasename}>
          <ConfigProvider value={appConfig}>
            <App />
          </ConfigProvider>
        </StaticRouter>
      </UnheadProvider>,
    );

    const { headTags: unheadTags } = head.render();

    return {
      html,
      unheadTags,
      ...config,
    };
  },

  provideClientContext: ({
    app: { routerBasename, appConfig, renderDate, versionMap, currentVersion },
  }) => ({
    routerBasename,
    appConfig,
    renderDate,
    versionMap,
    currentVersion,
  }),

  renderDocument: ({ headTags, bodyTags, app: { html, unheadTags } }) => {
    const webFontLinkTags = Array.from(
      new Set(
        Object.values(allThemes)
          .flatMap((theme) => theme.webFonts)
          .map((font) => font.linkTag),
      ),
    ).join('');

    return dedent`
      <!doctype html>
      <html lang="en">
        <head>
          ${colorModeQueryParamCheck}
          ${unheadTags}
          ${webFontLinkTags}
          ${headTags}
        </head>
        <body><div id="app">{{ html }}</div></body>
        ${bodyTags}${
          process.env.NODE_ENV === 'production'
            ? `
        <script>
          (function(h,o,t,j,a,r){
            h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
            h._hjSettings={hjid:6533508,hjsv:6};
            a=o.getElementsByTagName('head')[0];
            r=o.createElement('script');r.async=1;
            r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
            a.appendChild(r);
          })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
        </script>`
            : ''
        }
      </html>
    `.replace('{{ html }}', html); // Maintain indenting in 'pre' tags
  },
};

export default skuRender;
