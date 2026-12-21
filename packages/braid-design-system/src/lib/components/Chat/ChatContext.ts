import { createContext } from 'react';

import type { ChatTranslations } from '../../translations/en';

export const validUserMessageAnchors = ['top', 'bottom'] as const;

export type UserMessageAnchor = (typeof validUserMessageAnchors)[number];

export interface ChatContextValue {
  userMessageAnchor: UserMessageAnchor;
  hasFooter: boolean;
  /** Given to the ChatMessageList log element so Chat can measure it. */
  setLog: (log: HTMLElement | null) => void;
  /**
   * Called by ChatMessageList when its turns or anchor change, so Chat
   * can pin the latest message again.
   */
  updateTurns: (anchorTurnIndex: number | undefined) => void;
  /**
   * Called by ChatMessageList when any message starts or stops streaming,
   * so Chat can reflect streaming state on its controls.
   */
  setStreaming: (streaming: boolean) => void;
  translations: ChatTranslations;
}

export const ChatContext = createContext<ChatContextValue | null>(null);
