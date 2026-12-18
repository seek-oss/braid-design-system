import { TitleLink } from '@braid-design-system/docs-ui';
import source from '@braid-design-system/source.macro';
import dedent from 'dedent';
import { useEffect, useState } from 'react';
import Code from 'site/App/Code/Code';
import type { ComponentDocs } from 'site/types';

import {
  Avatar,
  Box,
  Button,
  Card,
  Chat,
  ChatMessage,
  ChatMessageList,
  Heading,
  IconLanguage,
  IconRefresh,
  Inline,
  List,
  Notice,
  Stack,
  Strong,
  Text,
  TextLink,
  Textarea,
} from '../';
import { dataAttributeDocs } from '../private/dataAttribute.docs';

import { photoExampleUrl } from '../Avatar/photoPlaceholder.css';
import { Placeholder } from '../../playroom/components';
import { chatAvatarSizePx } from './ChatMessageTurn.css';

const incomingMessages: Array<{
  sender: 'assistant' | 'participant' | 'user' | 'system';
  name?: string;
  text: string;
}> = [
  {
    sender: 'participant',
    name: 'Frank Smith',
    text: 'I sent you the new role.',
  },
  {
    sender: 'participant',
    name: 'Alex Nguyen',
    text: 'Can you summarise it?',
  },
  {
    sender: 'system',
    text: 'Assistant joined the conversation.',
  },
  {
    sender: 'assistant',
    name: 'Assistant',
    text: 'This is a product designer role, working with the hiring team on candidate experience.',
  },
  {
    sender: 'user',
    name: 'You',
    text: 'Make it shorter.',
  },
  {
    sender: 'assistant',
    name: 'Assistant',
    text: 'A product designer, working on candidate experience.',
  },
  {
    sender: 'user',
    name: 'You',
    text: 'Thanks. Can you draft a reply?',
  },
  {
    sender: 'assistant',
    name: 'Assistant',
    text: 'Here is a short reply you can send to Alex.',
  },
  {
    sender: 'participant',
    name: 'Alex Nguyen',
    text: 'That sounds right. What happens next?',
  },
  {
    sender: 'assistant',
    name: 'Assistant',
    text: 'Share the summary with the hiring manager, then book a chat with Alex.',
  },
  {
    sender: 'user',
    name: 'You',
    text: 'I will send it now.',
  },
];

const openingMessageCount = 1;

const IncomingConversation = () => {
  const [messages, setMessages] = useState(() =>
    incomingMessages.slice(0, openingMessageCount),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setMessages((current) => {
        const next = incomingMessages[current.length];

        if (!next) {
          return incomingMessages.slice(0, openingMessageCount);
        }

        return [...current, next];
      });
    }, 2200);

    return () => window.clearInterval(id);
  }, []);

  return (
    <Stack space="medium">
      <Text tone="secondary" size="small">
        This example adds a message every two seconds, then starts again.
      </Text>
      <Box style={{ height: 280 }}>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            {messages.map((message, index) => (
              <ChatMessage
                key={`${message.sender}-${index}`}
                sender={message.sender}
                name={message.name}
                onCopy={
                  message.sender === 'assistant' ? () => undefined : undefined
                }
                onFeedback={
                  message.sender === 'assistant' ? () => undefined : undefined
                }
              >
                <Text>{message.text}</Text>
              </ChatMessage>
            ))}
          </ChatMessageList>
        </Chat>
      </Box>
    </Stack>
  );
};

const constrainedMessages = [
  {
    sender: 'participant' as const,
    name: 'Frank Smith',
    text: 'I sent you the new role. It is a senior product designer position on the candidate experience team.',
  },
  {
    sender: 'user' as const,
    name: 'You',
    text: 'Thanks. Can you summarise the responsibilities for me?',
  },
  {
    sender: 'assistant' as const,
    name: 'Assistant',
    text: 'You will own end-to-end design across search and applications, working with researchers and engineers to simplify how candidates find and apply for jobs.',
  },
  {
    sender: 'user' as const,
    name: 'You',
    text: 'Great. What does the hiring process look like?',
  },
  {
    sender: 'assistant' as const,
    name: 'Assistant',
    text: 'There is a portfolio review, a conversation with the hiring manager, and a short design exercise with the team.',
  },
];

