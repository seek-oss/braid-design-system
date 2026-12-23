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
  isLast: boolean;
}

// Set by the turn around each message, so the last message in a turn can
// square its bottom corner on the sender side.
export const ChatMessageTurnContext =
  createContext<ChatMessageTurnContextValue | null>(null);
