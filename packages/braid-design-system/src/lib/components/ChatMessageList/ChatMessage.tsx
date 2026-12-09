import assert from 'assert';

import { type ReactNode, useContext } from 'react';

import { Box } from '../Box/Box';
import buildDataAttributes, {
  type DataAttributeMap,
} from '../private/buildDataAttributes';

import { ChatMessageListContext } from './ChatMessageListContext';
import {
  type ChatMessageFeedback,
  type ChatMessageSender,
  ChatMessageTurnContext,
} from './ChatMessageTurnContext';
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
   * for `participant` and `assistant` turns. Cannot be used with `imageUrl`.
   */
  avatar?: ReactNode;
  /**
   * The image for the `Avatar` the turn shows when the list has `showAvatars`.
   * Only for `participant` and `assistant` turns. Cannot be used with `avatar`.
   */
  imageUrl?: string;
  /** Shown under a `user` or `participant` turn. Also sets the day stamp. */
  sentDate?: ChatMessageSentDate;
  /**
   * Shows a copy button under an `assistant` turn. The button shows it has
   * copied only once this succeeds. Return a promise for an async copy, and
   * reject it, or throw, when the copy fails.
   */
  onCopy?: () => void | Promise<void>;
  /** Shows feedback buttons under an `assistant` turn. */
  onFeedback?: (feedback: ChatMessageFeedback) => void;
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
  children,
  data,
  ...restProps
}: ChatMessageProps) => {
  const turn = useContext(ChatMessageTurnContext);
  const list = useContext(ChatMessageListContext);

  assert(
    turn,
    'ChatMessage must be rendered inside a ChatMessageList. See the documentation for correct usage: https://seek-oss.github.io/braid-design-system/components/ChatMessageList',
  );

  assert(
    validChatMessageVariants.includes(variant),
    `ChatMessage variant of "${variant}" is not valid. It must be "message" or "custom".`,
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
      <Box
        className={styles.root}
        {...buildDataAttributes({ data, validateRestProps: restProps })}
      >
        <Box
          display="flex"
          justifyContent={sender === 'user' ? 'flexEnd' : undefined}
        >
          <Box width="full" className={styles.bubble}>
            {children}
          </Box>
        </Box>
      </Box>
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
            styles.bubble,
            bubbleRadius,
            sender === 'user' ? styles.text : undefined,
          ]}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
};

ChatMessage.__isChatMessage__ = true;
