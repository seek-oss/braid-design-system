import { Children, cloneElement, isValidElement, type FC } from 'react';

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

// Avatars need `showAvatars` on the list. Clear them from messages when it is
// off, so toggling the list in Playroom does not trigger an error.
const withoutAvatars = (children: ChatMessageListProps['children']) =>
  Children.map(children, (child) =>
    isValidElement<{ avatar?: unknown; avatarUrl?: unknown }>(child)
      ? cloneElement(child, { avatar: undefined, avatarUrl: undefined })
      : child,
  );

export const ChatMessageList: FC<
  Omit<ChatMessageListProps, 'label' | 'type' | 'showAvatars' | 'size'> & {
    label?: string | boolean;
    type?: string | boolean;
    showAvatars?: boolean | string;
    size?: string | boolean;
  }
> = ({ label, type, showAvatars, size, children, ...restProps }) => {
  const shouldShowAvatars = showAvatars === true;

  return (
    <BraidChatMessageList
      {...restProps}
      label={
        typeof label === 'string' && label.length > 0 ? label : 'Conversation'
      }
      type={isType(type) ? type : 'group'}
      showAvatars={shouldShowAvatars}
      size={isSize(size) ? size : undefined}
    >
      {shouldShowAvatars ? children : withoutAvatars(children)}
    </BraidChatMessageList>
  );
};
