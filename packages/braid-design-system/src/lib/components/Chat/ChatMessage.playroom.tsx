import { type FC, type ReactNode, isValidElement } from 'react';

import {
  type ChatMessageProps,
  ChatMessage as BraidChatMessage,
  type ChatMessageVariant,
  validChatMessageVariants,
} from './ChatMessage';
import {
  type ChatMessageSender,
  validChatMessageSenders,
} from './ChatMessageTurnContext';

const isSender = (sender: string): sender is ChatMessageSender =>
  validChatMessageSenders.includes(sender as ChatMessageSender);

const isVariant = (variant: string): variant is ChatMessageVariant =>
  validChatMessageVariants.includes(variant as ChatMessageVariant);

const isSentDate = (
  value: unknown,
): value is NonNullable<ChatMessageProps['sentDate']> =>
  (typeof value === 'string' ||
    typeof value === 'number' ||
    value instanceof Date) &&
  !isNaN(new Date(value).getTime());

const isHandler = <Handler extends (...args: never[]) => void>(
  handler: unknown,
): handler is Handler => typeof handler === 'function';

export const ChatMessage: FC<
  Omit<
    ChatMessageProps,
    | 'children'
    | 'sender'
    | 'variant'
    | 'name'
    | 'avatar'
    | 'avatarUrl'
    | 'sentDate'
    | 'onCopy'
    | 'onFeedback'
  > & {
    children?: ReactNode;
    sender?: string | boolean;
    variant?: string | boolean;
    name?: string | boolean;
    avatar?: ChatMessageProps['avatar'] | boolean;
    avatarUrl?: string | boolean;
    sentDate?: ChatMessageProps['sentDate'] | boolean;
    onCopy?: ChatMessageProps['onCopy'] | boolean;
    onFeedback?: ChatMessageProps['onFeedback'] | boolean;
  }
> = ({
  sender,
  variant,
  name,
  avatar,
  avatarUrl,
  sentDate,
  onCopy,
  onFeedback,
  streaming,
  children,
  ...restProps
}) => {
  const resolvedSender =
    typeof sender === 'string' && isSender(sender) ? sender : 'participant';
  // System messages have no name, so there is no placeholder to show.
  const placeholderName = resolvedSender === 'system' ? undefined : 'Name';
  // Only participant and assistant turns show an avatar.
  const showsAvatar =
    resolvedSender === 'participant' || resolvedSender === 'assistant';
  const resolvedAvatar =
    showsAvatar && isValidElement(avatar) ? avatar : undefined;

  return (
    <BraidChatMessage
      {...restProps}
      sender={resolvedSender}
      variant={
        typeof variant === 'string' && isVariant(variant) ? variant : undefined
      }
      name={
        typeof name === 'string' && name.length > 0 ? name : placeholderName
      }
      avatar={resolvedAvatar}
      // An avatar element replaces the Avatar, so a URL would be ignored.
      avatarUrl={
        showsAvatar &&
        !resolvedAvatar &&
        typeof avatarUrl === 'string' &&
        avatarUrl.length > 0
          ? avatarUrl
          : undefined
      }
      sentDate={isSentDate(sentDate) ? sentDate : undefined}
      onCopy={isHandler(onCopy) ? onCopy : undefined}
      onFeedback={isHandler(onFeedback) ? onFeedback : undefined}
      streaming={streaming === true && resolvedSender === 'assistant'}
    >
      {children}
    </BraidChatMessage>
  );
};

// @ts-expect-error __isChatMessage__ Braid custom property
ChatMessage.__isChatMessage__ = true;
