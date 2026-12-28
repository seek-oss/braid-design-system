import { style } from '@vanilla-extract/css';
import { calc } from '@vanilla-extract/css-utils';
import { breakpoints } from 'braid-design-system/css';
import { root as hiddenVisually } from 'braid-src/lib/components/HiddenVisually/HiddenVisually.css';
import { vars } from 'braid-src/lib/themes/vars.css';

import { contentBlockXLWidth } from '../Navigation/navigationSizes';

export const link = style([
  hiddenVisually,
  {
    position: 'absolute',
    overflow: 'hidden',
    selectors: {
      '&:focus': {
        display: 'inline-block',
        clip: 'auto',
        height: 'auto',
        width: 'auto',
        overflow: 'visible',
        padding: vars.space.small,
        backgroundColor: vars.backgroundColor.surface,
        borderRadius: vars.borderRadius.standard,
        boxShadow: vars.shadow.small,
      },
    },
  },
]);

export const inlineLink = style([
  link,
  {
    selectors: {
      '&:focus': {
        top: 0,
        left: 0,
        marginLeft: calc.negate(vars.space.small),
      },
    },
    '@media': {
      [`screen and (min-width: ${breakpoints.wide}px)`]: {
        selectors: {
          '&:focus': {
            top: 'auto',
            bottom: '100%',
            marginBottom: vars.space.small,
          },
        },
      },
    },
  },
]);

export const wideOnly = style({
  '@media': {
    [`screen and (max-width: ${contentBlockXLWidth}px)`]: {
      display: 'none',
    },
  },
});

export const narrowOnly = style({
  '@media': {
    [`screen and (min-width: ${contentBlockXLWidth + 1}px)`]: {
      display: 'none',
    },
  },
});
