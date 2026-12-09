import assert from 'assert';

import dedent from 'dedent';
import type { FC, MouseEventHandler, ReactNode } from 'react';

import type { UseIconProps } from '../../hooks/useIcon';
import { Box } from '../Box/Box';
import { useSkeleton } from '../Skeleton/SkeletonContext';
import { SkeletonPaint } from '../Skeleton/SkeletonPaint';
import { type TextProps, Text } from '../Text/Text';
import { TextLink } from '../TextLink/TextLink';
import { IconContainer } from '../icons/IconContainer';
import { IconRatingEmptySvg } from '../icons/IconRating/IconRatingEmptySvg';
import { IconRatingFullSvg } from '../icons/IconRating/IconRatingFullSvg';
import { IconRatingHalfSvg } from '../icons/IconRating/IconRatingHalfSvg';
import { iconSlotSpace } from '../private/iconSlotSpace';

import * as styles from './Rating.css';

const getPercent = (rating: number, position: number) =>
  Math.round(Math.min(Math.max(rating - position, 0), 1) * 100);

type RatingStar = {
  percent: number;
} & UseIconProps;
const RatingStar = ({ percent, ...restProps }: RatingStar) => {
  let component = IconRatingEmptySvg;

  if (percent >= 25 && percent < 75) {
    component = IconRatingHalfSvg;
  }

  if (percent >= 75) {
    component = IconRatingFullSvg;
  }

  return (
    <IconContainer {...restProps}>
      {(svgProps) => <Box component={component} {...svgProps} />}
    </IconContainer>
  );
};

const ratingArr = [...Array(5)];
interface RatingBaseProps {
  rating: number;
  size?: TextProps['size'];
  'aria-label'?: string;
  data?: TextProps['data'];
  tone?: Extract<TextProps['tone'], 'brandAccent' | 'neutral'>;
}
type RatingVariants = 'full' | 'starsOnly' | 'minimal';

type ReviewProps =
  | {
      reviewText?: string;
      reviewLink?: never;
      onClick?: never;
    }
  | {
      reviewText: string;
      reviewLink: string;
      onClick?: MouseEventHandler<HTMLAnchorElement>;
    };

export type RatingProps = RatingBaseProps &
  ReviewProps &
  (
    | { weight?: never; variant?: RatingVariants }
    | {
        weight: TextProps['weight'];
        variant?: Exclude<RatingVariants, 'starsOnly'>;
      }
  );

export const Rating: FC<RatingProps> = ({
  rating,
  size = 'standard',
  weight,
  variant = 'full',
  tone = 'brandAccent',
  'aria-label': ariaLabel,
  data,
  reviewText,
  reviewLink,
  onClick,
}) => {
  assert(
    !rating || (rating >= 0 && rating <= 5),
    'Rating must be between 0 and 5',
  );

  assert(
    !reviewLink || typeof reviewText === 'string',
    'reviewText must be set when reviewLink is provided',
  );

  assert(
    !onClick || reviewLink,
    'reviewLink must be set when onClick is provided',
  );

  const { loading } = useSkeleton();

  if (process.env.NODE_ENV !== 'production') {
    if (typeof weight !== 'undefined' && variant === 'starsOnly') {
      // eslint-disable-next-line no-console
      console.warn(
        dedent`
          The "weight" prop is not valid with the "starsOnly" variant as there is no visible text. Either remove the \`weight\` prop or choose an alternative \`variant\`.
             <Rating
            %c-  weight="strong"
            %c   variant="starsOnly"
             />
        `,
        'color: red',
        'color: inherit',
      );
    }
  }

  const stars = (
    <Box
      component="span"
      className={styles.inlineFlex}
      role="img"
      aria-label={
        ariaLabel || `${rating.toFixed(1)} out of ${ratingArr.length}`
      }
    >
      {variant === 'minimal' ? (
        <RatingStar
          percent={100}
          tone={tone === 'neutral' ? 'neutral' : 'brandAccent'}
        />
      ) : (
        ratingArr.map((_, position) => (
          <RatingStar
            key={position}
            percent={getPercent(rating, position)}
            tone={tone === 'neutral' ? 'neutral' : 'brandAccent'}
          />
        ))
      )}
    </Box>
  );

  const ratingText =
    variant !== 'starsOnly' ? (
      <Box component="span" paddingLeft={iconSlotSpace} aria-hidden={true}>
        {rating.toFixed(1)}
      </Box>
    ) : null;

  let reviewContent: string | ReactNode = null;

  if (reviewText) {
    reviewContent = reviewLink ? (
      <TextLink href={reviewLink} weight="weak" onClick={onClick}>
        {reviewText}
      </TextLink>
    ) : (
      reviewText
    );
  }

  const content = (
    <Text size={size} data={data} weight={weight}>
      {reviewContent ? (
        <Box component="span" className={styles.clip}>
          <Box component="span" className={styles.row}>
            <Box component="span" className={styles.group}>
              {stars}
              {ratingText}
            </Box>
            <Box component="span" className={styles.reviews}>
              {reviewContent}
            </Box>
          </Box>
        </Box>
      ) : (
        <>
          {stars}
          {ratingText}
        </>
      )}
    </Text>
  );

  return loading ? (
    <SkeletonPaint fitContent>{content}</SkeletonPaint>
  ) : (
    content
  );
};
