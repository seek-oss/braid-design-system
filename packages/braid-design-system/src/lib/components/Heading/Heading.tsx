import type { FC, ReactNode } from 'react';

import { Box } from '../Box/Box';
import { SuppressSkeleton, useSkeleton } from '../Skeleton/SkeletonContext';
import { hasSkeletonCopy } from '../Skeleton/hasSkeletonCopy';
import { useSkeletonBlend } from '../Skeleton/useSkeletonBlend';
import {
  type TypographyProps,
  Typography,
} from '../private/Typography/Typography';

import HeadingContext from './HeadingContext';

import * as typographyStyles from '../../css/typography.css';
import * as skeletonStyles from '../Skeleton/Skeleton.css';

const resolveDefaultComponent = {
  '1': 'h1',
  '2': 'h2',
  '3': 'h3',
  '4': 'h4',
} as const;

export interface HeadingProps extends TypographyProps {
  level: keyof typeof typographyStyles.heading;
  weight?: keyof typeof typographyStyles.headingWeight;
  children: ReactNode;
}

export const Heading: FC<HeadingProps> = ({
  level,
  weight,
  component,
  children,
  ...typographyProps
}) => {
  const { loading } = useSkeleton();
  const skeletonBlend = useSkeletonBlend();
  const empty = loading && !hasSkeletonCopy(children);
  const content = (
    <Typography
      {...typographyProps}
      component={component || resolveDefaultComponent[level]}
      className={[
        typographyStyles.fontFamily,
        typographyStyles.headingWeight[weight || 'regular'],
        typographyStyles.heading[level],
        typographyStyles.tone.neutral,
        typographyStyles.headingSubSupScript,
      ]}
    >
      {loading ? (
        <Box
          component="span"
          display={empty ? 'block' : undefined}
          className={[
            skeletonStyles.lineFill,
            skeletonBlend,
            empty ? skeletonStyles.emptyCopy : undefined,
          ]}
        >
          {empty ? '\u00a0' : children}
        </Box>
      ) : (
        children
      )}
    </Typography>
  );

  return (
    <HeadingContext.Provider value={true}>
      {loading ? (
        <SuppressSkeleton>
          <Box
            pointerEvents="none"
            aria-hidden
            className={empty ? undefined : skeletonStyles.fitContent}
          >
            {content}
          </Box>
        </SuppressSkeleton>
      ) : (
        content
      )}
    </HeadingContext.Provider>
  );
};
