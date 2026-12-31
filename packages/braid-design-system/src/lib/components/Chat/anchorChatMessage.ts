import {
  type RefObject,
  useCallback,
  useContext,
  useRef,
  useState,
} from 'react';

import { useIsomorphicLayoutEffect } from '../../hooks/useIsomorphicLayoutEffect';
import { BraidTestProviderContext } from '../BraidTestProvider/BraidTestProviderContext';

import { root as messageRoot } from './ChatMessage.css';

const messageClass = messageRoot.split(' ').find(Boolean) ?? messageRoot;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const slideDuration = (distance: number) =>
  Math.min(400, Math.max(250, Math.abs(distance) * 0.8));

// A jump is a direct response to a click, so it runs faster than the ambient
// slide that follows streamed content.
const jumpDuration = (distance: number) =>
  Math.min(320, Math.max(200, Math.abs(distance) * 0.5));

// Starts at full speed, so the list moves on the first frame instead of
// waiting for the curve to build up.
const easeOut = (progress: number) => 1 - Math.pow(1 - progress, 3);

/**
 * Height of the turns in the list. The list is stretched to the scrollport,
 * so its own size stays put while new turns still fit.
 */
const measureContent = (list: HTMLElement) => {
  let top = Infinity;
  let bottom = -Infinity;
  let count = 0;

  for (const item of Array.from(list.children)) {
    if (!(item instanceof HTMLElement)) {
      continue;
    }

    count += 1;
    top = Math.min(top, item.offsetTop);
    bottom = Math.max(bottom, item.offsetTop + item.offsetHeight);
  }

  if (count === 0) {
    return 0;
  }

  return Math.round(bottom - top);
};

/**
 * Part of a growth that did not become new scroll room. End-aligned turns
 * use that part to sit further along the list, so they have to be moved
 * back and eased into place. The rest is covered by scrolling.
 */
export const slackBeyondScroll = (
  growth: number,
  previousScrollSize: number,
  nextScrollSize: number,
  clientSize: number,
) => {
  const previousRoom = Math.max(0, previousScrollSize - clientSize);
  const nextRoom = Math.max(0, nextScrollSize - clientSize);

  return Math.max(0, growth - Math.max(0, nextRoom - previousRoom));
};

/**
 * Shift the turns, not the list. A transform on the list becomes scrollable
 * overflow, which changes the scroll size mid-slide and restarts the animation.
 * The list clips the shifted turns instead.
 */
const setShift = (list: HTMLElement, y: number) => {
  const transform = y === 0 ? '' : `translate3d(0, ${y}px, 0)`;

  for (const item of Array.from(list.children)) {
    if (item instanceof HTMLElement) {
      item.style.transform = transform;
    }
  }
};

const endThreshold = 2;
const jumpToLatestThreshold = 20;

const distanceFromEnd = (scroller: HTMLElement) =>
  scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop;

const lastMessage = (list: HTMLElement) => {
  const messages = list.getElementsByClassName(messageClass);
  const message = messages[messages.length - 1];

  return message instanceof HTMLElement ? message : null;
};

const turnAt = (list: HTMLElement, index: number) => {
  const turn = list.children[index];

  return turn instanceof HTMLElement ? turn : null;
};

const targetForTurn = (turn: HTMLElement | null) => {
  if (!turn || turn.offsetHeight > 0) {
    return turn;
  }

  const message = turn.getElementsByClassName(messageClass)[0];

  return message instanceof HTMLElement ? message : turn;
};

/**
 * Extra trailing space needed below the last turn so the anchor turn can
 * scroll to the top of the scrollport (below the top fade), even when the
 * conversation is shorter than the scrollport.
 */
export const trailingSpaceForAnchor = (
  anchorToEndHeight: number,
  clientHeight: number,
  topOffset = 0,
) => Math.max(0, Math.ceil(clientHeight - topOffset - anchorToEndHeight));

/**
 * Distance from the anchor turn's layout top to the bottom of the last turn
 * (including its bottom margin). Uses subpixel-accurate bounding rects when
 * layout is present so fractional line heights cannot cause scrollHeight to
 * round 1px below the target scrollTop while content streams in.
 */