const FooterConversation = () => {
  const [draft, setDraft] = useState('');

  return (
    <Box style={{ height: 280 }}>
      <Chat
        footer={
          <Textarea
            aria-label="Message"
            placeholder="Type a message"
            value={draft}
            onChange={(event) => setDraft(event.currentTarget.value)}
          />
        }
      >
        <ChatMessageList label="Conversation" type="group">
          {constrainedMessages.map((message, index) => (
            <ChatMessage
              key={index}
              sender={message.sender}
              name={message.name}
              onCopy={
                message.sender === 'assistant' ? () => undefined : undefined
              }
              onFeedback={
                message.sender === 'assistant' ? () => undefined : undefined
              }
            >
              <Text>{message.text}</Text>
            </ChatMessage>
          ))}
        </ChatMessageList>
      </Chat>
    </Box>
  );
};

const streamingTurns: Array<{
  prompt: string;
  replyChunks: string[];
}> = [
  {
    prompt: 'Can you summarise this role?',
    replyChunks: [
      'This is a senior product designer role ',
      'working with the hiring team on candidate experience. ',
      'You will partner closely with engineers, researchers, and product managers ',
      'to simplify how candidates discover, evaluate, and apply for jobs.',
    ],
  },
  {
    prompt: 'What should I highlight in the job ad?',
    replyChunks: [
      'Lead with the impact on millions of job seekers, ',
      'mention the close collaboration across product and engineering, ',
      'and call out flexible working arrangements. ',
      'Keep the requirements focused on core design craft, ',
      'systems thinking, and experience shipping end-to-end flows ',
      'rather than a long checklist of tools. ',
      'You can also include a short note on the team culture ',
      'and how the interview process works so candidates know what to expect ',
      'before they apply.',
    ],
  },
  {
    prompt: 'Can you draft a short opening paragraph?',
    replyChunks: [
      'Join our candidate experience team to help millions of people ',
      'find their next role with confidence. ',
      'You will own end-to-end design across search and applications, ',
      'working alongside researchers and engineers to turn complex workflows ',
      'into clear, accessible experiences. ',
      'We value thoughtful craft, curiosity, and collaborative problem solving ',
      'over rigid processes, and offer flexible hybrid working ',
      'so you can do your best work.',
    ],
  },
];

const StreamingConversation = () => {
  const [runKey, setRunKey] = useState(0);
  const [step, setStep] = useState(0);

  // Build a flat timeline of states: for each turn, show the prompt, then
  // stream the reply chunk by chunk, with a brief pause before the next turn.
  const totalSteps = streamingTurns.reduce(
    (sum, turn) => sum + 1 + turn.replyChunks.length + 3,
    0,
  );
  const lastStep = totalSteps - 1;
  const isFinished = step >= lastStep;

  useEffect(() => {
    if (isFinished) {
      return;
    }

    const id = window.setInterval(() => {
      setStep((current) => Math.min(current + 1, lastStep));
    }, 350);

    return () => window.clearInterval(id);
  }, [isFinished, lastStep, runKey]);

  const messages: Array<{
    sender: 'user' | 'assistant';
    text: string;
    streaming?: boolean;
  }> = [];
  let remaining = step;

  for (const turn of streamingTurns) {
    messages.push({ sender: 'user', text: turn.prompt });

    if (remaining === 0) {
      break;
    }

    remaining -= 1;

    const visibleChunks = Math.min(remaining, turn.replyChunks.length);

    if (visibleChunks > 0) {
      messages.push({
        sender: 'assistant',
        text: turn.replyChunks.slice(0, visibleChunks).join(''),
        streaming: visibleChunks < turn.replyChunks.length,
      });
    }

    if (remaining < turn.replyChunks.length + 3) {
      break;
    }

    remaining -= turn.replyChunks.length + 3;
  }

  return (
    <Stack space="medium">
      <Text tone="secondary" size="small">
        This example streams a three-turn direct conversation once, with a
        button to replay it.
      </Text>
      <Box style={{ height: 280 }}>
        <Chat key={runKey} userMessageAnchor="top">
          <ChatMessageList label="Assistant conversation" type="direct">
            {messages.map((message, index) => (
              <ChatMessage
                key={`${message.sender}-${index}`}
                sender={message.sender}
                name={message.sender === 'user' ? 'You' : 'Assistant'}
                streaming={message.streaming}
                onCopy={
                  message.sender === 'assistant' ? () => undefined : undefined
                }
                onFeedback={
                  message.sender === 'assistant' ? () => undefined : undefined
                }
              >
                <Text>{message.text}</Text>
              </ChatMessage>
            ))}
          </ChatMessageList>
        </Chat>
      </Box>
      <Inline space="small">
        <Button
          size="small"
          variant="transparent"
          bleed
          icon={<IconRefresh />}
          onClick={() => {
            setStep(0);
            setRunKey((current) => current + 1);
          }}
        >
          Start over
        </Button>
      </Inline>
    </Stack>
  );
};

