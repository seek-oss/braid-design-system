import assert from 'assert';

import {
  isValidElement,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { useIsomorphicLayoutEffect } from '../../hooks/useIsomorphicLayoutEffect';
import flattenChildren from '../../utils/flattenChildren';
import { Box } from '../Box/Box';
import type { ReactNodeNoStrings } from '../private/ReactNodeNoStrings';
import buildDataAttributes, {
  type DataAttributeMap,
} from '../private/buildDataAttributes';

import { ChatContext } from './ChatContext';
import {
  type ChatMessageListSize,
  type ChatMessageListType,
  ChatMessageDayContext,
  ChatMessageListContext,
  validChatMessageListSizes,
  validChatMessageListTypes,
} from './ChatMessageListContext';
import { ChatMessageTurn } from './ChatMessageTurn';
import {
  getDayKey,
  parseSentDate,
  relativeTimeWindowMs,
} from './chatMessageDay';
import {
  type ChatMessageElement,
  type ChatMessageGroup,
  groupChatMessages,
} from './groupChatMessages';

import * as styles from './ChatMessageList.css';

// How often sent times are refreshed while a recent one is showing, so relative
// times ("2m ago") stay current, including those from `formatTimeStamp`.
const relativeTimeRefreshMs = 30 * 1000;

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
   * the turn's `name`. A message can customise or replace it with `avatar`.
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
   * Formats the sent time under a turn, in place of the default: a relative
   * time within the last 24 hours, and a 12-hour clock after that.
   * Use it to localise the time, or match a format shared across the app. It is
   * called again as time passes, so it can return a relative time.
   */
  formatTimeStamp?: (date: Date) => string;
  /**
   * Formats the exact date and time shown in a tooltip when hovering the sent
   * time under a turn, in place of the default. Assistive technology reads
   * this in place of the visible sent time.
   */
  formatExactTime?: (date: Date) => string;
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
  formatTimeStamp,
  formatExactTime,
  children,
  data,
  ...restProps
}: ChatMessageListProps) => {
  const chat = useContext(ChatContext);

  assert(
    chat,
    'ChatMessageList must be rendered inside a Chat. See the documentation for correct usage: https://seek-oss.github.io/braid-design-system/components/Chat',
  );

  const {
    userMessageAnchor,
    hasFooter,
    translations,
    setList,
    updateTurns,
    setStreaming,
  } = chat;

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
    'Only ChatMessage elements can be direct children of a ChatMessageList. See the documentation for correct usage: https://seek-oss.github.io/braid-design-system/components/Chat',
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

  // Register the turns after they render, so the scroller pins the latest one.
  useIsomorphicLayoutEffect(() => {
    updateTurns(anchorTurnIndex);
  }, [updateTurns, anchorTurnIndex, children]);

  useIsomorphicLayoutEffect(() => {
    setStreaming(isBusy);

    return () => setStreaming(false);
  }, [setStreaming, isBusy]);

  const latestSentTime = groups.reduce<number | undefined>((latest, group) => {
    const time = parseSentDate(group.sentDate)?.getTime();

    if (time === undefined) {
      return latest;
    }

    return latest === undefined || time > latest ? time : latest;
  }, undefined);

  const [now, setNow] = useState<Date | undefined>(undefined);

  // Dates are left out until this runs, so server and client markup match. It
  // runs before paint, and again when a newer message arrives.
  useIsomorphicLayoutEffect(() => {
    setNow(new Date());
  }, [latestSentTime]);

  const hasRecentMessage =
    now !== undefined &&
    latestSentTime !== undefined &&
    now.getTime() - latestSentTime < relativeTimeWindowMs;

  useEffect(() => {
    if (!hasRecentMessage) {
      return;
    }

    const interval = setInterval(() => {
      setNow(new Date());
    }, relativeTimeRefreshMs);

    return () => clearInterval(interval);
  }, [hasRecentMessage]);

  const daysStarted = daysStartedByGroup(groups);
  const context = useMemo(
    () => ({
      type,
      showAvatars,
      size,
      translations,
      formatDayStamp,
      formatTimeStamp,
      formatExactTime,
      now,
    }),
    [
      type,
      showAvatars,
      size,
      translations,
      formatDayStamp,
      formatTimeStamp,
      formatExactTime,
      now,
    ],
  );

  return (
    <Box
      role="log"
      aria-label={label}
      aria-busy={isBusy || undefined}
      tabIndex={0}
      outline="focus"
      display="flex"
      flexDirection="column"
      flexGrow={1}
      {...buildDataAttributes({ data, validateRestProps: restProps })}
    >
      {/*
        Small vertical padding keeps Capsize-trimmed text from clipping against
        the block-axis clip. The clip is set in the stylesheet, since the
        horizontal axis must stay visible for bled actions.
      */}
      <Box
        ref={setList}
        component="ol"
        display="flex"
        flexDirection="column"
        flexGrow={1}
        justifyContent={userMessageAnchor === 'top' ? 'flexStart' : 'flexEnd'}
        gap={size === 'small' ? 'large' : 'xlarge'}
        className={[
          styles.messages,
          hasFooter ? styles.messagesWithFooter[size] : undefined,
        ]}
      >
        <ChatMessageListContext.Provider value={context}>
          {groups.map((group, index) => (
            <ChatMessageDayContext.Provider
              key={group.key ?? index}
              value={now ? daysStarted[index] : null}
            >
              <ChatMessageTurn
                sender={group.sender}
                name={group.name}
                avatar={group.avatar}
                sentDate={group.sentDate}
                onCopy={group.onCopy}
                onFeedback={group.onFeedback}
                feedbackKey={group.feedbackKey}
                isLast={index === lastIndex}
              >
                {group.messages}
              </ChatMessageTurn>
            </ChatMessageDayContext.Provider>
          ))}
        </ChatMessageListContext.Provider>
      </Box>
    </Box>
  );
};