const measureAnchorToEnd = (
  anchor: HTMLElement,
  lastTurn: HTMLElement,
  scroller: HTMLElement,
  anchorTop: number,
  lastTurnMarginBottom: number,
  shiftY: number,
) => {
  const scrollerRect = scroller.getBoundingClientRect();
  const lastTurnRect = lastTurn.getBoundingClientRect();

  if (scrollerRect.height > 0 && lastTurnRect.height > 0) {
    const lastTurnBottom =
      lastTurnRect.bottom -
      shiftY -
      scrollerRect.top -
      scroller.clientTop +
      scroller.scrollTop;

    return lastTurnBottom + lastTurnMarginBottom - anchorTop;
  }

  return (
    lastTurn.offsetTop +
    lastTurn.offsetHeight +
    lastTurnMarginBottom -
    anchor.offsetTop
  );
};

/**
 * Layout position of a message in the scroller. offsetTop ignores a slide
 * transform, which would otherwise move the measured top mid-animation.
 */
const offsetWithin = (element: HTMLElement, ancestor: HTMLElement) => {
  let top = 0;
  let current: Element | null = element;

  while (current instanceof HTMLElement && current !== ancestor) {
    top += current.offsetTop;
    current = current.offsetParent;
  }

  return top;
};

/**
 * Distance the top fade covers. ScrollContainer reserves it as scroll
 * padding, which stays in place even while the fade is hidden at the top
 * of the list.
 */
const topFadeOffset = (scroller: HTMLElement) => {
  const size = Number.parseFloat(getComputedStyle(scroller).scrollPaddingTop);

  return Number.isFinite(size) ? size : 0;
};

/**
 * Scroll offset that reveals the latest message. A message taller than the
 * scrollport, or an anchor turn in top-aligned mode, opens below the top fade
 * so the mask does not cover its first line. A message that fits in
 * bottom-aligned mode, or one the reader has already followed to the end,
 * stays at the end.
 */
export const pinTarget = (
  messageTop: number,
  messageHeight: number,
  scrollHeight: number,
  clientHeight: number,
  readerAtEnd: boolean,
  topOffset = 0,
  alignToTop = false,
) => {
  const end = Math.max(0, scrollHeight - clientHeight);

  if (readerAtEnd || (!alignToTop && messageHeight <= clientHeight)) {
    return end;
  }

  return Math.min(end, Math.max(0, messageTop - topOffset));
};

/**
 * Keeps the latest message in view while the reader is following the end.
 * The first view jumps there. Later growth slides to reveal it, including
 * while the messages are still shorter than the list. A message taller than
 * the list opens below the top fade until the reader scrolls to its end.
 * When `anchorTurnIndex` is set (assistant conversations), the anchor turn
 * aligns to the top of the scrollport with dynamic trailing space below so
 * streamed content grows downward without shifting the prompt.
 * Scrolling away leaves that position in place until the reader returns to
 * the end. `awayFromEnd` is that gap, so the list can offer a jump back.
 * `scrollToEnd` returns there and starts following again.
 *
 * The list is registered with `setList` and its turns with `updateTurns`, both
 * called by ChatMessageList. Registering state is held here, so pinning starts
 * when the list mounts, even if it mounts after the scroller.
 */