const docs: ComponentDocs = {
  category: 'Content',
  description: (
    <Text>
      A conversation between the person using the product, other people, and an
      assistant.
    </Text>
  ),
  subComponents: ['ChatMessageList', 'ChatMessage'],
  Example: () =>
    source(
      <Chat>
        <ChatMessageList label="Conversation" type="group">
          <ChatMessage sender="participant" name="Alex Nguyen">
            <Text>This is a conversation participant message.</Text>
          </ChatMessage>
          <ChatMessage sender="user" name="You">
            <Text>This is a user message.</Text>
          </ChatMessage>
          <ChatMessage
            sender="assistant"
            name="Assistant"
            onCopy={() => undefined}
            onFeedback={() => undefined}
          >
            <Text>This is a message from an assistant.</Text>
          </ChatMessage>
        </ChatMessageList>
      </Chat>,
    ),
  accessibility: (
    <Stack space="large">
      <Text>
        Uses the{' '}
        <TextLink href="https://w3c.github.io/aria/#log">
          ARIA log role
        </TextLink>
        , named by the <Strong>label</Strong> prop on{' '}
        <Strong>ChatMessageList</Strong>.
      </Text>
      <Text>
        Messages already on the page are not announced. Messages added after
        that are announced politely. Keep the list mounted and add to it, so the
        conversation is announced once. While an assistant message has{' '}
        <Strong>streaming</Strong> set, the log is marked{' '}
        <Strong>aria-busy</Strong> so assistive technology waits for the
        finished reply rather than announcing each chunk.
      </Text>
      <Text>
        Each turn of messages from the same sender is one list item. Provide a{' '}
        <Strong>name</Strong> so the sender is read at the start of the item,
        including when the name is not shown. A <Strong>system</Strong> message
        has no name.
      </Text>
      <Text>
        Copy and feedback are buttons on an assistant turn, after its content.
        The chosen feedback response uses pressed state.
      </Text>
    </Stack>
  ),
  alternatives: [
    {
      name: 'Notice',
      description:
        'For a conditional message in response to an action or system activity.',
    },
    {
      name: 'Alert',
      description: 'For a strong message at page or section level.',
    },
    {
      name: 'Card',
      description: 'For a contained block of content outside a conversation.',
    },
  ],
  docSections: {
    appearance: [
      {
        label: 'Choosing a sender',
        description: (
          <>
            <Text>
              Set <Strong>sender</Strong> on <Strong>ChatMessage</Strong> to say
              who the message is from.
            </Text>
            <List space="large">
              <Text>
                <Strong>user</Strong> is the person using the product. Messages
                sit at the end.
              </Text>
              <Text>
                <Strong>participant</Strong> is another person. Messages sit at
                the start.
              </Text>
              <Text>
                <Strong>assistant</Strong> is a responding AI. Messages sit at
                the start as body text, and can include copy and feedback.
              </Text>
              <Text>
                <Strong>system</Strong> is the conversation itself, such as
                someone joining. The message is centered, with no name and no
                avatar.
              </Text>
            </List>
          </>
        ),
        Example: () =>
          source(
            <Chat>
              <ChatMessageList label="Conversation" type="group">
                <ChatMessage sender="participant" name="Alex Nguyen">
                  <Text>This is a conversation participant message.</Text>
                </ChatMessage>
                <ChatMessage sender="user" name="You">
                  <Text>This is a user message.</Text>
                </ChatMessage>
                <ChatMessage sender="system">
                  <Text>This is a system message.</Text>
                </ChatMessage>
                <ChatMessage
                  sender="assistant"
                  name="Assistant"
                  onCopy={() => undefined}
                  onFeedback={() => undefined}
                >
                  <Text>This is a message from an assistant.</Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          ),
      },
      {
        label: 'Conversation type',
        description: (
          <>
            <Text>
              Set <Strong>type</Strong> on <Strong>ChatMessageList</Strong> to{' '}
              <Strong>direct</Strong> or <Strong>group</Strong>.
            </Text>
            <Stack space="medium">
              <Heading level="4">
                <TitleLink label="direct-conversation">
                  &rdquo;direct&ldquo;
                </TitleLink>
              </Heading>
              <Text>
                For a conversation with one other sender, so each{' '}
                <TextLink href="#turns">turn</TextLink>&rsquo;s{' '}
                <Strong>name</Strong> is not needed to tell people apart.
              </Text>
            </Stack>
            <Notice>
              <Text>
                A <Strong>name</Strong> is required on every message except{' '}
                <Strong>system</Strong>. When it is not shown, including for{' '}
                <Strong>user</Strong> turns, the name is still available to
                assistive technology.
              </Text>
            </Notice>
          </>
        ),
        Example: () =>
          source(
            <Chat>
              <ChatMessageList label="Direct conversation" type="direct">
                <ChatMessage sender="participant" name="Alex Nguyen">
                  <Text>Can you summarise this role?</Text>
                </ChatMessage>
                <ChatMessage sender="participant" name="Alex Nguyen">
                  <Text>When you have time.</Text>
                </ChatMessage>
                <ChatMessage sender="user" name="You">
                  <Text>Sure thing.</Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          ),
      },
      {
        description: (
          <>
            <Stack space="medium">
              <Heading level="4">
                <TitleLink label="group-conversation">
                  &rdquo;group&ldquo;
                </TitleLink>
              </Heading>
              <Text>
                For a conversation involving more than two message senders
                (excluding <Strong>system</Strong>). The <Strong>name</Strong>{' '}
                is shown above the messages of each of their{' '}
                <TextLink href="#turns">turns</TextLink>.
              </Text>
            </Stack>
          </>
        ),
        Example: () =>
          source(
            <Chat>
              <ChatMessageList label="Group conversation" type="group">
                <ChatMessage sender="participant" name="Alex Nguyen">
                  <Text>Can you summarise this role?</Text>
                </ChatMessage>
                <ChatMessage sender="participant" name="Sam Taylor">
                  <Text>I can help with that.</Text>
                </ChatMessage>
                <ChatMessage sender="user" name="You">
                  <Text>Thanks Sam.</Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          ),
      },
      {
        label: 'Message content',
        description: (
          <Text>
            Pass <TextLink href="/components/Text">Text</TextLink> as the child
            of <Strong>ChatMessage</Strong>. A message can also hold other
            content, such as a{' '}
            <TextLink href="/components/Stack">Stack</TextLink> or a{' '}
            <TextLink href="/components/List">List</TextLink>. By default,{' '}
            <Strong>Text</Strong> follows the message list <Strong>size</Strong>
            .
          </Text>
        ),
        Example: () =>
          source(
            <Chat>
              <ChatMessageList label="Conversation" type="direct">
                <ChatMessage sender="assistant" name="Assistant">
                  <Stack space="medium">
                    <Text>
                      A product designer, working on candidate experience.
                    </Text>
                    <List space="small">
                      <Text>Works with the hiring team</Text>
                      <Text>Shapes the candidate experience</Text>
                    </List>
                  </Stack>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          ),
      },
      {
        label: 'Turns',
        description: (
          <Stack space="large">
            <Text>
              Consecutive messages from the same sender are one turn. The name
              and avatar are shown once, and the sent time and actions follow
              the turn. The list builds the turns, so pass a flat array of
              messages.
            </Text>
            <Text>
              A new turn starts when <Strong>sender</Strong> or{' '}
              <Strong>name</Strong> changes, or at local midnight when messages
              include a <Strong>sentDate</Strong>. Messages without a{' '}
              <Strong>sentDate</Strong> stay in the current turn. The turn uses
              the first <Strong>name</Strong>, and the last{' '}
              <Strong>avatar</Strong>, <Strong>avatarUrl</Strong>,{' '}
              <Strong>sentDate</Strong>, <Strong>onCopy</Strong> and{' '}
              <Strong>onFeedback</Strong>.
            </Text>
            <Code playroom={false}>
              {dedent`
                import {
                  Chat,
                  ChatMessage,
                  ChatMessageList,
                  Text,
                } from 'braid-design-system';

                <Chat>
                  <ChatMessageList label="Conversation" type="direct">
                    {messages.map((message) => (
                      <ChatMessage
                        key={message.id}
                        sender={message.sender}
                        name={message.name}
                        sentDate={message.sentAt}
                      >
                        <Text>{message.text}</Text>
                      </ChatMessage>
                    ))}
                  </ChatMessageList>
                </Chat>
              `}
            </Code>
            <Notice>
              <Text>
                Two <Strong>participant</Strong> messages in a row from people
                with different names are separate turns. Ensure the{' '}
                <Strong>type</Strong> on the list is set to{' '}
                <TextLink href="#group-conversation">
                  &rdquo;group&ldquo;
                </TextLink>
                .
              </Text>
            </Notice>
          </Stack>
        ),
        Example: () =>
          source(
            <Chat>
              <ChatMessageList label="Conversation" type="direct">
                <ChatMessage
                  sender="participant"
                  name="Alex Nguyen"
                  sentDate={new Date('2026-10-23T09:41:00')}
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
                  sentDate={new Date('2026-10-23T09:43:00')}
                >
                  <Text>I can do that.</Text>
                </ChatMessage>
                <ChatMessage sender="user" name="You">
                  <Text>Give me a minute.</Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          ),
      },
      {
        label: 'Custom messages',
        description: (
          <Text>
            Set <Strong>variant</Strong> to <Strong>custom</Strong> on a{' '}
            <Strong>ChatMessage</Strong> for content with no bubble, such as a
            card or a list of suggested replies. It joins the turn around it, in
            the same column. The sent time and actions follow the turn.
          </Text>
        ),
        Example: () =>
          source(
            <Chat>
              <ChatMessageList label="Conversation" type="direct">
                <ChatMessage sender="participant" name="Alex Nguyen">
                  <Text>Take a look at this role I found.</Text>
                </ChatMessage>
                <ChatMessage
                  sender="participant"
                  name="Alex Nguyen"
                  variant="custom"
                >
                  <Card>
                    <Stack space="small">
                      <Heading level="4">Senior Product Designer</Heading>
                      <Text tone="secondary">Braid Design · Melbourne VIC</Text>
                    </Stack>
                  </Card>
                </ChatMessage>
                <ChatMessage
                  sender="participant"
                  name="Alex Nguyen"
                  sentDate={new Date('2026-10-23T09:41:00')}
                >
                  <Text>Let me know if you want an introduction.</Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          ),
      },
      {
        label: 'Sent date',
        description: (
          <Stack space="large">
            <Text>
              Pass <Strong>sentDate</Strong> as a <Strong>Date</Strong>, date
              string or timestamp. It is shown under a <Strong>user</Strong> or{' '}
              <Strong>participant</Strong> turn, and adds a day stamp to the
              first turn of each day. The stamp reads Today, Yesterday or the
              date, in the reader&rsquo;s locale.
            </Text>

            <Text icon={<IconLanguage />} tone="promote">
              To format or localise the time or the day stamp, see{' '}
              <TextLink href="#translations-and-formatting">
                translations and formatting
              </TextLink>{' '}
              below.
            </Text>
          </Stack>
        ),
        Example: () =>
          source(
            <Chat>
              <ChatMessageList label="Conversation" type="direct">
                <ChatMessage
                  sender="user"
                  name="You"
                  sentDate={new Date('2026-10-23T09:42:00')}
                >
                  <Text>Make it shorter.</Text>
                </ChatMessage>
                <ChatMessage
                  sender="assistant"
                  name="Assistant"
                  sentDate={new Date('2026-10-23T09:43:00')}
                >
                  <Text>
                    This is a product designer role, working with the hiring
                    team.
                  </Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          ),
      },
      {
        label: 'Size',
        description: (
          <Text>
            You can tailor the size of the <Strong>ChatMessageList</Strong> via
            the <Strong>size</Strong> prop, which accepts either{' '}
            <Strong>standard</Strong> (default) or <Strong>small</Strong>.
          </Text>
        ),
        Example: () =>
          source(
            <Chat>
              <ChatMessageList label="Conversation" type="group" size="small">
                <ChatMessage sender="participant" name="Alex Nguyen">
                  <Text>Can you summarise this role?</Text>
                </ChatMessage>
                <ChatMessage sender="assistant" name="Assistant">
                  <Text>This is a product designer role.</Text>
                </ChatMessage>
                <ChatMessage sender="user" name="You">
                  <Text>Make it shorter.</Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          ),
      },
      {
        label: 'Showing avatars',
        description: (
          <Stack space="large">
            <Text>
              Set <Strong>showAvatars</Strong> on{' '}
              <Strong>ChatMessageList</Strong> to show an{' '}
              <TextLink href="/components/Avatar">Avatar</TextLink> beside each{' '}
              <Strong>participant</Strong> and <Strong>assistant</Strong> turn.
            </Text>
            <Text>
              Uses the <Strong>name</Strong> and <Strong>avatarUrl</Strong> (if
              provided) provided to the <Strong>ChatMessage</Strong>.
            </Text>
            <Text>
              To use your own component, pass <Strong>avatar</Strong> to a
              message instead. It replaces the <Strong>Avatar</Strong>, and
              cannot be used together with <Strong>avatarUrl</Strong>. Custom
              avatars should be no larger than {chatAvatarSizePx} by{' '}
              {chatAvatarSizePx}.
            </Text>
          </Stack>
        ),
        Example: () => {
          const { value } = source(
            <Chat>
              <ChatMessageList label="Conversation" type="group" showAvatars>
                <ChatMessage sender="participant" name="Frank Smith">
                  <Text>
                    Passes the <Strong>name</Strong> to the{' '}
                    <TextLink href="/components/Avatar">Avatar</TextLink>.
                  </Text>
                </ChatMessage>
                <ChatMessage
                  sender="participant"
                  name="Alex Nguyen"
                  avatarUrl={photoExampleUrl}
                >
                  <Text>
                    Passes the <Strong>avatarUrl</Strong> to the{' '}
                    <TextLink href="/components/Avatar">Avatar</TextLink>.
                  </Text>
                </ChatMessage>
                <ChatMessage
                  sender="participant"
                  name="Sam Taylor"
                  avatar={
                    <Placeholder
                      height={32}
                      width={32}
                      label="A"
                      shape="round"
                    />
                  }
                >
                  <Text>
                    This is a custom <Strong>avatar</Strong>.
                  </Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          );

          const { code } = source(
            <Chat>
              <ChatMessageList label="Conversation" type="direct" showAvatars>
                <ChatMessage
                  sender="participant"
                  name="Alex Nguyen"
                  avatarUrl="https://example.com/photo.jpg"
                  sentDate={new Date('2026-10-23T09:41:00')}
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
                  avatar={
                    <Avatar
                      name="Assistant"
                      imageUrl="https://example.com/photo.jpg"
                    />
                  }
                  onCopy={() => undefined}
                  onFeedback={() => undefined}
                >
                  <Text>
                    This is a product designer role, working with the hiring
                    team on candidate experience.
                  </Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          );

          return { code, value };
        },
      },
    ],
    layout: [
      {
        label: 'Scrolling',
        description: (
          <>
            <Text>
              <Strong>Chat</Strong> fills the height of its parent, and holds
              the <Strong>ChatMessageList</Strong>. Give the parent a height, or
              place the scroller in a column so it fills the space. Scrolling up
              presents a jump to latest button to return the user to the end.
            </Text>

            <Text>
              By default, new messages are pinned to the end of the list, and
              the list opens on the latest message.
            </Text>
          </>
        ),
        Example: () => ({
          code: dedent`
            <Box style={{ height: 280 }}>
              <Chat>
                <ChatMessageList label="Conversation" type="group">
                  <ChatMessage sender="participant" name="Alex Nguyen">
                    <Text>Can you summarise this role?</Text>
                  </ChatMessage>
                  <ChatMessage sender="assistant" name="Assistant">
                    <Text>
                      This is a product designer role, working with the hiring
                      team on candidate experience.
                    </Text>
                  </ChatMessage>
                  <ChatMessage sender="user" name="You">
                    <Text>Make it shorter.</Text>
                  </ChatMessage>
                </ChatMessageList>
              </Chat>
            </Box>
          `,
          value: <IncomingConversation />,
        }),
      },
      {
        label: 'Footer',
        description: (
          <Stack space="large">
            <Text>
              Pass <Strong>footer</Strong> to <Strong>Chat</Strong> to render
              content below the conversation, such as a prompt composer. The
              footer stays fixed while the list scrolls, and it is not part of
              the scroll area or the message list.
            </Text>
          </Stack>
        ),
        Example: () => ({
          code: dedent`
            <Box style={{ height: 280 }}>
              <Chat
                footer={
                  <Textarea
                    aria-label="Message"
                    placeholder="Type a message"
                  />
                }
              >
                <ChatMessageList label="Conversation" type="group">
                  <ChatMessage sender="participant" name="Frank Smith">
                    <Text>I sent you the new role.</Text>
                  </ChatMessage>
                  <ChatMessage sender="user" name="You">
                    <Text>Can you summarise the responsibilities?</Text>
                  </ChatMessage>
                </ChatMessageList>
              </Chat>
            </Box>
          `,
          value: <FooterConversation />,
        }),
      },
      {
        label: 'Streaming',
        description: (
          <Stack space="large">
            <Text>
              Set <Strong>userMessageAnchor</Strong> to <Strong>top</Strong> on{' '}
              <Strong>Chat</Strong> for conversations where replies stream in,
              such as a direct chat with an assistant. By default it is{' '}
              <Strong>bottom</Strong>, which pins new messages to the end of the
              list.
            </Text>
            <Text>
              With <Strong>userMessageAnchor</Strong> set to{' '}
              <Strong>top</Strong>, the list aligns a new user message to the
              top of the scroll container so the reply can grow below without
              shifting the prompt out of view.
            </Text>
            <Text>
              Additionally, set <Strong>streaming</Strong> on an{' '}
              <Strong>assistant</Strong> <Strong>ChatMessage</Strong> while its
              reply is still being generated. Newly appended words fade in
              smoothly, and the log is marked <Strong>aria-busy</Strong> so
              assistive technology waits for the finished reply rather than
              announcing each chunk. Clear <Strong>streaming</Strong> once the
              reply completes.
            </Text>
            <Notice>
              <Text>
                The word fade only applies to text passed as React children of
                the message. Content rendered from a prop, such as a Markdown
                component that takes a <Strong>text</Strong> prop, is not split
                into words, so that component needs its own reveal if it should
                fade in. The message still sets <Strong>aria-busy</Strong> and
                holds back copy and feedback until <Strong>streaming</Strong> is
                cleared.
              </Text>
            </Notice>
          </Stack>
        ),
        Example: () => ({
          code: dedent`
            <Box style={{ height: 280 }}>
              <Chat userMessageAnchor="top">
                <ChatMessageList label="Assistant conversation" type="direct">
                  <ChatMessage sender="user" name="You">
                    <Text>Can you summarise this role?</Text>
                  </ChatMessage>
                  <ChatMessage sender="assistant" name="Assistant" streaming>
                    <Text>
                      This is a product designer role working with the hiring
                      team on candidate experience.
                    </Text>
                  </ChatMessage>
                </ChatMessageList>
              </Chat>
            </Box>
          `,
          value: <StreamingConversation />,
        }),
      },
    ],
    interaction: [
      {
        label: 'Copy',
        description: (
          <Text>
            Pass <Strong>onCopy</Strong> to an <Strong>assistant</Strong>{' '}
            message to show a copy button. Copy the message from your own state.
            Return a promise when the copy is async. The button shows it has
            copied once that succeeds, and stays as Copy if it fails.
          </Text>
        ),
        Example: () =>
          source(
            <Chat>
              <ChatMessageList label="Conversation" type="direct">
                <ChatMessage
                  sender="assistant"
                  name="Assistant"
                  onCopy={() => undefined}
                >
                  <Text>
                    This is a product designer role, working with the hiring
                    team on candidate experience.
                  </Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          ),
      },
      {
        label: 'Feedback',
        description: (
          <Text>
            Pass <Strong>onFeedback</Strong> to an <Strong>assistant</Strong>{' '}
            message to show positive and negative buttons. Choosing a response
            calls <Strong>onFeedback</Strong> with <Strong>positive</Strong> or{' '}
            <Strong>negative</Strong>. Choosing the same response again clears
            it and calls <Strong>onFeedback</Strong> with{' '}
            <Strong>undefined</Strong>.
          </Text>
        ),
        Example: () =>
          source(
            <Chat>
              <ChatMessageList label="Conversation" type="direct">
                <ChatMessage
                  sender="assistant"
                  name="Assistant"
                  onFeedback={() => undefined}
                >
                  <Text>
                    This is a product designer role, working with the hiring
                    team on candidate experience.
                  </Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          ),
      },
      {
        label: 'Translations and formatting',
        description: (
          <Stack space="large">
            <Text tone="promote" id="translations">
              <IconLanguage title="Translation hint" titleId="translations" />{' '}
              Pass <Strong>translations</Strong> to <Strong>Chat</Strong> to
              customise <Strong>copy</Strong>, <Strong>copySuccess</Strong>,{' '}
              <Strong>feedbackPositive</Strong>,{' '}
              <Strong>feedbackNegative</Strong> and{' '}
              <Strong>jumpToLatest</Strong>. These default to English. Translate
              the <Strong>label</Strong> and the message content yourself.
            </Text>
            <Text>
              The day stamp uses the reader&rsquo;s locale, and the sent time
              uses a 12-hour clock. Pass <Strong>formatDayStamp</Strong> and{' '}
              <Strong>formatTime</Strong> to <Strong>ChatMessageList</Strong> to
              match a format your app already uses. Each receives a{' '}
              <Strong>Date</Strong> and returns the text to show.{' '}
              <Strong>formatDayStamp</Strong> replaces every day stamp,
              including Today and Yesterday.
            </Text>
          </Stack>
        ),
        Example: () =>
          source(
            <Chat
              translations={{
                copy: 'Copiar',
                copySuccess: 'Copiado',
                feedbackPositive: 'Buena respuesta',
                feedbackNegative: 'Mala respuesta',
                jumpToLatest: 'Ir al último',
              }}
            >
              <ChatMessageList
                label="Conversación"
                type="direct"
                formatDayStamp={(date) =>
                  new Intl.DateTimeFormat('es', {
                    dateStyle: 'medium',
                  }).format(date)
                }
                formatTime={(date) =>
                  new Intl.DateTimeFormat('es', {
                    hour: 'numeric',
                    minute: '2-digit',
                  }).format(date)
                }
              >
                <ChatMessage
                  sender="user"
                  name="Tú"
                  sentDate={new Date('2026-10-23T09:42:00')}
                >
                  <Text>Hazlo más corto.</Text>
                </ChatMessage>
                <ChatMessage
                  sender="assistant"
                  name="Asistente"
                  onCopy={() => undefined}
                  onFeedback={() => undefined}
                >
                  <Text>Un diseñador de producto.</Text>
                </ChatMessage>
              </ChatMessageList>
            </Chat>,
          ),
      },
    ],
    bestPractices: [
      {
        label: 'When to use',
        description: (
          <Stack space="xlarge">
            <Stack space="large">
              <Text>Use Chat:</Text>
              <List space="large">
                <Text>
                  for a conversation between the person using the product, other
                  people, and an assistant
                </Text>
                <Text>
                  to show a system line in the conversation, such as someone
                  joining
                </Text>
                <Text>to offer copy or feedback on an assistant response</Text>
              </List>
            </Stack>
            <Stack space="large">
              <Text>Don&rsquo;t use Chat:</Text>
              <List space="large">
                <Text>
                  for a status outside the conversation (use{' '}
                  <TextLink href="/components/Notice">Notice</TextLink> or{' '}
                  <TextLink href="/components/Alert">Alert</TextLink> instead)
                </Text>
                <Text>
                  for a comment or review that is not part of a back-and-forth
                  conversation.
                </Text>
              </List>
            </Stack>
          </Stack>
        ),
      },
      dataAttributeDocs({
        code: `
          <Chat
            data={{ testid: 'chat' }}
            // => data-testid="chat"
          >
            <ChatMessageList
              label="Conversation"
              type="direct"
              data={{ testid: 'conversation' }}
              // => data-testid="conversation"
            >
              <ChatMessage
                sender="user"
                name="You"
                data={{ testid: 'message-1' }}
                // => data-testid="message-1"
              >
                ...
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        `,
        supportsNativeSyntax: false,
      }),
    ],
  },
};

export default docs;
