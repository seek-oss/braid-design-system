import { keyframes, style } from '@vanilla-extract/css';

import { colorModeStyle } from '../../css/colorModeStyle';
import { animationDelayValueInMs } from '../private/animationDelayValueInMs';

import { vars } from '../../themes/vars.css';

export { animationDelayValueInMs };

const lightBone = vars.backgroundColor.neutralLight;
const lightSheen = vars.backgroundColor.surface;
const darkBone = vars.backgroundColor.neutral;
const darkSheen = vars.backgroundColor.neutralSoft;
const sheenBandWidth = '40vw';
const lineFillY = 'calc((1lh - 1cap) / 2)';
const lineFillCap = '1cap';
const lineFillPillMask = [
  'radial-gradient(circle closest-side at center, #000 100%, transparent 100%)',
  'radial-gradient(circle closest-side at center, #000 100%, transparent 100%)',
  'linear-gradient(#000, #000)',
].join(', ');
const lineFillPillSize = `${lineFillCap} ${lineFillCap}, ${lineFillCap} ${lineFillCap}, calc(100% - ${lineFillCap}) ${lineFillCap}`;
const lineFillPillPosition = `0 ${lineFillY}, 100% ${lineFillY}, calc(${lineFillCap} / 2) ${lineFillY}`;
const sheenTravel = keyframes({
  '0%': {
    backgroundPosition: `-${sheenBandWidth} 0`,
  },
  '100%': {
    backgroundPosition: `100vw 0`,
  },
});
const sheenHighlightStop = '36%';
const sheenFadeOutStop = '72%';
const sheenGradient = (bone: string, sheen: string) =>
  `linear-gradient(90deg, ${bone} 0%, ${sheen} ${sheenHighlightStop}, ${bone} ${sheenFadeOutStop})`;
const sheenHighlight = (sheen: string) =>
  `linear-gradient(90deg, transparent 0%, ${sheen} ${sheenHighlightStop}, transparent ${sheenFadeOutStop})`;

const sheenPassDuration = '2.8s';

export const shimmer = style([
  {
    overflow: 'hidden',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed',
    backgroundSize: `${sheenBandWidth} 100vh`,
    animation: `${sheenTravel} ${sheenPassDuration} linear infinite`,
  },
  colorModeStyle({
    lightMode: {
      backgroundColor: lightBone,
      backgroundImage: sheenGradient(lightBone, lightSheen),
    },
    darkMode: {
      backgroundColor: darkBone,
      backgroundImage: sheenGradient(darkBone, darkSheen),
    },
  }),
  {
    '@media': {
      'screen and (prefers-reduced-motion)': {
        animation: 'none',
        backgroundImage: 'none',
      },
    },
  },
]);

export const lineFill = style([
  {
    color: 'transparent',
    boxDecorationBreak: 'clone',
    WebkitBoxDecorationBreak: 'clone',
    backgroundRepeat: 'no-repeat',
    backgroundAttachment: 'fixed',
    backgroundSize: `${sheenBandWidth} 100vh`,
    backgroundPosition: `-${sheenBandWidth} 0`,
    animation: `${sheenTravel} ${sheenPassDuration} linear infinite`,
    maskImage: lineFillPillMask,
    maskRepeat: 'no-repeat',
    maskSize: lineFillPillSize,
    maskPosition: lineFillPillPosition,
    WebkitMaskImage: lineFillPillMask,
    WebkitMaskRepeat: 'no-repeat',
    WebkitMaskSize: lineFillPillSize,
    WebkitMaskPosition: lineFillPillPosition,
    '@media': {
      'screen and (prefers-reduced-motion)': {
        animation: 'none',
        backgroundImage: 'none',
      },
    },
  },
  colorModeStyle({
    lightMode: {
      backgroundColor: lightBone,
      backgroundImage: sheenHighlight(lightSheen),
    },
    darkMode: {
      backgroundColor: darkBone,
      backgroundImage: sheenHighlight(darkSheen),
    },
  }),
]);

// Multiplying leaves bones unchanged on white, and darkens them on tints.
export const blendOnLight = style(
  colorModeStyle({
    lightMode: {
      mixBlendMode: 'multiply',
    },
  }),
);

const fadeIn = keyframes({
  from: {
    opacity: 0,
  },
  to: {
    opacity: 1,
  },
});

export const delayVisibility = style({
  opacity: 0,
  animation: `${fadeIn} 0.25s ease-in ${animationDelayValueInMs}ms forwards`,
  '@media': {
    'screen and (prefers-reduced-motion)': {
      animation: 'none',
      opacity: 1,
    },
  },
});

export const typographyBar = style({
  position: 'absolute',
  inset: 0,
  fontFamily: vars.fontFamily,
});

export const widthFull = style({
  width: '100%',
});

export const emptyCopy = style({
  width: '24ch',
  maxWidth: '100%',
});

export const invisibleInFlow = style({
  visibility: 'hidden',
});

export const iconBone = style({
  width: '1cap',
  height: '1cap',
  borderRadius: vars.borderRadius.small,
});

export const fitContent = style({
  // Block, not inline-block: an inline-level wrapper sits in a line box and
  // takes on the parent's line height, making the bone taller than its content.
  display: 'block',
  width: 'fit-content',
  maxWidth: '100%',
  alignSelf: 'flex-start',
});
