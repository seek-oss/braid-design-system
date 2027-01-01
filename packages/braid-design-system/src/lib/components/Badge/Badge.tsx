import assert from 'assert';

import { forwardRef, Children, useContext } from 'react';

import { Bleed } from '../Bleed/Bleed';
import { type BoxProps, Box } from '../Box/Box';
import HeadingContext from '../Heading/HeadingContext';
import { useSkeleton } from '../Skeleton/SkeletonContext';
import { SkeletonPaint } from '../Skeleton/SkeletonPaint';
import { Text } from '../Text/Text';
import { TextContext } from '../Text/TextContext';
import buildDataAttributes, {
  type DataAttributeMap,
} from '../private/buildDataAttributes';
import { DefaultTextPropsProvider } from '../private/defaultTextProps';

import { useDefaultBadgeProps } from './defaultBadgeProps';

import * as styles from './Badge.css';

type ValueOrArray<T> = T | T[];

export const validBadgeTones = [
  'promote',
  'info',
  'neutral',
  'positive',
  'caution',
  'critical',
] as const;
type Tone = (typeof validBadgeTones)[number];
export const validBadgeWeights = ['strong', 'regular'] as const;
type Weight = (typeof validBadgeWeights)[number];
export interface BadgeProps {
  tone?: Tone;
  weight?: Weight;
  bleedY?: boolean;
  title?: string;
  children: ValueOrArray<string | number>;
  id?: string;
  data?: DataAttributeMap;
  tabIndex?: BoxProps['tabIndex'];
  'aria-describedby'?: string;
  'aria-hidden'?: boolean;
  'aria-label'?: string;
}

const lightModeBackgroundForTone = {
  positive: 'positiveLight',
  critical: 'criticalLight',
  info: 'infoLight',
  promote: 'promoteLight',
  neutral: 'neutralLight',
  caution: 'cautionLight',
} as const;

const stringifyChildren = (children: BadgeProps['children']): string => {
  if (typeof children === 'string') {
    return children;
  }

  if (typeof children === 'number') {
    return children.toString();
  }

  return children.join('');
};

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      tone = 'info',
      weight = 'regular',
      bleedY: bleedYProp,
      title,
      children,
      id,
      data,
      tabIndex,
      'aria-describedby': ariaDescribedBy,
      'aria-hidden': ariaHidden,
      'aria-label': ariaLabel,
      ...restProps
    },
    ref,
  ) => {
    assert(
      validBadgeTones.indexOf(tone) >= 0,
      `Badge tone of "${tone}" is not valid.`,
    );

    assert(
      Children.toArray(children).every((child) =>
        ['string', 'number'].includes(typeof child),
      ),
      'Badge may only contain strings or numbers',
    );

    const textContext = useContext(TextContext);
    const headingContext = useContext(HeadingContext);
    const isInline = Boolean(textContext || headingContext);

    assert(
      !isInline || (isInline && typeof bleedYProp === 'undefined'),
      'A `Badge` cannot use `bleedY` when rendered inside a `Text` or `Heading` component.',
    );

    const { bleedY } = useDefaultBadgeProps({ bleedY: bleedYProp });
    const { loading } = useSkeleton();

    const content = (
      // Ensures the foreground text tone follows the default
      // for the selected background colour
      <DefaultTextPropsProvider tone="neutral">
        <TextContext.Provider value={null}>
          <Box
            component="span"
            id={id}
            ref={ref}
            tabIndex={tabIndex}
            aria-describedby={ariaDescribedBy}
            aria-hidden={ariaHidden}
            aria-label={ariaLabel}
            title={
              title ??
              (!ariaDescribedBy ? stringifyChildren(children) : undefined)
            }
            background={
              weight === 'strong' ? tone : lightModeBackgroundForTone[tone]
            }
            paddingY={styles.verticalPadding}
            paddingX="xsmall"
            borderRadius="standard"
            cursor="default"
            maxWidth="content"
            display={!isInline ? 'flex' : undefined}
            className={isInline ? styles.inline : undefined}
            {...buildDataAttributes({ data, validateRestProps: restProps })}
          >
            <Text size="xsmall" weight="medium" maxLines={1}>
              {children}
            </Text>
          </Box>
        </TextContext.Provider>
      </DefaultTextPropsProvider>
    );

    const painted = loading ? (
      <SkeletonPaint fitContent borderRadius="standard">
        {content}
      </SkeletonPaint>
    ) : (
      content
    );

    return bleedY && !isInline ? (
      <Bleed component="span" vertical={styles.verticalPadding}>
        {painted}
      </Bleed>
    ) : (
      painted
    );
  },
);

Badge.displayName = 'Badge';
// @ts-expect-error
Badge.__isBadge__ = true;
