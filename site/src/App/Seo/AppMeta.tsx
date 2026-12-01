import { useHead } from '@unhead/react';
import { useHref } from 'react-router';

import { useConfig } from '../ConfigContext';
import { getCurrentVersionInfo } from '../Updates';

import { PageTitle } from './PageTitle';

export function AppMeta() {
  const isBrowser = typeof window !== 'undefined';
  let faviconFileName = 'favicon';

  if (isBrowser && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    faviconFileName += '-inverted';
  }

  const favicon16Href = useHref(`/${faviconFileName}-16x16.png`);
  const favicon32Href = useHref(`/${faviconFileName}-32x32.png`);
  const favicon96Href = useHref(`/${faviconFileName}-96x96.png`);

  const { branchName } = useConfig();
  const dataItem = branchName
    ? {
        label: 'Preview deployment',
        value: `Branch: ${branchName}`,
      }
    : {
        label: 'Latest release',
        value: getCurrentVersionInfo().version,
      };

  useHead({
    meta: [
      { charset: 'utf-8' },
      { name: 'author', content: 'SEEK Group' },
      {
        name: 'description',
        content: 'Themeable design system for the SEEK Group',
      },
      { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
      {
        name: 'twitter:image',
        content: 'https://seek-oss.github.io/braid-design-system/og-icon.png',
      },
      { name: 'twitter:label1', content: dataItem.label },
      { name: 'twitter:data1', content: dataItem.value },
    ],
    link: [
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: favicon16Href },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: favicon32Href },
      { rel: 'icon', type: 'image/png', sizes: '96x96', href: favicon96Href },
    ],
  });

  return <PageTitle />;
}
