import { Box, Link, Text } from 'braid-design-system';

import * as styles from './SkipLink.css';

const layoutClassName = {
  all: undefined,
  wide: styles.wideOnly,
  narrow: styles.narrowOnly,
};

export const SkipLink = ({
  href,
  showOn = 'all',
  inline = false,
  children,
}: {
  href: string;
  showOn?: 'all' | 'wide' | 'narrow';
  inline?: boolean;
  children: React.ReactNode;
}) => {
  const link = (
    <Link href={href} className={inline ? styles.inlineLink : styles.link}>
      <Text weight="medium">{children}</Text>
    </Link>
  );

  if (inline) {
    return (
      <Box
        position="relative"
        zIndex="dropdown"
        className={layoutClassName[showOn]}
      >
        {link}
      </Box>
    );
  }

  return (
    <Box
      position="absolute"
      top={0}
      left={0}
      zIndex="dropdown"
      className={layoutClassName[showOn]}
    >
      {link}
    </Box>
  );
};
