import assert from 'assert';

import { assignInlineVars } from '@vanilla-extract/dynamic';
import { type ReactNode, useMemo, useRef, useState } from 'react';

import { negativeMargin } from '../../css/negativeMargin/negativeMargin';
import type { UseIconProps } from '../../hooks/useIcon';
import { useIsomorphicLayoutEffect } from '../../hooks/useIsomorphicLayoutEffect';
import {
  type ChatTranslations,
  chat as defaultChatTranslations,
} from '../../translations/en';
import { Box } from '../Box/Box';
import { ButtonLoader } from '../Button/ButtonLoader';
import { ButtonIcon } from '../ButtonIcon/ButtonIcon';
import { ScrollContainer } from '../ScrollContainer/ScrollContainer';
import { IconArrow } from '../icons';
import buildDataAttributes, {
  type DataAttributeMap,
} from '../private/buildDataAttributes';

import {
  ChatContext,
  type ChatContextValue,
  type UserMessageAnchor,
  validUserMessageAnchors,
} from './ChatContext';
import { useAnchorChatMessage } from './anchorChatMessage';

import * as styles from './Chat.css';

export interface ChatProps {
  /**
   * The conversation to display. Typically a `ChatMessageList`, optionally
   * wrapped in layout components such as `Box` or `ContentBlock` to constrain
   * width or offset for a side panel while keeping the scroll area full width.
   */
  children: ReactNode;
  /**
   * Optional footer content rendered below the message list, such as a prompt
   * composer.
   */
  footer?: ReactNode;
  /**
   * Where the reader's latest message sits. `bottom` (default) pins new
   * messages to the end of the list. `top` aligns each new user message to the
   * top of the scroll container, so an assistant reply can stream in below it
   * without shifting the prompt.
   */
  userMessageAnchor?: UserMessageAnchor;
  translations?: Partial<ChatTranslations>;
  data?: DataAttributeMap;
}

const JumpToLatestIcon = ({ tone, size }: UseIconProps) => (
  <Box
    component="span"
    display="block"
    position="relative"
    width="full"
    height="full"
  >
    <Box
      component="span"
      display="block"
      position="absolute"
      inset={0}
      transition="fast"
      className={styles.jumpToLatestArrow}
    >
      <IconArrow direction="down" tone={tone} size={size} />
    </Box>
    <Box
      component="span"
      display="block"
      position="absolute"
      inset={0}
      transition="fast"
      className={styles.jumpToLatestLoader}
    >
      <ButtonLoader tone={tone} size={size} />
    </Box>
  </Box>
);

