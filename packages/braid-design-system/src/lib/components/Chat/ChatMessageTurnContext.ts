import { createContext } from 'react';

export const validChatMessageSenders = [
  'user',
  'participant',
  'assistant',
  'system',
] as const;

export type ChatMessageSender = (typeof validChatMessageSenders)[number];

export type ChatMessageFeedback = 'positive' | 'negative';

interface ChatMessageTurnContextValue {
  isFirst: boolean;
}

// Set by the turn around each message, so only the first message in a turn
// is not joined to the message above it.
export const ChatMessageTurnContext =
  createContext<ChatMessageTurnContextValue | null>(null);
