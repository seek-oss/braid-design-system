import { createVar, fallbackVar, style } from '@vanilla-extract/css';

import { vars } from '../../themes/vars.css';

/**
 * Lets flex children shrink inside the Chat column so the scroll container
 * overflows instead of pushing past its parent.
 */
export const minHeight = style({
  minHeight: 0,
});

/**
 * Stretches to at least the scrollport height so short conversations sit at
 * the bottom when `userMessageAnchor="bottom"`, even when the consumer wraps
 * `ChatMessageList` in layout elements like `Box` or `ContentBlock`.
 */
export const scrollContent = style({
  minHeight: '100%',
});

export const jumpToLatestLeft = createVar();

/**
 * The transition stays on this class. The hidden class only sets the
 * off-screen destination. Removing it returns to the initial transform,
 * so the entrance runs backwards on the way out.
 */
export const jumpToLatest = style({
  width: 'fit-content',
  transformOrigin: 'center',
  left: fallbackVar(jumpToLatestLeft, '50%'),
  bottom: vars.space.medium,
  transform: 'translateX(-50%)',
  pointerEvents: 'auto',
  '@media': {
    'screen and (prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
});

export const jumpToLatestHidden = style({
  transform: `translate(-50%, ${vars.space.small}) scale(0.8)`,
  pointerEvents: 'none',
});

export const jumpToLatestStreaming = style({});

const jumpToLatestIcon = style({
  '@media': {
    'screen and (prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
});

export const jumpToLatestArrow = style([
  jumpToLatestIcon,
  {
    selectors: {
      [`${jumpToLatestStreaming}:not(:hover):not(:focus-within) &`]: {
        opacity: 0,
        transform: 'scale(0.6)',
      },
    },
  },
]);

export const jumpToLatestLoader = style([
  jumpToLatestIcon,
  {
    opacity: 0,
    transform: 'scale(0.6)',
    selectors: {
      [`${jumpToLatestStreaming}:not(:hover):not(:focus-within) &`]: {
        opacity: 1,
        transform: 'none',
      },
    },
  },
]);