export const useAnchorChatMessage = (
  scrollerRef: RefObject<HTMLElement | null>,
) => {
  const inTestProvider = useContext(BraidTestProviderContext);
  const [list, setListState] = useState<HTMLElement | null>(null);
  const observeItemsRef = useRef<() => void>(() => {});
  const pinnedScroll = useRef(-1);
  const pinnedContent = useRef(-1);
  const pinnedClient = useRef(-1);
  const hasPinned = useRef(false);
  const slideFrame = useRef(0);
  const shift = useRef(0);
  const released = useRef(false);
  const writingScroll = useRef(false);
  const ownedScroll = useRef<number | null>(null);
  const trackedMessage = useRef<HTMLElement | null>(null);
  const trackedAnchor = useRef<HTMLElement | null>(null);
  const hasTrailingAnchor = useRef(false);
  const basePaddingBottom = useRef<number | null>(null);
  const anchorTurnIndexRef = useRef<number | undefined>(undefined);
  const syncRef = useRef<() => void>(() => {});
  const observerRef = useRef<ResizeObserver | null>(null);
  const observedItemsRef = useRef<Set<Element>>(new Set());
  // Set only when the reader scrolls to the end. Pinning there ourselves
  // leaves this clear, so a message that grows past the list still opens
  // at its top.
  const readerAtEnd = useRef(false);
  const [awayFromEnd, setAwayFromEnd] = useState(false);
  // Last value passed to setState. Showing waits one frame so the hidden
  // styles can paint before the entrance runs.
  const renderedAway = useRef(false);
  const revealFrame = useRef(0);
  const scrollToEnd = useRef<() => void>(() => {});

  useIsomorphicLayoutEffect(() => {
    const scroller = scrollerRef.current;

    if (!scroller || !list) {
      return;
    }

    // The browser otherwise keeps a scroller that is already at the end
    // stuck to that end when content is added. That happens before we can
    // measure the gap, so a slide to reveal new content never starts.
    scroller.style.overflowAnchor = 'none';

    const syncTrailingSpace = () => {
      const currentAnchorIndex = anchorTurnIndexRef.current;

      if (currentAnchorIndex === undefined || !hasTrailingAnchor.current) {
        if (list.style.paddingBottom !== '') {
          list.style.paddingBottom = '';
        }
        return;
      }

      const anchor = turnAt(list, currentAnchorIndex);
      const lastTurn = turnAt(list, list.children.length - 1);

      if (!anchor || !lastTurn) {
        if (list.style.paddingBottom !== '') {
          list.style.paddingBottom = '';
        }
        return;
      }

      const lastTurnMarginBottom =
        Number.parseFloat(getComputedStyle(lastTurn).marginBottom) || 0;
      const anchorTop = offsetWithin(anchor, scroller);
      const anchorToEndHeight = measureAnchorToEnd(
        anchor,
        lastTurn,
        scroller,
        anchorTop,
        lastTurnMarginBottom,
        shift.current,
      );
      const desiredPadding = trailingSpaceForAnchor(
        anchorToEndHeight,
        scroller.clientHeight,
        Math.min(anchorTop, topFadeOffset(scroller)),
      );

      if (basePaddingBottom.current === null) {
        list.style.paddingBottom = '';
        const computed = Number.parseFloat(
          getComputedStyle(list).paddingBottom,
        );
        basePaddingBottom.current = Number.isFinite(computed) ? computed : 0;
      }

      if (desiredPadding <= basePaddingBottom.current) {
        if (list.style.paddingBottom !== '') {
          list.style.paddingBottom = '';
        }
        return;
      }

      const heightBefore = scroller.clientHeight;
      list.style.paddingBottom = `${desiredPadding}px`;

      // If the scroll container itself grew with the padding, it has no fixed
      // height constraint. Clear the padding so the list stays at its natural height.
      if (scroller.clientHeight > heightBefore) {
        list.style.paddingBottom = '';
      }
    };

    const moveTurns = (y: number) => {
      shift.current = y;
      setShift(list, y);
    };

    const writeScroll = (value: number) => {
      writingScroll.current = true;
      scroller.scrollTop = value;
      ownedScroll.current = scroller.scrollTop;
      writingScroll.current = false;
    };

    const readTarget = () => {
      const currentAnchorIndex = anchorTurnIndexRef.current;
      const alignToTop = currentAnchorIndex !== undefined;
      const targetElement = alignToTop
        ? targetForTurn(turnAt(list, currentAnchorIndex))
        : lastMessage(list);

      return pinTarget(
        targetElement ? offsetWithin(targetElement, scroller) : 0,
        targetElement ? targetElement.offsetHeight : 0,
        scroller.scrollHeight,
        scroller.clientHeight,
        readerAtEnd.current,
        topFadeOffset(scroller),
        alignToTop,
      );
    };

    const jumpToTarget = () => {
      writeScroll(readTarget());
    };

    // Show on the next frame so the hidden state paints first and the
    // entrance transition can run. Hiding is immediate, so the exit starts
    // from the current frame. Tests skip the wait.
    const syncAway = (sliding: boolean) => {
      const away =
        !sliding && distanceFromEnd(scroller) > jumpToLatestThreshold;

      if (away === renderedAway.current && revealFrame.current === 0) {
        return;
      }

      cancelAnimationFrame(revealFrame.current);
      revealFrame.current = 0;

      if (
        !away ||
        inTestProvider ||
        typeof requestAnimationFrame !== 'function'
      ) {
        renderedAway.current = away;
        setAwayFromEnd(away);
        return;
      }

      revealFrame.current = requestAnimationFrame(() => {
        revealFrame.current = 0;

        if (distanceFromEnd(scroller) <= jumpToLatestThreshold) {
          return;
        }

        renderedAway.current = true;
        setAwayFromEnd(true);
      });
    };

    const stopSlide = () => {
      cancelAnimationFrame(slideFrame.current);
      slideFrame.current = 0;
      moveTurns(0);
    };

    const slideToTarget = (slack: number, jump = false) => {
      cancelAnimationFrame(slideFrame.current);
      slideFrame.current = 0;

      const startY = shift.current + slack;
      const startTop = scroller.scrollTop;
      const distance = Math.abs(startY) + Math.abs(readTarget() - startTop);

      // Shift before the first paint, so growth that fits in the free space
      // does not appear and then move.
      moveTurns(startY);

      if (
        distance === 0 ||
        prefersReducedMotion() ||
        inTestProvider ||
        typeof requestAnimationFrame !== 'function'
      ) {
        moveTurns(0);
        jumpToTarget();
        syncAway(false);
        return;
      }

      // Claim the current scroll position so a browser-queued scroll event
      // from layout clamping (e.g. content shrinking above the new turn
      // before syncTrailingSpace restores scrollHeight) is not mistaken for
      // user scrolling before the first animation frame runs.
      ownedScroll.current = startTop;

      const duration = jump ? jumpDuration(distance) : slideDuration(distance);
      // The first callback can be late if the page was busy. Start the clock
      // then, so that delay does not skip the beginning of the slide.
      let startTime: number | undefined;

      const step = (now: number) => {
        startTime ??= now;
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = easeOut(progress);
        const target = readTarget();

        moveTurns(startY * (1 - eased));
        writeScroll(startTop + (target - startTop) * eased);

        if (progress < 1) {
          slideFrame.current = requestAnimationFrame(step);
          return;
        }

        slideFrame.current = 0;
        moveTurns(0);
        jumpToTarget();
        syncAway(false);
      };

      slideFrame.current = requestAnimationFrame(step);
    };

    const pinToEnd = (observedResize = false) => {
      const currentAnchorIndex = anchorTurnIndexRef.current;
      const alignToTop = currentAnchorIndex !== undefined;

      // Streaming mode: align new turns to the top and do not pin to end as
      // content streams in below.
      if (alignToTop) {
        const anchor = turnAt(list, currentAnchorIndex);
        const anchorChanged = anchor !== trackedAnchor.current;

        if (hasPinned.current && anchorChanged) {
          hasTrailingAnchor.current = true;
        }

        syncTrailingSpace();

        pinnedScroll.current = scroller.scrollHeight;
        pinnedContent.current = measureContent(list);
        pinnedClient.current = scroller.clientHeight;

        if (!hasPinned.current) {
          hasPinned.current = true;
          trackedAnchor.current = anchor;
          released.current = false;
          stopSlide();
          jumpToTarget();
          syncAway(false);
          return;
        }

        if (anchorChanged) {
          trackedAnchor.current = anchor;
          readerAtEnd.current = false;
          released.current = false;
          slideToTarget(0);
          syncAway(slideFrame.current !== 0);
          return;
        }

        // If content below the anchor shrank (e.g. a thinking indicator
        // swapping to a shorter first line), the browser may have clamped
        // scrollTop before syncTrailingSpace restored scrollHeight.
        if (!released.current && slideFrame.current === 0) {
          jumpToTarget();
        }

        syncAway(slideFrame.current !== 0);
        return;
      }

      hasTrailingAnchor.current = false;
      trackedAnchor.current = null;
      syncTrailingSpace();

      const nextScroll = scroller.scrollHeight;
      const nextContent = measureContent(list);
      const nextClient = scroller.clientHeight;
      // Wait for the observer to report a resize, as a field in the footer can
      // still be measuring itself when the list renders.
      const resized = observedResize && nextClient !== pinnedClient.current;

      if (
        !resized &&
        nextScroll === pinnedScroll.current &&
        nextContent === pinnedContent.current
      ) {
        syncAway(slideFrame.current !== 0);
        return;
      }

      const grew =
        nextContent > pinnedContent.current ||
        nextScroll > pinnedScroll.current;
      const slack = slackBeyondScroll(
        Math.max(0, nextContent - pinnedContent.current),
        pinnedScroll.current,
        nextScroll,
        scroller.clientHeight,
      );
      // Measured with the previous height, so a scrollport that shrank since
      // (e.g. a footer growing) is not mistaken for the reader leaving the end.
      const previousEnd = Math.max(
        0,
        pinnedScroll.current - pinnedClient.current,
      );
      const following =
        !released.current &&
        (slideFrame.current !== 0 ||
          shift.current !== 0 ||
          scroller.scrollTop >= previousEnd - endThreshold);

      pinnedScroll.current = nextScroll;
      pinnedContent.current = nextContent;
      pinnedClient.current = nextClient;

      const message = lastMessage(list);

      if (message !== trackedMessage.current) {
        trackedMessage.current = message;
        readerAtEnd.current = false;
      }

      // The first view jumps. Later growth follows only while the reader
      // is still at the end, or at the top of a tall message we opened.
      if (!hasPinned.current) {
        hasPinned.current = true;
        released.current = false;
        stopSlide();
        jumpToTarget();
        syncAway(false);
        return;
      }

      if (!grew || !following) {
        if (!following) {
          stopSlide();
        } else if (resized && slideFrame.current === 0) {
          // Go to the end rather than the pin target, which would jump to the
          // top of a message that no longer fits in the smaller scrollport.
          writeScroll(Math.max(0, nextScroll - nextClient));
        }
        syncAway(slideFrame.current !== 0);
        return;
      }

      slideToTarget(slack);
      syncAway(slideFrame.current !== 0);
    };

    syncRef.current = () => pinToEnd();

    scrollToEnd.current = () => {
      stopSlide();
      released.current = false;
      readerAtEnd.current = true;
      slideToTarget(0, true);
      syncAway(slideFrame.current !== 0);
    };

    const onScroll = () => {
      if (writingScroll.current) {
        return;
      }

      if (
        ownedScroll.current !== null &&
        Math.abs(scroller.scrollTop - ownedScroll.current) <= endThreshold
      ) {
        return;
      }

      ownedScroll.current = null;
      const atEnd = distanceFromEnd(scroller) <= endThreshold;
      released.current = !atEnd;
      readerAtEnd.current = atEnd;

      if (!atEnd) {
        stopSlide();
      }

      syncAway(false);
    };

    scroller.addEventListener('scroll', onScroll);

    const observer = new ResizeObserver(() => pinToEnd(true));
    observerRef.current = observer;
    observer.observe(scroller);

    // Observes the turns the list rendered before this effect ran. A list
    // registers its turns in its own layout effect, which runs first.
    const observeItems = () => {
      const currentItems = new Set(Array.from(list.children));

      for (const item of observedItemsRef.current) {
        if (!currentItems.has(item)) {
          observer.unobserve(item);
          observedItemsRef.current.delete(item);
        }
      }

      for (const item of currentItems) {
        if (!observedItemsRef.current.has(item)) {
          observer.observe(item);
          observedItemsRef.current.add(item);
        }
      }
    };

    observeItemsRef.current = observeItems;
    observeItems();
    pinToEnd();

    return () => {
      scroller.removeEventListener('scroll', onScroll);
      observer.disconnect();
      observerRef.current = null;
      observeItemsRef.current = () => {};
      observedItemsRef.current.clear();
      syncRef.current = () => {};
      cancelAnimationFrame(revealFrame.current);
      revealFrame.current = 0;
      cancelAnimationFrame(slideFrame.current);
      slideFrame.current = 0;
      setShift(list, 0);
      list.style.paddingBottom = '';

      // The next list is a new conversation, so it opens on its latest message
      // instead of keeping the position the reader left in this one.
      pinnedScroll.current = -1;
      pinnedContent.current = -1;
      pinnedClient.current = -1;
      hasPinned.current = false;
      shift.current = 0;
      released.current = false;
      ownedScroll.current = null;
      trackedMessage.current = null;
      trackedAnchor.current = null;
      hasTrailingAnchor.current = false;
      basePaddingBottom.current = null;
      readerAtEnd.current = false;
    };
  }, [inTestProvider, list, scrollerRef]);

  const setList = useCallback((node: HTMLElement | null) => {
    setListState(node);
  }, []);

  const updateTurns = useCallback((nextAnchorTurnIndex?: number) => {
    anchorTurnIndexRef.current = nextAnchorTurnIndex;
    observeItemsRef.current();
    syncRef.current();
  }, []);

  return {
    awayFromEnd,
    list,
    scrollToEnd: () => {
      scrollToEnd.current();
    },
    setList,
    updateTurns,
  };
};
