import type { Meta, StoryObj } from '@storybook/react-webpack5';
import { setChromatic } from 'braid-storybook/chromatic';

import {
  Avatar,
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
import { direction as scrollDirection } from '../ScrollContainer/ScrollContainer.css';

const meta = {
  title: 'Components/Chat',
  component: Chat,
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
} satisfies Meta<typeof Chat>;

export default meta;
type Story = StoryObj<typeof Chat>;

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

// Sent as the story renders, so the labels are always "Today" and "now".
export const RelativeSentTime: Story = {
  name: 'Relative sent time',
  render: () => (
    <Chat>
      <ChatMessageList label="Recent conversation" type="direct">
        <ChatMessage
          sender="participant"
          name="Alex Nguyen"
          sentDate={new Date()}
        >
          <Text>Can you summarise this role?</Text>
        </ChatMessage>
        <ChatMessage sender="user" name="You" sentDate={new Date()}>
          <Text>Sure, give me a minute.</Text>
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
          avatar={<Avatar imageUrl={photoPlaceholderUrl} />}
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
        label="Embedding content conversation"
        type="group"
        size={size}
      >
        <ChatMessage sender="participant" name="Alex Nguyen">
          <Text>Take a look at this role I found.</Text>
        </ChatMessage>
        <ChatMessage sender="participant" name="Alex Nguyen" variant="embed">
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
        <ChatMessage sender="assistant" name="Assistant" variant="embed">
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
        <ChatMessage sender="user" name="You" variant="embed">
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
  name: 'Embedding content',
  render: () => <CustomContentExample />,
};

export const CustomContentSmall: Story = {
  name: 'Embedding content (small)',
  render: () => <CustomContentExample size="small" />,
};

export const ScrollingConversation: Story = {
  name: 'Scrolling conversation',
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

const FooterExample = ({ size }: { size?: 'standard' | 'small' }) => (
  <Box style={{ height: 320 }}>
    <Chat
      footer={
        <ContentBlock width="small">
          <Placeholder height={44} label="Footer" />
        </ContentBlock>
      }
    >
      <ContentBlock width="small">
        <ChatMessageList label="Conversation" type="direct" size={size}>
          <ChatMessage sender="participant" name="Alex Nguyen">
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
          <ChatMessage sender="user" name="You">
            <Text>Make it shorter.</Text>
          </ChatMessage>
        </ChatMessageList>
      </ContentBlock>
    </Chat>
  </Box>
);

export const Footer: Story = {
  render: () => <FooterExample />,
};

export const FooterSmall: Story = {
  name: 'Footer (small)',
  render: () => <FooterExample size="small" />,
};

export const Streaming: Story = {
  render: () => (
    <Chat>
      <ChatMessageList label="Streaming conversation" type="direct">
        <ChatMessage sender="user" name="You">
          <Text>Can you summarise this role?</Text>
        </ChatMessage>
        <ChatMessage
          sender="assistant"
          name="Assistant"
          onCopy={() => undefined}
          onFeedback={() => undefined}
          streaming
        >
          <Text>This is a product designer role, working with the</Text>
        </ChatMessage>
      </ChatMessageList>
    </Chat>
  ),
};

const ScrolledUpExample = ({ streaming }: { streaming?: boolean }) => (
  <Box style={{ height: 320 }}>
    <Chat>
      <ChatMessageList label="Conversation" type="group">
        <ChatMessage sender="participant" name="Alex Nguyen">
          <Text>I sent you the new role.</Text>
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
          <Text>Can you summarise the responsibilities?</Text>
        </ChatMessage>
        <ChatMessage
          sender="assistant"
          name="Assistant"
          onCopy={() => undefined}
          onFeedback={() => undefined}
        >
          <Text>
            You will own end-to-end design across search and applications.
          </Text>
        </ChatMessage>
        <ChatMessage sender="user" name="You">
          <Text>What does the hiring process look like?</Text>
        </ChatMessage>
        <ChatMessage sender="participant" name="Alex Nguyen">
          <Text>There is a portfolio review and a design exercise.</Text>
        </ChatMessage>
        {streaming ? (
          <ChatMessage sender="assistant" name="Assistant" streaming>
            <Text>The portfolio review comes first, then</Text>
          </ChatMessage>
        ) : null}
      </ChatMessageList>
    </Chat>
  </Box>
);

const scrollToTop: NonNullable<Story['play']> = async ({ canvasElement }) => {
  const scroller = canvasElement.querySelector<HTMLElement>(
    `.${scrollDirection.vertical}`,
  );

  if (scroller) {
    scroller.scrollTop = 0;
  }
};

// Scrolled away from the end, so the jump to latest button shows.
export const ScrolledUp: Story = {
  name: 'Scrolled up',
  parameters: {
    chromatic: {
      ...setChromatic({ viewports: ['mobile', 'tablet'] }),
      delay: 300,
    },
  },
  render: () => <ScrolledUpExample />,
  play: scrollToTop,
};

// The jump to latest button shows a loader while a reply is streaming.
export const ScrolledUpWhileStreaming: Story = {
  name: 'Scrolled up while streaming',
  parameters: {
    chromatic: {
      ...setChromatic({ viewports: ['mobile', 'tablet'] }),
      delay: 300,
    },
  },
  render: () => <ScrolledUpExample streaming />,
  play: async (context) => {
    await scrollToTop(context);

    // Hold the loader on its first frame, so the screenshot is stable.
    for (const svg of context.canvasElement.querySelectorAll('svg')) {
      svg.pauseAnimations();
      svg.setCurrentTime(0);
    }
  },
};

// A side panel sits over the right edge. The scroll area stays full width so
// wheel scrolling still works under the panel, and the conversation, jump to
// latest button and footer are offset to clear it.
const sidePanelWidth = 200;

export const BesideSidePanel: Story = {
  parameters: {
    chromatic: setChromatic({ viewports: ['tablet'] }),
  },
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

export const LongUnbrokenText: Story = {
  name: 'Layout: Handle long-unbroken text',
  render: () => (
    <Chat>
      <ChatMessageList
        label="Unbroken text conversation"
        type="group"
        showAvatars
      >
        <ChatMessage sender="participant" name="Alex Nguyen">
          <Text>
            https://example.com/roles/senior-product-designer-candidate-experience-2026-10-23-very-long-unbroken-url
          </Text>
        </ChatMessage>
        <ChatMessage sender="system">
          <Text>
            AlexNguyenSharedAVeryLongUnbrokenFilenameWithoutAnySpacesInIt.pdf
          </Text>
        </ChatMessage>
        <ChatMessage
          sender="assistant"
          name="Assistant"
          onCopy={() => undefined}
          onFeedback={() => undefined}
        >
          <Text>
            SupercalifragilisticexpialidociousSupercalifragilisticexpialidocious
          </Text>
        </ChatMessage>
        <ChatMessage sender="user" name="You">
          <Text>
            ReallyLongUnbrokenWordInAUserMessageBubbleThatShouldWrapCleanly
          </Text>
        </ChatMessage>
      </ChatMessageList>
    </Chat>
  ),
};

export const Contrast: Story = {
  name: 'Chat contrast',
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
