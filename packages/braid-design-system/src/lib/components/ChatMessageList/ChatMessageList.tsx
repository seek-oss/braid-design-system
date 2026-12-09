import assert from 'assert';

import { isValidElement, useMemo, useRef } from 'react';

import {
  type ChatMessageListTranslations,
  chatMessageList,
} from '../../translations/en';
import flattenChildren from '../../utils/flattenChildren';
import { Box } from '../Box/Box';
import { ButtonIcon } from '../ButtonIcon/ButtonIcon';
import { ScrollContainer } from '../ScrollContainer/ScrollContainer';
import { IconArrow } from '../icons';
import type { ReactNodeNoStrings } from '../private/ReactNodeNoStrings';
import type { DataAttributeMap } from '../private/buildDataAttributes';

import {
  type ChatMessageListSize,
  type ChatMessageListType,
  ChatMessageDayContext,
  ChatMessageListContext,
  validChatMessageListSizes,
  validChatMessageListTypes,
} from './ChatMessageListContext';
import { ChatMessageTurn } from './ChatMessageTurn';
import { getDayKey, parseSentDate } from './chatMessageDay';
import {
  type ChatMessageElement,
  type ChatMessageGroup,
  groupChatMessages,
} from './groupChatMessages';
import { usePinChatToEnd } from './pinChatToEnd';

import * as styles from './ChatMessageList.css';

export interface ChatMessageListProps {
  label: string;
  /**
   * The kind of conversation. `group` shows the name above the messages of each
   * `participant` and `assistant` turn, to tell them apart. `direct` is for a
   * conversation with one other sender, so the name is not shown.
   * The name is still read by assistive technology in both.
   */
  type: ChatMessageListType;
  /**
   * Shows an `Avatar` beside each `participant` and `assistant` turn, made from
   * the turn's `name` and `imageUrl`. A message can replace it with `avatar`.
   */
  showAvatars?: boolean;
  /**
   * Sets the default text size and the padding of messages.
   * `small` uses `small` text and `small` padding. `standard` uses `standard`
   * text and `medium` padding.
   */
  size?: ChatMessageListSize;
  /**
   * Formats the label of each day stamp, in place of the default.
   * Use it to match a date format shared across the app.
   */
  formatDayStamp?: (date: Date) => string;
  /**
   * Formats the sent time under a turn, in place of the default.
   * Use it to match a time format shared across the app.
   */
  formatTime?: (date: Date) => string;
  translations?: ChatMessageListTranslations;
  children: ReactNodeNoStrings;
  data?: DataAttributeMap;
}

const isChatMessageElement = (
  child: ReturnType<typeof flattenChildren>[number],
) =>
  isValidElement(child) &&
  // @ts-expect-error __isChatMessage__ Braid custom property
  child.type.__isChatMessage__ === true;

/**
 * For each turn, the local day it starts, or null when it continues the previous day.
 * Turns with no dated message leave the current day unchanged.
 */
const daysStartedByGroup = (groups: ChatMessageGroup[]) => {
  let currentDay: string | undefined;

  return groups.map((group) => {
    const sentDate = parseSentDate(group.sentDate);

    if (!sentDate) {
      return null;
    }

    const day = getDayKey(sentDate);

    if (day === currentDay) {
      return null;
    }

    currentDay = day;

    return sentDate;
  });
};

export const ChatMessageList = ({
  label,
  type,
  showAvatars = false,
  size = 'small',
  formatDayStamp,
  formatTime,
  translations = chatMessageList,
  children,
  data,
  ...restProps
}: ChatMessageListProps) => {
  const scrollerRef = useRef<HTMLElement>(null);
  const logRef = useRef<HTMLElement>(null);

  const { awayFromEnd, scrollToEnd } = usePinChatToEnd(
    scrollerRef,
    logRef,
    children,
  );

  assert(
    typeof label === 'string' && label.length > 0,
    'ChatMessageList requires a label so the conversation has an accessible name.',
  );

  assert(
    validChatMessageListTypes.includes(type),
    `ChatMessageList type of "${type}" is not valid. It must be "direct" or "group".`,
  );

  assert(
    validChatMessageListSizes.includes(size),
    `ChatMessageList size of "${size}" is not valid. It must be "small" or "standard".`,
  );

  const flattened = flattenChildren(children);

  assert(
    flattened.every(isChatMessageElement),
    'Only ChatMessage elements can be direct children of a ChatMessageList. See the documentation for correct usage: https://seek-oss.github.io/braid-design-system/components/ChatMessageList',
  );

  const groups = groupChatMessages(flattened as ChatMessageElement[]);
  const daysStarted = daysStartedByGroup(groups);
  const context = useMemo(
    () => ({
      type,
      showAvatars,
      size,
      translations,
      formatDayStamp,
      formatTime,
    }),
    [type, showAvatars, size, translations, formatDayStamp, formatTime],
  );

  return (
    <Box
      className={styles.frame}
      position="relative"
      flexGrow={1}
      height="full"
    >
      <ScrollContainer ref={scrollerRef} direction="vertical" fadeSize="small">
        {/*
          End padding keeps the last message's actions inside the clip.
          Cropped text and touch targets can extend past their boxes, and
          clipping them here keeps that overflow from making the list scroll.
        */}
        <Box
          ref={logRef}
          component="ol"
          display="flex"
          flexDirection="column"
          justifyContent="flexEnd"
          gap="large"
          overflow="hidden"
          paddingBottom={styles.messageEndSpace}
          outline="focus"
          className={styles.messages}
          role="log"
          aria-label={label}
          tabIndex={0}
          data={data}
          {...restProps}
        >
          <ChatMessageListContext.Provider value={context}>
            {groups.map((group, index) => (
              <ChatMessageDayContext.Provider
                key={group.key ?? index}
                value={daysStarted[index]}
              >
                <ChatMessageTurn
                  sender={group.sender}
                  name={group.name}
                  avatar={group.avatar}
                  imageUrl={group.imageUrl}
                  sentDate={group.sentDate}
                  onCopy={group.onCopy}
                  onFeedback={group.onFeedback}
                >
                  {group.messages}
                </ChatMessageTurn>
              </ChatMessageDayContext.Provider>
            ))}
          </ChatMessageListContext.Provider>
        </Box>
      </ScrollContainer>
      <Box
        className={[
          styles.jumpToLatest,
          awayFromEnd ? undefined : styles.jumpToLatestHidden,
        ]}
        transition="fast"
        borderRadius="full"
        boxShadow="medium"
        position="absolute"
        zIndex={1}
        opacity={awayFromEnd ? undefined : 0}
        pointerEvents={awayFromEnd ? undefined : 'none'}
        aria-hidden={awayFromEnd ? undefined : true}
      >
        <ButtonIcon
          variant="solid"
          tone="neutral"
          icon={<IconArrow direction="down" />}
          label={translations.jumpToLatest}
          tooltipPlacement="top"
          tabIndex={awayFromEnd ? 0 : -1}
          onClick={scrollToEnd}
        />
      </Box>
    </Box>
  );
};
