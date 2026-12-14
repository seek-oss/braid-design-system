import assert from 'assert';

import type { ReactElement, ReactNode } from 'react';

import type { ChatMessageProps } from './ChatMessage';
import {
  type ChatMessageSender,
  validChatMessageSenders,
} from './ChatMessageTurnContext';
import {
  type ChatMessageSentDate,
  getDayKey,
  parseSentDate,
} from './chatMessageDay';

export type ChatMessageElement = ReactElement<ChatMessageProps>;

/**
 * A turn: consecutive messages that share a sender, name and local day.
 * Turn-level values are taken from its messages, as the docs describe.
 */
export interface ChatMessageGroup {
  key: string | null;
  sender: ChatMessageSender;
  name?: string;
  avatar?: ReactNode;
  avatarUrl?: string;
  sentDate?: ChatMessageSentDate;
  onCopy?: ChatMessageProps['onCopy'];
  onFeedback?: ChatMessageProps['onFeedback'];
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
 * when a dated message falls on a different local day from the turn's dated
 * messages. A message without a `sentDate` joins the current turn.
 * The turn keeps the first `name`, and the last `avatar`, `avatarUrl`,
 * `sentDate`, `onCopy` and `onFeedback` that were set.
 */
export const groupChatMessages = (
  messages: ChatMessageElement[],
): ChatMessageGroup[] => {
  const groups: ChatMessageGroup[] = [];
  let groupDay: string | undefined;

  for (const message of messages) {
    const {
      sender,
      name,
      avatar,
      avatarUrl,
      sentDate,
      onCopy,
      onFeedback,
    } = message.props;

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
    const day = parsedSentDate ? getDayKey(parsedSentDate) : undefined;
    let group = groups[groups.length - 1];

    if (
      !group ||
      group.sender !== sender ||
      group.name !== name ||
      (day !== undefined && groupDay !== undefined && day !== groupDay)
    ) {
      group = { key: message.key, sender, name, messages: [] };
      groups.push(group);
      groupDay = undefined;
    }

    if (groupDay === undefined && day !== undefined) {
      groupDay = day;
    }

    if (avatar !== undefined) {
      group.avatar = avatar;
    }

    if (avatarUrl !== undefined) {
      group.avatarUrl = avatarUrl;
    }

    if (sentDate !== undefined) {
      group.sentDate = sentDate;
    }

    if (onCopy !== undefined) {
      group.onCopy = onCopy;
    }

    if (onFeedback !== undefined) {
      group.onFeedback = onFeedback;
    }

    group.messages.push(message);
  }

  return groups;
};
