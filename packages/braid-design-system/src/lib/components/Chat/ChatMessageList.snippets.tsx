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
    description: 'With avatars',
    code: source(
      <Chat>
        <ChatMessageList label="Conversation" type="direct" showAvatars>
          <ChatMessage sender="participant" name="Alex Nguyen">
            <Text>Can you summarise this role?</Text>
          </ChatMessage>
          <ChatMessage sender="user" name="You">
            <Text>Sure, give me a minute.</Text>
          </ChatMessage>
        </ChatMessageList>
      </Chat>,
    ),
  },
  {
    description: 'Small size',
    code: source(
      <Chat>
        <ChatMessageList label="Conversation" type="direct" size="small">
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
];
