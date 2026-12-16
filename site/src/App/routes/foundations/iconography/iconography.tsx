import { Stack, Heading, Text, TextLink } from 'braid-design-system';
import { Navigate, Outlet, Route, useLocation } from 'react-router';

import type { Page } from '../../../../types';
import { PageTitle } from '../../../Seo/PageTitle';
import { iconographyPath, legacyIconographyHashMap } from '../iconDocs';

import { IconsBrowse } from './IconsBrowse';

const RedirectToIconography = () => {
  const { state } = useLocation();

  return <Navigate to={iconographyPath} replace={true} state={state} />;
};

const Iconography = () => {
  const { hash } = useLocation();

  if (hash && hash in legacyIconographyHashMap) {
    return (
      <Navigate
        to={`/components/Icon${legacyIconographyHashMap[hash]}`}
        replace={true}
      />
    );
  }

  return (
    <Stack space="xlarge">
      <Stack space="medium">
        <Heading component="h1" level="2">
          <PageTitle title="Iconography Foundation" />
          Iconography
        </Heading>
        <Text>
          Browse the full set of Braid icons. For usage guidance on sizing,
          tones, accessibility, and custom icons, see{' '}
          <TextLink href="/components/Icon">Icon</TextLink>.
        </Text>
      </Stack>

      <Outlet />
    </Stack>
  );
};

const page: Page = {
  title: 'Iconography',
  element: <Iconography />,
  children: (
    <>
      <Route path="" element={<IconsBrowse />} />
      <Route path="browse" element={<RedirectToIconography />} />
    </>
  ),
};

export default page;
