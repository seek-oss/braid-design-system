import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { setChromatic } from 'braid-storybook/chromatic';

import {
  Box,
  Card,
  Chat,
  ChatMessage,
  ChatMessageList,
  ContentBlock,
  Heading,
  Stack,
  Text,
} from '../';
import { Placeholder } from '../../playroom/components';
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

export const DirectWithDates: Story = {
  name: 'Direct with dates',
  render: () => (
    <Chat>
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
        <ChatMessage
          sender="user"
          name="You"
          sentDate={new Date('2026-10-23T09:43:00')}
        >
          <Text>I will send it through shortly.</Text>
        </ChatMessage>
      </ChatMessageList>
    </Chat>
  ),
};

export const DirectWithoutDates: Story = {
  name: 'Direct without dates',
  render: () => (
    <Chat>
      <ChatMessageList label="Direct conversation" type="direct">
        <ChatMessage sender="participant" name="Alex Nguyen">
          <Text>Can you summarise this role?</Text>
        </ChatMessage>
        <ChatMessage sender="participant" name="Alex Nguyen">
          <Text>The hiring manager wants a short version.</Text>
        </ChatMessage>
        <ChatMessage sender="system">
          <Text>Alex Nguyen shared role-brief.pdf.</Text>
        </ChatMessage>
        <ChatMessage sender="user" name="You">
          <Text>Sure, give me a minute.</Text>
        </ChatMessage>
        <ChatMessage sender="user" name="You">
          <Text>I will send it through shortly.</Text>
        </ChatMessage>
      </ChatMessageList>
    </Chat>
  ),
};

export const Group: Story = {
  render: () => (
    <Chat>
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
    </Chat>
  ),
};

export const WithAvatars: Story = {
  name: 'With avatars',
  render: () => (
    <Chat>
      <ChatMessageList
        label="Conversation with avatars"
        type="group"
        showAvatars
      >
        <ChatMessage
          sender="participant"
          name="Alex Nguyen"
          avatarUrl={photoPlaceholderUrl}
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
          avatar={<Placeholder width={32} height={32} shape="round" />}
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
    </Chat>
  ),
};

export const SmallSize: Story = {
  name: 'Small size',
  render: () => (
    <Chat>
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
    </Chat>
  ),
};

const CustomCard = ({
  small,
  title,
  detail,
}: {
  small?: boolean;
  title: string;
  detail: string;
}) => (
  <Card>
    <Stack space={small ? 'xsmall' : 'small'}>
      {small ? (
        <Text weight="strong" component="h5">
          {title}
        </Text>
      ) : (
        <Heading level="4">{title}</Heading>
      )}
      <Text size={small ? 'xsmall' : undefined} tone="secondary">
        {detail}
      </Text>
    </Stack>
  </Card>
);

const CustomContentExample = ({ size }: { size?: 'standard' | 'small' }) => {
  const small = size === 'small';

  return (
    <Chat>
      <ChatMessageList
        label="Custom content conversation"
        type="group"
        size={size}
      >
        <ChatMessage sender="participant" name="Alex Nguyen">
          <Text>Take a look at this role I found.</Text>
        </ChatMessage>
        <ChatMessage sender="participant" name="Alex Nguyen" variant="custom">
          <CustomCard
            small={small}
            title="Senior Product Designer"
            detail="Braid Design · Melbourne VIC"
          />
        </ChatMessage>
        <ChatMessage
          sender="participant"
          name="Alex Nguyen"
          sentDate={new Date('2026-10-23T09:41:00')}
        >
          <Text>Let me know if you want an introduction.</Text>
        </ChatMessage>
        <ChatMessage sender="assistant" name="Assistant">
          <Text>Here is a similar role you might like.</Text>
        </ChatMessage>
        <ChatMessage sender="assistant" name="Assistant" variant="custom">
          <CustomCard
            small={small}
            title="Staff Product Designer"
            detail="SEEK · Sydney NSW"
          />
        </ChatMessage>
        <ChatMessage
          sender="assistant"
          name="Assistant"
          onCopy={() => undefined}
          onFeedback={() => undefined}
        >
          <Text>
            Both roles focus on design systems and candidate experience.
          </Text>
        </ChatMessage>
        <ChatMessage sender="user" name="You">
          <Text>I was also looking at this one.</Text>
        </ChatMessage>
        <ChatMessage sender="user" name="You" variant="custom">
          <CustomCard
            small={small}
            title="Lead Product Designer"
            detail="Design Systems · Remote"
          />
        </ChatMessage>
        <ChatMessage
          sender="user"
          name="You"
          sentDate={new Date('2026-10-23T09:43:00')}
        >
          <Text>What do you think of this one?</Text>
        </ChatMessage>
      </ChatMessageList>
    </Chat>
  );
};

export const CustomContent: Story = {
  name: 'Custom content',
  render: () => <CustomContentExample />,
};

export const CustomContentSmall: Story = {
  name: 'Custom content (small)',
  render: () => <CustomContentExample size="small" />,
};

export const InChat: Story = {
  name: 'In Chat',
  render: () => (
    <Box style={{ height: 320 }}>
      <Chat userMessageAnchor="top">
        <ChatMessageList label="Scrolling conversation" type="direct">
          <ChatMessage sender="user" name="You">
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
          <ChatMessage
            sender="assistant"
            name="Assistant"
            onCopy={() => undefined}
            onFeedback={() => undefined}
          >
            <Text>A product designer, working on candidate experience.</Text>
          </ChatMessage>
        </ChatMessageList>
      </Chat>
    </Box>
  ),
};

// A side panel sits over the right edge. The scroll area stays full width so
// wheel scrolling still works under the panel, and the conversation, jump to
// latest button and footer are offset to clear it.
const sidePanelWidth = 200;

export const BesideSidePanel: Story = {
  render: () => (
    <Box style={{ height: 320 }} position="relative">
      <Chat
        userMessageAnchor="top"
        footer={
          <Box style={{ paddingRight: sidePanelWidth }}>
            <ContentBlock width="small">
              <Placeholder height={44} label="Footer" />
            </ContentBlock>
          </Box>
        }
      >
        <Box style={{ paddingRight: sidePanelWidth }}>
          <ContentBlock width="small">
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
                <Text>
                  This is a product designer role, working with the hiring team
                  on candidate experience.
                </Text>
              </ChatMessage>
            </ChatMessageList>
          </ContentBlock>
        </Box>
      </Chat>
      <Box
        position="absolute"
        top={0}
        right={0}
        pointerEvents="none"
        style={{ width: sidePanelWidth }}
      >
        <Box style={{ pointerEvents: 'auto' }}>
          <Card>
            <Text>Sources</Text>
          </Card>
        </Box>
      </Box>
    </Box>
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
    <Chat>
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
    </Chat>
  ),
};
