import { createVar, fallbackVar, style } from '@vanilla-extract/css';

import { vars } from '../../themes/vars.css';

export const root = style({
  minHeight: 0,
});

/**
 * Wraps the scroll container and jump-to-latest button. `minHeight: 0` lets
 * this flex child shrink inside the Chat column so the scroll container
 * overflows instead of pushing the frame past its parent.
 */
export const frame = style({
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
