import { useHead } from '@unhead/react';

const defaultTitle = 'Braid Design System';

interface PageTitleProps {
  title?: string;
}
export function PageTitle({ title }: PageTitleProps) {
  const normalisedTitle = title ? `${title} — ${defaultTitle}` : defaultTitle;

  useHead({
    title: normalisedTitle,
    meta: [
      { property: 'og:title', content: normalisedTitle },
      { property: 'twitter:title', content: normalisedTitle },
    ],
  });

  return null;
}
