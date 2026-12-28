import { createVar, fallbackVar, keyframes, style } from '@vanilla-extract/css';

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
