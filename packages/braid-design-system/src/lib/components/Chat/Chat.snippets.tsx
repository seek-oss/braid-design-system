import source from '@braid-design-system/source.macro';

import {
  Chat,
  ChatMessage,
  ChatMessageList,
  Text,
} from '../../playroom/components';
import type { Snippets } from '../private/Snippets';

export const snippets: Snippets = [
  {
    description: 'Direct conversation',
    code: source(
      <Chat>
        <ChatMessageList label="Conversation" type="direct">
          <ChatMessage sender="participant" name="Alex Nguyen">
            <Text>Can you summarise this role?</Text>
          </ChatMessage>
          <ChatMessage sender="user" name="You">
            <Text>Make it shorter.</Text>
          </ChatMessage>
        </ChatMessageList>
      </Chat>,
    ),
  },
  {
    description: 'Group conversation',
    code: source(
      <Chat>
        <ChatMessageList label="Conversation" type="group">
          <ChatMessage sender="participant" name="Alex Nguyen">
            <Text>Can you summarise this role?</Text>
          </ChatMessage>
          <ChatMessage
            sender="assistant"
            name="Assistant"
            onCopy={() => undefined}
            onFeedback={() => undefined}
          >
            <Text>
              This is a product designer role, working with the hiring team on
              candidate experience.
            </Text>
          </ChatMessage>
          <ChatMessage sender="user" name="You">
            <Text>Make it shorter.</Text>
          </ChatMessage>
        </ChatMessageList>
      </Chat>,
    ),
  },
  {
    description: 'Assistant conversation',
    code: source(
      <Chat userMessageAnchor="top">
        <ChatMessageList label="Conversation" type="direct">
          <ChatMessage sender="user" name="You">
            <Text>Can you summarise this role?</Text>
          </ChatMessage>
          <ChatMessage
            sender="assistant"
            name="Assistant"
            onCopy={() => undefined}
            onFeedback={() => undefined}
          >
            <Text>This is a product designer role.</Text>
          </ChatMessage>
        </ChatMessageList>
      </Chat>,
    ),
  },
];
