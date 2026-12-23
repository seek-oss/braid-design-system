import assert from 'assert';

import type { ReactElement, ReactNode } from 'react';

import type { ChatMessageProps } from './ChatMessage';
import {
  type ChatMessageSender,
  validChatMessageSenders,
} from './ChatMessageTurnContext';
import { type ChatMessageSentDate, parseSentDate } from './chatMessageDay';

const maxTurnGapMs = 5 * 60 * 1000;

export type ChatMessageElement = ReactElement<ChatMessageProps>;

/**
 * A turn: consecutive messages that share a sender and name, with at most
 * five minutes between dated messages.
 * Turn-level values are taken from its messages, as the docs describe.
 */
export interface ChatMessageGroup {
  key: string | null;
  sender: ChatMessageSender;
  name?: string;
  avatar?: ReactNode;
  sentDate?: ChatMessageSentDate;
  onCopy?: ChatMessageProps['onCopy'];
  onFeedback?: ChatMessageProps['onFeedback'];
  /** Key of the message `onFeedback` came from, so a response stays with it. */
  feedbackKey?: string | null;
  messages: ChatMessageElement[];
}

const isSender = (sender: unknown): sender is ChatMessageSender =>
  typeof sender === 'string' &&
  validChatMessageSenders.includes(sender as ChatMessageSender);

const senderList = validChatMessageSenders
  .map((sender) => `"${sender}"`)
  .join(', ');

/**
 * Groups messages into turns. A turn ends when `sender` or `name` changes, or
 * when a dated message is more than five minutes from the previous dated
 * message in the turn, regardless of day. A message without a `sentDate` joins
 * the current turn.
 * The turn keeps the first `name`, and the last `avatar`, `sentDate`,
 * `onCopy` and `onFeedback` that were set.
 */
export const groupChatMessages = (
  messages: ChatMessageElement[],
): ChatMessageGroup[] => {
  const groups: ChatMessageGroup[] = [];
  let lastSentTime: number | undefined;

  for (const message of messages) {
    const { sender, name, avatar, sentDate, onCopy, onFeedback } =
      message.props;

    assert(
      isSender(sender),
      `Each ChatMessage must have a sender of ${senderList}.`,
    );

    const hasName = typeof name === 'string' && name.length > 0;

    assert(
      hasName || (sender === 'system' && name === undefined),
      'Each ChatMessage must have a name, unless its sender is "system".',
    );

    const parsedSentDate = parseSentDate(sentDate);
    const sentTime = parsedSentDate?.getTime();
    let group = groups[groups.length - 1];

    if (
      !group ||
      group.sender !== sender ||
      group.name !== name ||
      (sentTime !== undefined &&
        lastSentTime !== undefined &&
        Math.abs(sentTime - lastSentTime) > maxTurnGapMs)
    ) {
      group = { key: message.key, sender, name, messages: [] };
      groups.push(group);
      lastSentTime = undefined;
    }

    if (sentTime !== undefined) {
      lastSentTime = sentTime;
    }

    if (avatar !== undefined) {
      group.avatar = avatar;
    }

    if (sentDate !== undefined) {
      group.sentDate = sentDate;
    }

    if (onCopy !== undefined) {
      group.onCopy = onCopy;
    }

    if (onFeedback !== undefined) {
      group.onFeedback = onFeedback;
      group.feedbackKey = message.key;
    }

    group.messages.push(message);
  }

  return groups;
};
