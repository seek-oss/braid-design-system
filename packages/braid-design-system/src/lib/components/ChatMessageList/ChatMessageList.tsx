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
import buildDataAttributes, {
  type DataAttributeMap,
} from '../private/buildDataAttributes';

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

const validUserMessageAnchors = ['top', 'bottom'] as const;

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
   * the turn's `name` and `avatarUrl`. A message can replace it with `avatar`.
   */
  showAvatars?: boolean;
  /**
   * Sets the default text size and the padding of messages.
   * `standard` (default) uses `standard` text and `medium` padding. `small`
   * uses `small` text and `small` padding.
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
  /**
   * Where the reader's latest message sits. `bottom` (default) pins new
   * messages to the end of the list. `top` aligns each new user message to the
   * top of the scroll container, so an assistant reply can stream in below it
   * without shifting the prompt.
   */
  userMessageAnchor?: 'top' | 'bottom';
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
  size = 'standard',
  formatDayStamp,
  formatTime,
  userMessageAnchor = 'bottom',
  translations = chatMessageList,
  children,
  data,
  ...restProps
}: ChatMessageListProps) => {
  const scrollerRef = useRef<HTMLElement>(null);
  const logRef = useRef<HTMLElement>(null);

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

  assert(
    validUserMessageAnchors.includes(userMessageAnchor),
    `ChatMessageList userMessageAnchor of "${userMessageAnchor}" is not valid. It must be "top" or "bottom".`,
  );

  const flattened = flattenChildren(children);

  assert(
    flattened.every(isChatMessageElement),
    'Only ChatMessage elements can be direct children of a ChatMessageList. See the documentation for correct usage: https://seek-oss.github.io/braid-design-system/components/ChatMessageList',
  );

  const groups = groupChatMessages(flattened as ChatMessageElement[]);
  const isBusy = groups.some((group) =>
    group.messages.some(
      (message) =>
        isValidElement<{ streaming?: boolean }>(message) &&
        message.props.streaming === true,
    ),
  );
  const lastIndex = groups.length - 1;
  let anchorTurnIndex: number | undefined;

  if (userMessageAnchor === 'top' && lastIndex >= 0) {
    anchorTurnIndex =
      groups[lastIndex].sender === 'assistant' &&
      groups[lastIndex - 1]?.sender === 'user'
        ? lastIndex - 1
        : lastIndex;
  }

  const { awayFromEnd, scrollToEnd } = usePinChatToEnd(
    scrollerRef,
    logRef,
    children,
    anchorTurnIndex,
  );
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
          justifyContent={userMessageAnchor === 'top' ? 'flexStart' : 'flexEnd'}
          gap={size === 'small' ? 'large' : 'xlarge'}
          overflow="hidden"
          padding={styles.preventOverflowClip}
          outline="focus"
          className={styles.messages}
          role="log"
          aria-label={label}
          aria-busy={isBusy || undefined}
          tabIndex={0}
          {...buildDataAttributes({ data, validateRestProps: restProps })}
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
                  avatarUrl={group.avatarUrl}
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
