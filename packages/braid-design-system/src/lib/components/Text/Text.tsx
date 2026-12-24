import assert from 'assert';

import { type FC, useContext, useMemo } from 'react';

import { type TextStyleProps, textStyles } from '../../css/typography';
import { Box } from '../Box/Box';
import { SuppressSkeleton, useSkeleton } from '../Skeleton/SkeletonContext';
import { hasSkeletonCopy } from '../Skeleton/hasSkeletonCopy';
import { useSkeletonBlend } from '../Skeleton/useSkeletonBlend';
import {
  type TypographyProps,
  Typography,
} from '../private/Typography/Typography';
import { useDefaultTextProps } from '../private/defaultTextProps';

import { TextContext } from './TextContext';

import * as typographyStyles from '../../css/typography.css';
import * as skeletonStyles from '../Skeleton/Skeleton.css';

export interface TextProps extends TypographyProps {
  size?: TextStyleProps['size'];
  tone?: TextStyleProps['tone'];
  weight?: TextStyleProps['weight'];
  baseline?: TextStyleProps['baseline'];
}

export const Text: FC<TextProps> = ({
  size: sizeProp,
  tone: toneProp,
  weight: weightProp,
  maxLines: maxLinesProp,
  baseline = true,
  icon,
  ...typographyProps
}) => {
  assert(
    !useContext(TextContext),
    'Text components should not be nested within each other',
  );

  const { loading } = useSkeleton();
  const skeletonBlend = useSkeletonBlend();
  const { size, weight, tone, maxLines } = useDefaultTextProps({
    size: sizeProp,
    weight: weightProp,
    tone: toneProp,
    maxLines: maxLinesProp,
  });

  // Prevent re-renders when context values haven't changed
  const textStylingProps = useMemo(
    () => ({
      tone,
      size,
      weight,
      baseline,
    }),
    [tone, size, weight, baseline],
  );

  const { children, ...typographyRest } = typographyProps;
  const empty = loading && !hasSkeletonCopy(children);
  const skeletonIcon =
    loading && icon ? (
      <Box component="span" position="relative" display="block">
        <Box component="span" className={skeletonStyles.invisibleInFlow}>
          {icon}
        </Box>
        <Box
          component="span"
          position="absolute"
          inset={0}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <Box
            component="span"
            className={[
              skeletonStyles.shimmer,
              skeletonStyles.iconBone,
              skeletonBlend,
            ]}
          />
        </Box>
      </Box>
    ) : (
      icon
    );
  const content = (
    <Typography
      maxLines={maxLines}
      icon={skeletonIcon}
      {...typographyRest}
      className={[
        textStyles(textStylingProps),
        typographyStyles.textSubSupScript,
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

  const painted = loading ? (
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
  );

  return (
    <TextContext.Provider value={textStylingProps}>
      {painted}
    </TextContext.Provider>
  );
};