export const Chat = ({
  children,
  footer,
  userMessageAnchor = 'bottom',
  translations,
  data,
  ...restProps
}: ChatProps) => {
  const scrollerRef = useRef<HTMLElement>(null);
  const [jumpToLatestLeft, setJumpToLatestLeft] = useState<number>();
  const [isStreaming, setStreaming] = useState(false);

  assert(
    validUserMessageAnchors.includes(userMessageAnchor),
    `Chat userMessageAnchor of "${userMessageAnchor}" is not valid. It must be "top" or "bottom".`,
  );

  const { awayFromEnd, list, scrollToEnd, setList, updateTurns } =
    useAnchorChatMessage(scrollerRef);

  useIsomorphicLayoutEffect(() => {
    const scroller = scrollerRef.current;

    if (!scroller || !list) {
      return;
    }

    const syncJumpToLatestPosition = () => {
      const scrollerRect = scroller.getBoundingClientRect();
      const listRect = list.getBoundingClientRect();

      if (scrollerRect.width === 0 || listRect.width === 0) {
        return;
      }

      const center = listRect.left - scrollerRect.left + listRect.width / 2;

      setJumpToLatestLeft((current) =>
        current !== undefined && Math.abs(current - center) < 0.5
          ? current
          : center,
      );
    };

    syncJumpToLatestPosition();

    const observer = new ResizeObserver(syncJumpToLatestPosition);
    observer.observe(scroller);
    observer.observe(list);

    let ancestor = list.parentElement;
    while (ancestor && ancestor !== scroller) {
      observer.observe(ancestor);
      ancestor = ancestor.parentElement;
    }

    return () => observer.disconnect();
  }, [list]);

  const jumpToLatestRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    // Remove in favour of direct DOM attribute when we drop React 18 support
    jumpToLatestRef.current?.toggleAttribute('inert', !awayFromEnd);
  }, [awayFromEnd]);

  const hasFooter = Boolean(footer);
  const footerRef = useRef<HTMLDivElement>(null);
  const footerContentRef = useRef<HTMLDivElement>(null);

  // An auto-sizing field collapses for a moment while it measures itself.
  // Holding the footer at its content height stops the scroller growing into
  // that space, which would make the browser clamp its scroll position.
  useIsomorphicLayoutEffect(() => {
    const footerElement = footerRef.current;

    if (!footerElement || !footerContentRef.current) {
      return;
    }

    let frame = 0;
    let heldHeight = 0;
    const observer = new ResizeObserver(([{ contentRect }]) => {
      const hold = () => {
        heldHeight = contentRect.height;
        footerElement.style.minHeight = `${heldHeight}px`;
      };

      cancelAnimationFrame(frame);

      if (contentRect.height >= heldHeight) {
        hold();
      } else {
        // Shrinking resizes the scroller, which is also observed. Waiting a
        // frame avoids a ResizeObserver loop error.
        frame = requestAnimationFrame(hold);
      }
    });
    observer.observe(footerContentRef.current);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [hasFooter]);

  const resolvedTranslations = useMemo<ChatTranslations>(
    () =>
      translations
        ? { ...defaultChatTranslations, ...translations }
        : defaultChatTranslations,
    [translations],
  );

  const context = useMemo<ChatContextValue>(
    () => ({
      userMessageAnchor,
      hasFooter,
      setList,
      updateTurns,
      setStreaming,
      translations: resolvedTranslations,
    }),
    [
      userMessageAnchor,
      hasFooter,
      setList,
      updateTurns,
      setStreaming,
      resolvedTranslations,
    ],
  );

  return (
    <ChatContext.Provider value={context}>
      <Box
        display="flex"
        flexDirection="column"
        flexGrow={1}
        height="full"
        className={styles.minHeight}
        {...buildDataAttributes({ data, validateRestProps: restProps })}
      >
        <Box
          // Bleed left to match the small transparent ButtonIcon bleed, paired
          // with paddingLeft on scrollContent so the copy button hover state is
          // not clipped by ScrollContainer's horizontal overflow.
          className={[styles.minHeight, negativeMargin('left', 'xxsmall')]}
          position="relative"
          flexGrow={1}
          height="full"
        >
          <ScrollContainer
            ref={scrollerRef}
            direction="vertical"
            fadeSize="small"
          >
            <Box
              display="flex"
              flexDirection="column"
              justifyContent={
                userMessageAnchor === 'top' ? 'flexStart' : 'flexEnd'
              }
              paddingLeft="xxsmall"
              className={styles.scrollContent}
            >
              {children}
            </Box>
          </ScrollContainer>
          <Box
            ref={jumpToLatestRef}
            className={{
              [styles.jumpToLatest]: true,
              [styles.jumpToLatestHidden]: !awayFromEnd,
              [styles.jumpToLatestStreaming]: isStreaming,
            }}
            style={
              jumpToLatestLeft !== undefined
                ? assignInlineVars({
                    [styles.jumpToLatestLeft]: `${jumpToLatestLeft}px`,
                  })
                : undefined
            }
            transition="fast"
            borderRadius="full"
            boxShadow="medium"
            position="absolute"
            zIndex={1}
            opacity={awayFromEnd ? undefined : 0}
          >
            <ButtonIcon
              variant="solid"
              tone="neutral"
              icon={<JumpToLatestIcon />}
              label={resolvedTranslations.jumpToLatest}
              tooltipPlacement="top"
              onClick={() => {
                scrollToEnd();
                const target =
                  list?.lastElementChild instanceof HTMLElement
                    ? list.lastElementChild
                    : list;
                target?.focus({ preventScroll: true });
              }}
            />
          </Box>
        </Box>
        {footer ? (
          <Box ref={footerRef} flexShrink={0}>
            <Box ref={footerContentRef}>{footer}</Box>
          </Box>
        ) : null}
      </Box>
    </ChatContext.Provider>
  );
};
