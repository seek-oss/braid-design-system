import {
  pinTarget,
  slackBeyondScroll,
  trailingSpaceForAnchor,
} from './anchorChatMessage';

describe('slackBeyondScroll', () => {
  it('moves the whole growth when the list is not scrolling yet', () => {
    expect(slackBeyondScroll(48, 280, 280, 280)).toBe(48);
  });

  it('leaves the growth to scroll once the list already overflows', () => {
    expect(slackBeyondScroll(48, 400, 448, 280)).toBe(0);
  });

  it('splits the growth when a message crosses the end of the list', () => {
    expect(slackBeyondScroll(50, 280, 320, 280)).toBe(10);
  });
});

describe('pinTarget', () => {
  it('aligns a message that fits to the end of the list', () => {
    expect(pinTarget(400, 80, 800, 280, false)).toBe(520);
  });

  it('opens a message taller than the list below the top fade', () => {
    expect(pinTarget(120, 500, 800, 280, false, 40)).toBe(80);
  });

  it('stays at the top when the message starts inside the fade', () => {
    expect(pinTarget(24, 500, 800, 280, false, 40)).toBe(0);
  });

  it('keeps a message that only just fits at the end', () => {
    expect(pinTarget(120, 280, 800, 280, false)).toBe(520);
  });

  it('stays at the end once the reader has followed a tall message there', () => {
    expect(pinTarget(120, 500, 800, 280, true)).toBe(520);
  });

  it('does not scroll past the end when the message top is already in view', () => {
    expect(pinTarget(0, 500, 800, 280, false)).toBe(0);
  });

  it('aligns a short turn to the top fade when alignToTop is set', () => {
    expect(pinTarget(200, 80, 440, 280, false, 40, true)).toBe(160);
  });

  it('stays at the top of the anchor turn while streamed content overflows', () => {
    expect(pinTarget(200, 400, 600, 280, false, 40, true)).toBe(160);
  });

  it('follows the end in top-aligned mode once the reader scrolls to the end', () => {
    expect(pinTarget(200, 400, 600, 280, true, 40, true)).toBe(320);
  });
});

describe('trailingSpaceForAnchor', () => {
  it('fills the remaining viewport below a short anchor turn', () => {
    expect(trailingSpaceForAnchor(80, 280, 40)).toBe(160);
  });

  it('shrinks as streamed content grows below the anchor turn', () => {
    expect(trailingSpaceForAnchor(200, 280, 40)).toBe(40);
  });

  it('returns zero once the anchor and streamed content fill the viewport', () => {
    expect(trailingSpaceForAnchor(240, 280, 40)).toBe(0);
    expect(trailingSpaceForAnchor(400, 280, 40)).toBe(0);
  });

  it('rounds up fractional heights so scrollHeight never falls 1px short of the anchor target', () => {
    expect(trailingSpaceForAnchor(129.33, 280, 40)).toBe(111);
  });
});
