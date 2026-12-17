import {
  createVar,
  fallbackVar,
  globalStyle,
  keyframes,
  style,
} from '@vanilla-extract/css';

import { darkMode } from '../../css/atoms/sprinkles.css';
import { tone } from '../../css/typography.css';
import { vars } from '../../themes/vars.css';

// Marks the message root so the list can align a tall message to its top.
export const root = style({});

export const bubble = style({
  maxWidth: '85%',
});

export const radius = {
  user: style({
    borderBottomRightRadius: vars.borderRadius.small,
  }),
  userJoined: style({
    borderTopRightRadius: vars.borderRadius.small,
    borderBottomRightRadius: vars.borderRadius.small,
  }),
  start: style({
    borderBottomLeftRadius: vars.borderRadius.small,
  }),
  startJoined: style({
    borderTopLeftRadius: vars.borderRadius.small,
    borderBottomLeftRadius: vars.borderRadius.small,
  }),
};

// Marker for user bubbles. Text sets `color` from its tone class and discards
// `className`, so the override targets that class. On a dark background the
// `brandAccent` tone resolves to the light foreground token.
// `globalStyle` cannot nest the selectors `colorModeStyle` returns, so this
// uses the same `html${darkMode}` condition directly.
export const text = style({});

globalStyle(`html${darkMode} ${text} ${tone.neutral}`, {
  color: vars.foregroundColor.brandAccentLight,
});

const fadeIn = keyframes({ from: { opacity: 0 } });

// Each streamed word waits for its place in the reveal. Set per word on the span.
export const streamingWordDelay = createVar();

export const streamingWord = style({
  animation: `${fadeIn} 120ms linear backwards`,
  animationDelay: fallbackVar(streamingWordDelay, '0ms'),
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      animation: 'none',
    },
  },
});
