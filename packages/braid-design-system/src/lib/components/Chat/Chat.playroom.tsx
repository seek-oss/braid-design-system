import type { FC } from 'react';

import { type ChatProps, Chat as BraidChat } from './Chat';
import { type UserMessageAnchor, validUserMessageAnchors } from './ChatContext';

const isUserMessageAnchor = (anchor: unknown): anchor is UserMessageAnchor =>
  typeof anchor === 'string' &&
  validUserMessageAnchors.includes(anchor as UserMessageAnchor);

export const Chat: FC<
  Omit<ChatProps, 'userMessageAnchor'> & {
    userMessageAnchor?: string | boolean;
  }
> = ({ userMessageAnchor, children, ...restProps }) => (
  <BraidChat
    {...restProps}
    userMessageAnchor={
      isUserMessageAnchor(userMessageAnchor) ? userMessageAnchor : 'bottom'
    }
  >
    {children}
  </BraidChat>
);
