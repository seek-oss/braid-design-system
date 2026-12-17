import { Heading, Stack } from 'braid-design-system';
import type { ComponentProps } from 'react';

import { BackLink } from '../BackLink/BackLink';

interface PageHeaderProps {
  title: string;
  level: ComponentProps<typeof Heading>['level'];
  component?: ComponentProps<typeof Heading>['component'];
  backLink?: {
    href: string;
    label: string;
    onClick?: ComponentProps<typeof BackLink>['onClick'];
  };
}

export const PageHeader = ({
  title,
  level,
  component,
  backLink,
}: PageHeaderProps) => (
  <Stack space="large">
    {backLink ? (
      <BackLink href={backLink.href} onClick={backLink.onClick}>
        {backLink.label}
      </BackLink>
    ) : null}
    <Heading level={level} component={component}>
      {title}
    </Heading>
  </Stack>
);
