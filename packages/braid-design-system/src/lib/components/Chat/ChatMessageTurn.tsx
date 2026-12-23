import assert from 'assert';

import { assignInlineVars } from '@vanilla-extract/dynamic';
import {
  cloneElement,
  type ReactElement,
  type ReactNode,
  isValidElement,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

import flattenChildren from '../../utils/flattenChildren';
import { Avatar, type AvatarProps } from '../Avatar/Avatar';
import { Badge } from '../Badge/Badge';
import { Box } from '../Box/Box';
import { ButtonIcon } from '../ButtonIcon/ButtonIcon';
import { HiddenVisually } from '../HiddenVisually/HiddenVisually';
import { Inline } from '../Inline/Inline';
import { Text } from '../Text/Text';
import { TooltipRenderer } from '../TooltipRenderer/TooltipRenderer';
import { IconCopy, IconThumb, IconTick } from '../icons';
import { Announcement } from '../private/Announcement/Announcement';
import { DefaultTextPropsProvider } from '../private/defaultTextProps';

import {
  ChatMessageDayContext,
  ChatMessageListContext,
} from './ChatMessageListContext';
import {
  type ChatMessageFeedback,
  type ChatMessageSender,
  ChatMessageTurnContext,
} from './ChatMessageTurnContext';
import {
  type ChatMessageSentDate,
  formatDayLabel,
  formatExactSentTime,
  formatSentTime,
  getDayKey,
  parseSentDate,
} from './chatMessageDay';
import type { ChatMessageElement } from './groupChatMessages';

import * as styles from './ChatMessageTurn.css';

interface ChatMessageTurnProps {
  sender: ChatMessageSender;
  name?: string;
  avatar?: ReactNode;
  sentDate?: ChatMessageSentDate;
  onCopy?: () => void | Promise<void>;
  onFeedback?: (feedback: ChatMessageFeedback | undefined) => void;
  /** Identifies the message `onFeedback` is for. */
  feedbackKey?: string | null;
  isLast?: boolean;
  children: ReactNode;
}

// How long the copy button shows it has copied.
const copiedDuration = 4000;

const isBraidAvatar = (
  avatar: ReactNode,
): avatar is ReactElement<AvatarProps> =>
  isValidElement<AvatarProps>(avatar) &&
  // @ts-expect-error __isAvatar__ Braid custom property
  avatar.type.__isAvatar__ === true;

const isPromiseLike = (value: unknown): value is PromiseLike<unknown> =>
  typeof value === 'object' &&
  value !== null &&
  typeof (value as { then?: unknown }).then === 'function';

const avatarForTurn = (avatar: ReactNode, name: string | undefined) => {
  if (!isBraidAvatar(avatar)) {
    return avatar;
  }

  assert(
    avatar.props.size === undefined,
    'ChatMessage avatar sets the Avatar size so it lines up with the surrounding messages. Remove the size prop.',
  );

  return cloneElement(avatar, {
    size: styles.avatarSize,
    name: avatar.props.name ?? name,
  });
};

/**
 * Renders one turn from the messages in its group. ChatMessageList builds the
 * turns, so this is not used directly.
 */
export const ChatMessageTurn = ({
  sender,
  name,
  avatar,
  sentDate,
  onCopy,
  onFeedback,
  feedbackKey,
  isLast = false,
  children,
}: ChatMessageTurnProps) => {
  const list = useContext(ChatMessageListContext);
  const dayStarted = useContext(ChatMessageDayContext);
  const [response, setResponse] = useState<{
    messageKey: string | null | undefined;
    feedback: ChatMessageFeedback | undefined;
  }>();
  // A later message can join the turn and take over its feedback buttons, so a
  // response only applies to the message it was given for.
  const feedback =
    response?.messageKey === feedbackKey ? response?.feedback : undefined;
  const [copied, setCopied] = useState(false);
  const copiedTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copying = useRef(false);
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;

    return () => {
      mounted.current = false;
      clearTimeout(copiedTimeout.current);
    };
  }, []);

  const chatMessages = flattenChildren(children).filter(
    isValidElement,
  ) as ChatMessageElement[];
  const isStreaming = chatMessages.some(
    (message) => message.props.streaming === true,
  );
  const [hasStreamed, setHasStreamed] = useState(isStreaming);

  if (isStreaming && !hasStreamed) {
    setHasStreamed(true);
  }

  if (!list) {
    return null;
  }

  const {
    type,
    showAvatars,
    size,
    translations,
    formatDayStamp,
    formatTimeStamp,
    formatExactTime,
    now,
  } = list;
  // Names, sent times and system text are `small` in the default size. The
  // `small` size scales them down to `xsmall`.
  const captionSize = size === 'standard' ? 'small' : 'xsmall';

  const date = parseSentDate(sentDate);

  assert(
    showAvatars || avatar === undefined,
    'ChatMessage avatar is only available when ChatMessageList showAvatars is set.',
  );

  assert(
    sender !== 'user' || avatar === undefined,
    'ChatMessage avatar is for participant and assistant messages. User turns stay end-aligned.',
  );

  assert(
    sender !== 'system' || avatar === undefined,
    'ChatMessage avatar is for participant and assistant messages. System turns are centered text.',
  );

  const showsIdentity = sender === 'participant' || sender === 'assistant';
  const resolvedAvatar =
    showAvatars && showsIdentity && name !== undefined
      ? (avatar ?? <Avatar name={name} />)
      : undefined;
  const showName = type === 'group' && showsIdentity;
  // Assistant and system text have no bubble padding, so they use the `small`
  // space. A tighter gap is only for user and participant bubbles that join.
  const open = sender === 'assistant' || sender === 'system';
  const listGap = open ? 'small' : 'xsmall';
  const openStackGap = size === 'small' ? 'small' : 'medium';
  const showSent =
    (sender === 'user' || sender === 'participant') && Boolean(date);
  const showCopy = sender === 'assistant' && Boolean(onCopy) && !isStreaming;
  const showFeedback =
    sender === 'assistant' && Boolean(onFeedback) && !isStreaming;
  const animateActions = !isStreaming && hasStreamed;
  const align = sender === 'user' ? 'right' : 'left';
  const showCopied = () => {
    // The turn can unmount while an async copy is still pending.
    if (!mounted.current) {
      return;
    }

    setCopied(true);
    copiedTimeout.current = setTimeout(() => setCopied(false), copiedDuration);
  };
  const copy = () => {
    if (copying.current) {
      return;
    }

    // A throw skips the success state, and reaches the caller as usual.
    const result: unknown = onCopy?.();

    if (!isPromiseLike(result)) {
      showCopied();

      return;
    }

    // While the copy is pending, further clicks are ignored. A rejection is the
    // handler's way to say the copy failed, so the success state is skipped.
    // It is not reported again here, so the handler needs to log it.
    copying.current = true;
    result.then(
      () => {
        copying.current = false;
        showCopied();
      },
      () => {
        copying.current = false;
      },
    );
  };
  const selectFeedback = (value: ChatMessageFeedback) => {
    const nextFeedback = feedback === value ? undefined : value;

    setResponse({ messageKey: feedbackKey, feedback: nextFeedback });
    onFeedback?.(nextFeedback);
  };

  let sentTimeLabel: string | undefined;

  if (showSent && date && now) {
    sentTimeLabel = formatTimeStamp
      ? formatTimeStamp(date)
      : formatSentTime(date, now);
  }

  let exactTimeLabel: string | undefined;

  if (sentTimeLabel && date) {
    exactTimeLabel = formatExactTime
      ? formatExactTime(date)
      : formatExactSentTime(date);
  }

  const sentTime = sentTimeLabel ? (
    <Text size={captionSize} tone="secondary" align={align}>
      {sentTimeLabel}
    </Text>
  ) : null;
  const actions =
    showCopy || showFeedback ? (
      <Inline space="small">
        {showCopy ? (
          <Box className={animateActions ? styles.action : undefined}>
            <ButtonIcon
              icon={copied ? <IconTick tone="positive" /> : <IconCopy />}
              label={copied ? translations.copySuccess : translations.copy}
              variant="transparent"
              size="small"
              bleed
              // Does nothing while the success state shows, so it can't be repeated.
              onClick={copied ? undefined : copy}
            />
          </Box>
        ) : null}
        {showFeedback ? (
          <Box className={animateActions ? styles.action : undefined}>
            <ButtonIcon
              icon={<IconThumb />}
              label={translations.feedbackPositive}
              variant={feedback === 'positive' ? 'solid' : 'transparent'}
              size="small"
              bleed
              aria-pressed={feedback === 'positive'}
              onClick={() => selectFeedback('positive')}
            />
          </Box>
        ) : null}
        {showFeedback ? (
          <Box className={animateActions ? styles.action : undefined}>
            <ButtonIcon
              icon={<IconThumb direction="down" />}
              label={translations.feedbackNegative}
              variant={feedback === 'negative' ? 'solid' : 'transparent'}
              size="small"
              bleed
              aria-pressed={feedback === 'negative'}
              onClick={() => selectFeedback('negative')}
            />
          </Box>
        ) : null}
      </Inline>
    ) : null;

  const messages = (
    <DefaultTextPropsProvider
      size={sender === 'system' ? captionSize : size}
      tone={sender === 'system' ? 'secondary' : undefined}
    >
      {chatMessages.map((message, index) => (
        <ChatMessageTurnContext.Provider
          key={message.key}
          value={{ isLast: index === chatMessages.length - 1 }}
        >
          {message}
        </ChatMessageTurnContext.Provider>
      ))}
    </DefaultTextPropsProvider>
  );

  // The visible time is hidden from assistive technology, and the exact time
  // is read instead. A relative time would otherwise be announced by the log
  // each time it changes, and a focusable tooltip trigger would add a tab
  // stop for every turn. The tooltip still shows on hover or tap.
  let sentTimeRow: ReactNode = null;

  if (sentTime && date) {
    sentTimeRow = exactTimeLabel ? (
      <Box
        display="flex"
        justifyContent={sender === 'user' ? 'flexEnd' : 'flexStart'}
        className={styles.sentRow}
      >
        <TooltipRenderer tooltip={<Text size="small">{exactTimeLabel}</Text>}>
          {({ triggerProps }) => (
            <Box
              component="time"
              dateTime={date.toISOString()}
              display="inlineBlock"
              {...triggerProps}
              tabIndex={undefined}
              aria-describedby={undefined}
            >
              <Box component="span" aria-hidden>
                {sentTime}
              </Box>
              <HiddenVisually>{exactTimeLabel}</HiddenVisually>
            </Box>
          )}
        </TooltipRenderer>
      </Box>
    ) : (
      <Box
        component="time"
        aria-live="off"
        dateTime={date.toISOString()}
        className={styles.sentRow}
      >
        {sentTime}
      </Box>
    );
  }

  // The sent time and actions follow every message, so they still show when
  // the last message is custom content. In the avatar grid they are later
  // children, placed in the message column by the grid.
  const trailing = (
    <>
      {showCopy ? (
        // Announced politely without moving focus. Rendered outside the log's
        // own announcements by the portal, so it is read once.
        <Announcement>
          {copied ? translations.copySuccess : undefined}
        </Announcement>
      ) : null}
      {sentTimeRow}
      {actions}
    </>
  );

  const messageStack = (
    <Box
      display="flex"
      flexDirection="column"
      gap={open ? openStackGap : undefined}
      className={open ? undefined : styles.tight}
    >
      {messages}
      {trailing}
    </Box>
  );

  const nameHeading = showName ? (
    <Text size={captionSize} tone="secondary">
      {name}
    </Text>
  ) : null;

  const content = (
    <>
      {!showName && name !== undefined ? (
        <HiddenVisually>{name}</HiddenVisually>
      ) : null}
      {resolvedAvatar ? (
        <Box
          className={[
            styles.avatarGrid,
            open
              ? styles.avatarGridRowGap[
                  size === 'small' ? 'openSmall' : 'openStandard'
                ]
              : styles.avatarGridRowGap.tight,
          ]}
          style={assignInlineVars({
            [styles.chatMessageCount]: String(Math.max(chatMessages.length, 1)),
          })}
        >
          {nameHeading ? (
            <Box className={open ? undefined : styles.nameRow}>
              {nameHeading}
            </Box>
          ) : null}
          <Box
            className={[
              styles.avatarSlot,
              nameHeading ? styles.avatarSlotWithName : undefined,
            ]}
          >
            {avatarForTurn(resolvedAvatar, name)}
          </Box>
          {messages}
          {trailing}
        </Box>
      ) : (
        <>
          {nameHeading}
          {messageStack}
        </>
      )}
    </>
  );
  const messageStackSize = size === 'small' ? 'large' : 'xlarge';
  let dayStampLabel: string | undefined;

  if (dayStarted && now) {
    dayStampLabel = formatDayStamp
      ? formatDayStamp(dayStarted)
      : formatDayLabel(dayStarted, now);
  }
  const showDayStamp = Boolean(dayStarted && dayStampLabel);

  return (
    <Box
      component="li"
      display="flex"
      flexDirection="column"
      gap={showDayStamp ? messageStackSize : listGap}
      paddingBottom={isLast && sender === 'assistant' ? 'xxsmall' : undefined}
      outline="focus"
      tabIndex={-1}
    >
      {dayStarted && dayStampLabel ? (
        <Box
          component="time"
          dateTime={getDayKey(dayStarted)}
          display="flex"
          justifyContent="center"
        >
          <Badge tone="neutral" weight="regular">
            {dayStampLabel}
          </Badge>
        </Box>
      ) : null}
      {showDayStamp ? (
        <Box display="flex" flexDirection="column" gap={listGap}>
          {content}
        </Box>
      ) : (
        content
      )}
    </Box>
  );
};
