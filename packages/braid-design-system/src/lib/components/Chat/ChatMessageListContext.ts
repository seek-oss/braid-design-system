import { createContext } from 'react';

import type { ChatTranslations } from '../../translations/en';

export const validChatMessageListTypes = ['direct', 'group'] as const;

export type ChatMessageListType = (typeof validChatMessageListTypes)[number];

export const validChatMessageListSizes = ['small', 'standard'] as const;

export type ChatMessageListSize = (typeof validChatMessageListSizes)[number];

export interface ChatMessageListContextValue {
  type: ChatMessageListType;
  showAvatars: boolean;
  size: ChatMessageListSize;
  translations: ChatTranslations;
  formatTimeStamp: ((date: Date) => string) | undefined;
  formatExactTime: ((date: Date) => string) | undefined;
  formatDayStamp: ((date: Date) => string) | undefined;
  /**
   * The current time, refreshed while a recent sent time is showing. Undefined
   * until mounted, as dates depend on the reader's clock, time zone and locale.
   */
  now: Date | undefined;
}

export const ChatMessageListContext =
  createContext<ChatMessageListContextValue | null>(null);

/**
 * The local day a turn starts, set by ChatMessageList on the first turn of each day.
 * Null for every other turn, including turns with no dated message.
 */
export const ChatMessageDayContext = createContext<Date | null>(null);
