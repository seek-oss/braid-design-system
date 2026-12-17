import type { FC } from 'react';

import {
  type ChatMessageListProps,
  ChatMessageList as BraidChatMessageList,
} from './ChatMessageList';
import {
  validChatMessageListSizes,
  validChatMessageListTypes,
} from './ChatMessageListContext';

const isType = (type: unknown): type is ChatMessageListProps['type'] =>
  typeof type === 'string' &&
  validChatMessageListTypes.includes(
    type as (typeof validChatMessageListTypes)[number],
  );

const isSize = (size: unknown): size is ChatMessageListProps['size'] =>
  typeof size === 'string' &&
  validChatMessageListSizes.includes(
    size as (typeof validChatMessageListSizes)[number],
  );

export const ChatMessageList: FC<
  Omit<ChatMessageListProps, 'label' | 'type' | 'showAvatars' | 'size'> & {
    label?: string | boolean;
    type?: string | boolean;
    showAvatars?: boolean | string;
    size?: string | boolean;
  }
> = ({ label, type, showAvatars, size, children, ...restProps }) => (
  <BraidChatMessageList
    {...restProps}
    label={
      typeof label === 'string' && label.length > 0 ? label : 'Conversation'
    }
    type={isType(type) ? type : 'group'}
    showAvatars={showAvatars === true}
    size={isSize(size) ? size : undefined}
  >
    {children}
  </BraidChatMessageList>
);

// @ts-expect-error __isChatMessageList__ Braid custom property
ChatMessageList.__isChatMessageList__ = true;
