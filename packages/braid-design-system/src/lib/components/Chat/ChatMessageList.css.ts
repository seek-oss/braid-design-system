import { globalStyle, style, styleVariants } from '@vanilla-extract/css';

import { vars } from '../../themes/vars.css';

/**
 * Stretch the list to the scrollport so a short conversation sits at the end.
 * Clip only the block axis: the slide in `anchorChatMessage` needs that clip,
 * while bled actions can still extend sideways into the space around the list.
 * Small vertical padding keeps Capsize-trimmed text from clipping at the top
 * and bottom edges of the list.
 */
export const messages = style({
  minHeight: '100%',
  overflowX: 'visible',
  overflowY: 'clip',
  paddingTop: vars.grid,
  paddingBottom: vars.grid,
});

/**
 * With a footer, the last message needs room before the footer. The space
 * follows the list gap for each size, so it is smaller in a `small` list.
 */
export const messagesWithFooter = styleVariants({
  standard: {},
  small: {},
});

globalStyle(`${messagesWithFooter.standard} > li:last-child`, {
  marginBottom: vars.space.xlarge,
});

globalStyle(`${messagesWithFooter.small} > li:last-child`, {
  marginBottom: vars.space.large,
});
