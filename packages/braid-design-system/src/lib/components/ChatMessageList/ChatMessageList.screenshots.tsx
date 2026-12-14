import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { setChromatic } from 'braid-storybook/chromatic';

import { Avatar, Box, ChatMessage, ChatMessageList, Text } from '../';
import { BackgroundContrastTest } from '../../utils/BackgroundContrastTest';

import { photoPlaceholderUrl } from '../Avatar/photoPlaceholder.css';

const meta = {
  title: 'Components/ChatMessageList',
  component: ChatMessageList,
  parameters: {
    chromatic: setChromatic({ viewports: ['mobile', 'tablet'] }),
  },
  decorators: [
    (Story) => (
      <Box maxWidth="small">
        <Story />
      </Box>
    ),
  ],
} satisfies Meta<typeof ChatMessageList>;

export default meta;
type Story = StoryObj<typeof ChatMessageList>;

export const Direct: Story = {
  render: () => (
    <ChatMessageList label="Direct conversation" type="direct">
      <ChatMessage
        sender="participant"
        name="Alex Nguyen"
        sentDate={new Date('2026-10-23T09:40:00')}
      >
        <Text>Can you summarise this role?</Text>
      </ChatMessage>
      <ChatMessage
        sender="participant"
        name="Alex Nguyen"
        sentDate={new Date('2026-10-23T09:41:00')}
      >
        <Text>The hiring manager wants a short version.</Text>
      </ChatMessage>
      <ChatMessage
        sender="user"
        name="You"
        sentDate={new Date('2026-10-23T09:42:00')}
      >
        <Text>Sure, give me a minute.</Text>
      </ChatMessage>
      <ChatMessage sender="user" name="You">
        <Text>I will send it through shortly.</Text>
      </ChatMessage>
    </ChatMessageList>
  ),
};

export const Group: Story = {
  render: () => (
    <ChatMessageList label="Group conversation" type="group">
      <ChatMessage
        sender="participant"
        name="Alex Nguyen"
        sentDate={new Date('2026-10-23T09:40:00')}
      >
        <Text>Can you summarise this role?</Text>
      </ChatMessage>
      <ChatMessage sender="system">
        <Text>Assistant joined the conversation.</Text>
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
      <ChatMessage
        sender="participant"
        name="Sam Taylor"
        sentDate={new Date('2026-10-24T10:15:00')}
      >
        <Text>That looks good to me.</Text>
      </ChatMessage>
      <ChatMessage
        sender="user"
        name="You"
        sentDate={new Date('2026-10-24T10:16:00')}
      >
        <Text>Make it shorter.</Text>
      </ChatMessage>
    </ChatMessageList>
  ),
};

export const WithAvatars: Story = {
  name: 'With avatars',
  render: () => (
    <ChatMessageList label="Conversation with avatars" type="group" showAvatars>
      <ChatMessage
        sender="participant"
        name="Alex Nguyen"
        imageUrl={photoPlaceholderUrl}
        sentDate={new Date('2026-10-23T09:40:00')}
      >
        <Text>Can you summarise this role?</Text>
      </ChatMessage>
      <ChatMessage
        sender="participant"
        name="Alex Nguyen"
        sentDate={new Date('2026-10-23T09:41:00')}
      >
        <Text>The hiring manager wants a short version.</Text>
      </ChatMessage>
      <ChatMessage
        sender="assistant"
        name="Assistant"
        avatar={<Avatar name="Assistant" imageUrl={photoPlaceholderUrl} />}
        onCopy={() => undefined}
        onFeedback={() => undefined}
      >
        <Text>
          This is a product designer role, working with the hiring team on
          candidate experience.
        </Text>
      </ChatMessage>
      <ChatMessage sender="participant" name="Sam Taylor">
        <Text>Thanks!</Text>
      </ChatMessage>
      <ChatMessage sender="user" name="You">
        <Text>Happy to help.</Text>
      </ChatMessage>
    </ChatMessageList>
  ),
};

export const SmallSize: Story = {
  name: 'Small size',
  render: () => (
    <ChatMessageList
      label="Small conversation"
      type="group"
      size="small"
      showAvatars
    >
      <ChatMessage
        sender="participant"
        name="Alex Nguyen"
        sentDate={new Date('2026-10-23T09:40:00')}
      >
        <Text>Can you summarise this role?</Text>
      </ChatMessage>
      <ChatMessage sender="system">
        <Text>Assistant joined the conversation.</Text>
      </ChatMessage>
      <ChatMessage
        sender="assistant"
        name="Assistant"
        onCopy={() => undefined}
        onFeedback={() => undefined}
      >
        <Text>This is a product designer role.</Text>
      </ChatMessage>
      <ChatMessage
        sender="user"
        name="You"
        sentDate={new Date('2026-10-23T09:42:00')}
      >
        <Text>Make it shorter.</Text>
      </ChatMessage>
    </ChatMessageList>
  ),
};

export const CustomContent: Story = {
  name: 'Custom content',
  render: () => (
    <ChatMessageList label="Custom content conversation" type="direct">
      <ChatMessage sender="assistant" name="Assistant">
        <Text>Here are the roles I found.</Text>
      </ChatMessage>
      <ChatMessage
        sender="assistant"
        name="Assistant"
        variant="custom"
        onCopy={() => undefined}
      >
        <Box background="neutralLight" borderRadius="large" padding="small">
          <Text size="xsmall">Sources: SEEK, LinkedIn</Text>
        </Box>
      </ChatMessage>
      <ChatMessage sender="user" name="You" variant="custom">
        <Box background="neutralLight" borderRadius="large" padding="small">
          <Text size="xsmall">Attached: role-brief.pdf</Text>
        </Box>
      </ChatMessage>
    </ChatMessageList>
  ),
};

export const Contrast: Story = {
  name: 'ChatMessageList contrast',
  decorators: [
    (Story) => (
      <BackgroundContrastTest>
        <Story />
      </BackgroundContrastTest>
    ),
  ],
  render: () => (
    <ChatMessageList label="Contrast conversation" type="group" showAvatars>
      <ChatMessage sender="participant" name="Alex Nguyen">
        <Text>Can you summarise this role?</Text>
      </ChatMessage>
      <ChatMessage sender="system">
        <Text>Assistant joined the conversation.</Text>
      </ChatMessage>
      <ChatMessage
        sender="assistant"
        name="Assistant"
        onCopy={() => undefined}
        onFeedback={() => undefined}
      >
        <Text>This is a product designer role.</Text>
      </ChatMessage>
      <ChatMessage sender="user" name="You">
        <Text>Make it shorter.</Text>
      </ChatMessage>
    </ChatMessageList>
  ),
};
