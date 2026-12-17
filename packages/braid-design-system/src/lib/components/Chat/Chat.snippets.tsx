import source from '@braid-design-system/source.macro';

import {
  Box,
  Chat,
  ChatMessage,
  ChatMessageList,
  ContentBlock,
  Text,
} from '../../playroom/components';
import type { Snippets } from '../private/Snippets';

export const snippets: Snippets = [
  {
    description: 'Constrained width',
    code: source(
      <Chat>
        <ContentBlock width="medium">
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="participant" name="Alex Nguyen">
              <Text>Can you summarise this role?</Text>
            </ChatMessage>
            <ChatMessage sender="user" name="You">
              <Text>Make it shorter.</Text>
            </ChatMessage>
          </ChatMessageList>
        </ContentBlock>
      </Chat>,
    ),
  },
  {
    description: 'Streaming replies',
    code: source(
      <Chat userMessageAnchor="top">
        <ChatMessageList label="Conversation" type="direct">
          <ChatMessage sender="user" name="You">
            <Text>Can you summarise this role?</Text>
          </ChatMessage>
          <ChatMessage
            sender="assistant"
            name="Assistant"
            streaming
            onCopy={() => undefined}
            onFeedback={() => undefined}
          >
            <Text>This is a product designer role.</Text>
          </ChatMessage>
        </ChatMessageList>
      </Chat>,
    ),
  },
  {
    description: 'Beside a side panel',
    code: source(
      <Chat userMessageAnchor="top">
        <Box paddingRight="xlarge">
          <ContentBlock width="medium">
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
          </ContentBlock>
        </Box>
      </Chat>,
    ),
  },
];
