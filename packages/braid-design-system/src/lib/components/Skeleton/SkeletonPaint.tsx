import type { ReactNode } from 'react';

import { iconSize } from '../../hooks/useIcon';
import { type BoxProps, Box } from '../Box/Box';
import type { TextProps } from '../Text/Text';
import { iconSlotSpace } from '../private/iconSlotSpace';

import { SuppressSkeleton } from './SkeletonContext';
import { useSkeletonBlend } from './useSkeletonBlend';

import * as styles from './Skeleton.css';

interface SkeletonPaintProps {
  children: ReactNode;
  borderRadius?: BoxProps['borderRadius'];
  icon?: boolean | 'square' | 'circle';
  iconSize?: TextProps['size'];
  fitContent?: boolean;
}

export const SkeletonPaint = ({
  children,
  borderRadius = 'full',
  icon,
  iconSize: iconSizeProp = 'standard',
  fitContent = false,
}: SkeletonPaintProps) => {
  const blend = useSkeletonBlend();
  let iconShape: 'circle' | 'square' | undefined;
  if (icon === 'circle') {
    iconShape = 'circle';
  } else if (icon === 'square' || icon === true) {
    iconShape = 'square';
  }

  const paint = iconShape ? (
    <Box display="flex" alignItems="center" className={styles.typographyBar}>
      <Box
        flexShrink={0}
        marginRight={iconSlotSpace}
        borderRadius={iconShape === 'circle' ? 'full' : 'standard'}
        className={[iconSize({ size: iconSizeProp }), styles.shimmer, blend]}
      />
      <Box
        minWidth={0}
        height="full"
        overflow="hidden"
        borderRadius="full"
        className={[styles.shimmer, styles.widthFull, blend]}
      />
    </Box>
  ) : (
    <Box
      overflow="hidden"
      borderRadius={borderRadius}
      className={[styles.typographyBar, styles.shimmer, blend]}
    />
  );

  return (
    <SuppressSkeleton>
      <Box
        position="relative"
        pointerEvents="none"
        aria-hidden
        className={fitContent ? styles.fitContent : styles.widthFull}
      >
        <Box className={styles.invisibleInFlow}>{children}</Box>
        {paint}
      </Box>
    </SuppressSkeleton>
  );
};
