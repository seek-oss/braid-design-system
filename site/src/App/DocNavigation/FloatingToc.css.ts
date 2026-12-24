import { style } from '@vanilla-extract/css';
import { calc } from '@vanilla-extract/css-utils';
import { colorModeStyle } from 'braid-src/lib/css/colorModeStyle';
import { vars } from 'braid-src/lib/themes/vars.css';

import { contentBlockXLWidth } from '../Navigation/navigationSizes';

const slideInMs = 250;
const slideOutMs = 180;
const slideEase = 'cubic-bezier(0.2, 0, 0, 1)';

export const container = style({
  transition: 'opacity 200ms ease',
  '@media': {
    [`screen and (min-width: ${contentBlockXLWidth + 1}px)`]: {
      display: 'none',
    },
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
});

export const slideIn = style({
  transform: 'translateX(0)',
  opacity: 1,
  transition: `transform ${slideInMs}ms ${slideEase}, opacity ${slideInMs}ms ease`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  },
});

export const slideOut = style({
  transform: `translateX(calc(100% + ${vars.space.medium}))`,
  opacity: 0,
  pointerEvents: 'none',
  transition: `transform ${slideOutMs}ms ${slideEase}, opacity ${slideOutMs}ms ease`,
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      transform: 'none',
      transition: 'none',
    },
  },
});

export const minimapLine = style([
  colorModeStyle({
    lightMode: {
      backgroundColor: vars.borderColor.neutralLight,
    },
    darkMode: {
      backgroundColor: vars.borderColor.neutral,
    },
  }),
  {
    height: '4px',
    width: '24px',
    borderRadius: '2px',
    transition: 'background-color 150ms ease',
  },
]);

export const minimapLineChild = style({
  width: '16px',
});

export const minimapLineActive = style(
  colorModeStyle({
    lightMode: {
      backgroundColor: vars.foregroundColor.neutral,
    },
    darkMode: {
      backgroundColor: vars.foregroundColor.neutralInverted,
    },
  }),
);

export const tocWindow = style({
  minWidth: '220px',
  maxWidth: calc.subtract('100vw', calc.multiply(vars.space.medium, 2)),
});

export const windowScroll = style({
  maxHeight: '60vh',
});
