import { createContext } from 'react';

export interface ChatMessageContextValue {
  streaming: boolean;
}

export const ChatMessageContext = createContext<ChatMessageContextValue | null>(
  null,
);
