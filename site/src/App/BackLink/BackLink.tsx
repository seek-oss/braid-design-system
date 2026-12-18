import { IconArrow, Text, TextLink } from 'braid-design-system';
import type { ComponentProps, ReactNode } from 'react';

interface BackLinkProps {
  href: string;
  onClick?: ComponentProps<typeof TextLink>['onClick'];
  children: ReactNode;
}

export const BackLink = ({ href, onClick, children }: BackLinkProps) => (
  <Text tone="secondary" size="small">
    <TextLink
      href={href}
      weight="weak"
      icon={<IconArrow direction="left" />}
      onClick={onClick}
    >
      {children}
    </TextLink>
  </Text>
);
