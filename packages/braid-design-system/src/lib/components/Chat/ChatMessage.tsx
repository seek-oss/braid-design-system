import assert from 'assert';

import { type ReactNode, useContext, useMemo } from 'react';

import { Box } from '../Box/Box';
import buildDataAttributes, {
  type DataAttributeMap,
} from '../private/buildDataAttributes';

import { ChatMessageContext } from './ChatMessageContext';
import { ChatMessageListContext } from './ChatMessageListContext';
import {
  type ChatMessageSender,
  ChatMessageTurnContext,
} from './ChatMessageTurnContext';
import { ChatStreamReveal } from './ChatStreamReveal';
import type { ChatMessageSentDate } from './chatMessageDay';

import * as styles from './ChatMessage.css';

export const validChatMessageVariants = ['message', 'custom'] as const;

export type ChatMessageVariant = (typeof validChatMessageVariants)[number];

export interface ChatMessageProps {
  /**
   * Who the message is from. Consecutive messages from the same sender are
   * one turn.
   */
  sender: ChatMessageSender;
  /**
   * `message` is a bubble of text. `custom` has no bubble, for content such as
   * a `Card`.
   */
  variant?: ChatMessageVariant;
  /**
   * The sender's name. Required unless `sender` is `system`. A message with a
   * different name starts a new turn.
   */
  name?: string;
  /**
   * Replaces the `Avatar` the turn shows when the list has `showAvatars`. Only
   * for `participant` and `assistant` turns. Cannot be used with `avatarUrl`.
   */
  avatar?: ReactNode;
  /**
   * The image for the `Avatar` the turn shows when the list has `showAvatars`.
   * Only for `participant` and `assistant` turns. Cannot be used with `avatar`.
   */
  avatarUrl?: string;
  /** Shown under a `user` or `participant` turn. Also sets the day stamp. */
  sentDate?: ChatMessageSentDate;
  /**
   * Shows a copy button under an `assistant` turn. The button shows it has
   * copied only once this succeeds. Return a promise for an async copy, and
   * reject it, or throw, when the copy fails.
   */
  onCopy?: () => void | Promise<void>;
  /** Shows feedback buttons under an `assistant` turn. */
  onFeedback?: (feedback: 'positive' | 'negative' | undefined) => void;
  /**
   * Marks an `assistant` reply that is still being generated. While it is set,
   * the log is marked `aria-busy`, so assistive technology waits for the
   * finished reply rather than announcing each chunk. Clear it when the reply
   * completes.
   */
  streaming?: boolean;
  children: ReactNode;
  data?: DataAttributeMap;
}

const backgroundForSender = {
  assistant: undefined,
  participant: 'neutralLight',
  user: { lightMode: 'brandAccentSoft', darkMode: 'neutral' },
} as const;

export const ChatMessage = ({
  sender,
  variant = 'message',
  streaming = false,
  children,
  data,
  ...restProps
}: ChatMessageProps) => {
  const turn = useContext(ChatMessageTurnContext);
  const list = useContext(ChatMessageListContext);
  const isStreamingAssistant = streaming && sender === 'assistant';
  const messageContext = useMemo(
    () => ({ streaming: isStreamingAssistant }),
    [isStreamingAssistant],
  );

  assert(
    list && turn,
    'ChatMessage must be rendered inside a ChatMessageList. See the documentation for correct usage: https://seek-oss.github.io/braid-design-system/components/Chat',
  );

  assert(
    validChatMessageVariants.includes(variant),
    `ChatMessage variant of "${variant}" is not valid. It must be "message" or "custom".`,
  );

  assert(
    !streaming || sender === 'assistant',
    'ChatMessage streaming is for assistant messages. It marks a reply that is still being generated.',
  );

  const { isFirst } = turn;

  if (sender === 'system') {
    return (
      <Box
        className={styles.root}
        textAlign="center"
        {...buildDataAttributes({ data, validateRestProps: restProps })}
      >
        {children}
      </Box>
    );
  }

  if (variant === 'custom') {
    return (
      <ChatMessageContext.Provider value={messageContext}>
        <Box
          className={styles.root}
          {...buildDataAttributes({ data, validateRestProps: restProps })}
        >
          <Box
            display="flex"
            justifyContent={sender === 'user' ? 'flexEnd' : undefined}
          >
            <Box width="full" className={styles.maxWidth}>
              {children}
            </Box>
          </Box>
        </Box>
      </ChatMessageContext.Provider>
    );
  }

  const bubblePadding = list?.size === 'standard' ? 'medium' : 'small';
  const joined = !isFirst;
  const bubbleRadius = {
    user: joined ? styles.radius.userJoined : styles.radius.user,
    participant: joined ? styles.radius.startJoined : styles.radius.start,
    assistant: joined ? styles.radius.startJoined : styles.radius.start,
  }[sender];

  return (
    <ChatMessageContext.Provider value={messageContext}>
      <Box
        className={styles.root}
        {...buildDataAttributes({ data, validateRestProps: restProps })}
      >
        <Box
          display="flex"
          justifyContent={sender === 'user' ? 'flexEnd' : undefined}
        >
          <Box
            padding={sender !== 'assistant' ? bubblePadding : undefined}
            background={backgroundForSender[sender]}
            borderRadius="large"
            className={[
              styles.maxWidth,
              bubbleRadius,
              sender === 'user' ? styles.text : undefined,
            ]}
          >
            <ChatStreamReveal>{children}</ChatStreamReveal>
          </Box>
        </Box>
      </Box>
    </ChatMessageContext.Provider>
  );
};

ChatMessage.__isChatMessage__ = true;
