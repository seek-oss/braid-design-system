import source from '@braid-design-system/source.macro';
import type { GalleryComponent } from 'site/types';

import { ChatMessage, ChatMessageList, Text } from '../';

export const galleryItems: GalleryComponent = {
  examples: [
    {
      label: 'Direct',
      Example: () =>
        source(
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date('2026-10-23T09:40:00')}
            >
              <Text>Can you summarise this role?</Text>
            </ChatMessage>
            <ChatMessage
              sender="user"
              name="You"
              sentDate={new Date('2026-10-23T09:42:00')}
            >
              <Text>Make it shorter.</Text>
            </ChatMessage>
          </ChatMessageList>,
        ),
    },
    {
      label: 'Group with assistant',
      Example: () =>
        source(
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
          </ChatMessageList>,
        ),
    },
    {
      label: 'With avatars',
      Example: () =>
        source(
          <ChatMessageList label="Conversation" type="group" showAvatars>
            <ChatMessage sender="participant" name="Alex Nguyen">
              <Text>Can you summarise this role?</Text>
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant">
              <Text>
                This is a product designer role, working with the hiring team on
                candidate experience.
              </Text>
            </ChatMessage>
            <ChatMessage sender="user" name="You">
              <Text>Make it shorter.</Text>
            </ChatMessage>
          </ChatMessageList>,
        ),
    },
    {
      label: 'Small size',
      Example: () =>
        source(
          <ChatMessageList label="Conversation" type="direct" size="small">
            <ChatMessage sender="participant" name="Alex Nguyen">
              <Text>Can you summarise this role?</Text>
            </ChatMessage>
            <ChatMessage sender="user" name="You">
              <Text>Make it shorter.</Text>
            </ChatMessage>
          </ChatMessageList>,
        ),
    },
  ],
};
