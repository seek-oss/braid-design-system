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

const isUserMessageAnchor = (
  anchor: unknown,
): anchor is NonNullable<ChatMessageListProps['userMessageAnchor']> =>
  anchor === 'top' || anchor === 'bottom';

export const ChatMessageList: FC<
  Omit<
    ChatMessageListProps,
    'label' | 'type' | 'showAvatars' | 'size' | 'userMessageAnchor'
  > & {
    label?: string | boolean;
    type?: string | boolean;
    showAvatars?: boolean | string;
    size?: string | boolean;
    userMessageAnchor?: string | boolean;
  }
> = ({
  label,
  type,
  showAvatars,
  size,
  userMessageAnchor,
  children,
  ...restProps
}) => (
  <BraidChatMessageList
    {...restProps}
    label={
      typeof label === 'string' && label.length > 0 ? label : 'Conversation'
    }
    type={isType(type) ? type : 'group'}
    showAvatars={showAvatars === true}
    size={isSize(size) ? size : undefined}
    userMessageAnchor={
      isUserMessageAnchor(userMessageAnchor) ? userMessageAnchor : 'bottom'
    }
  >
    {children}
  </BraidChatMessageList>
);
