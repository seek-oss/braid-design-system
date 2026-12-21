import { useMemo } from 'react';

import { useConfig } from '../ConfigContext';

/**
 * Links outside the main sections, shown in the side navigation and in search.
 */
export function useResourceLinks() {
  const { playroomUrl } = useConfig();

  return useMemo(
    () => [
      { name: 'Releases', path: '/releases' },
      { name: 'Gallery', path: '/gallery' },
      { name: 'Playroom', path: playroomUrl },
      {
        name: 'GitHub',
        path: 'https://github.com/seek-oss/braid-design-system',
      },
    ],
    [playroomUrl],
  );
}
