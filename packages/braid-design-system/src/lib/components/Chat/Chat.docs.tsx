import { TitleLink } from '@braid-design-system/docs-ui';
import source from '@braid-design-system/source.macro';
import dedent from 'dedent';
import { useCallback, useEffect, useRef, useState } from 'react';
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
  List,
  Notice,
  Stack,
  Strong,
  Text,
  TextLink,
  Textarea,
} from '../';
import { Placeholder } from '../../playroom/components';
import { IconContainer, type IconContainerProps } from '../icons/IconContainer';
import type { SVGProps } from '../icons/SVGTypes';
import { dataAttributeDocs } from '../private/dataAttribute.docs';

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

const PlayIconSvg = (props: SVGProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    focusable="false"
    fill="currentColor"
    width={16}
    height={16}
    {...props}
  >
    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11.1-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14Z" />
  </svg>
);

const PlayIcon = (props: IconContainerProps) => (
  <IconContainer {...props}>
    {(svgProps) => <Box component={PlayIconSvg} {...svgProps} />}
  </IconContainer>
);

const PauseIconSvg = (props: SVGProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    focusable="false"
    fill="currentColor"
    width={16}
    height={16}
    {...props}
  >
    <path d="M7 4a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1H7Zm7 0a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1h-3Z" />
  </svg>
);

const PauseIcon = (props: IconContainerProps) => (
  <IconContainer {...props}>
    {(svgProps) => <Box component={PauseIconSvg} {...svgProps} />}
  </IconContainer>
);

const hoverPlayDelayMs = 100;

const useAutoPlayDemo = (onPlay?: () => void) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const hoverTimeoutRef = useRef<number | null>(null);
  const manuallyPausedRef = useRef(false);
  const startedByHoverRef = useRef(false);

  const clearHoverTimeout = useCallback(() => {
    if (hoverTimeoutRef.current !== null) {
      window.clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => clearHoverTimeout, [clearHoverTimeout]);

  const play = useCallback(() => {
    clearHoverTimeout();
    manuallyPausedRef.current = false;
    startedByHoverRef.current = false;
    onPlay?.();
    setIsPlaying(true);
  }, [clearHoverTimeout, onPlay]);

  const pause = useCallback(() => {
    clearHoverTimeout();
    manuallyPausedRef.current = true;
    startedByHoverRef.current = false;
    setIsPlaying(false);
  }, [clearHoverTimeout]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  const onMouseEnter = useCallback(() => {
    if (isPlaying || manuallyPausedRef.current) {
      return;
    }

    clearHoverTimeout();
    hoverTimeoutRef.current = window.setTimeout(() => {
      hoverTimeoutRef.current = null;
      startedByHoverRef.current = true;
      onPlay?.();
      setIsPlaying(true);
    }, hoverPlayDelayMs);
  }, [clearHoverTimeout, isPlaying, onPlay]);

  const onMouseLeave = useCallback(() => {
    clearHoverTimeout();
    manuallyPausedRef.current = false;

    if (startedByHoverRef.current) {
      startedByHoverRef.current = false;
      setIsPlaying(false);
    }
  }, [clearHoverTimeout]);

  return {
    isPlaying,
    setIsPlaying,
    play,
    pause,
    togglePlay,
    hoverProps: {
      onMouseEnter,
      onMouseLeave,
    },
  };
};

const openingMessageCount = 1;

const IncomingConversation = () => {
  const [messages, setMessages] = useState(() =>
    incomingMessages.slice(0, openingMessageCount),
  );
  const { isPlaying, togglePlay, hoverProps } = useAutoPlayDemo();

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const addNextMessage = () => {
      setMessages((current) => {
        const next = incomingMessages[current.length];

        if (!next) {
          return incomingMessages.slice(0, openingMessageCount);
        }

        return [...current, next];
      });
    };

    addNextMessage();

    const id = window.setInterval(addNextMessage, 2200);

    return () => window.clearInterval(id);
  }, [isPlaying]);

  return (
    <Stack space="large">
      <Box display="flex" alignItems="center" gap="small">
        <Box style={{ width: 100 }}>
          <Button
            size="small"
            variant="ghost"
            icon={isPlaying ? <PauseIcon /> : <PlayIcon />}
            onClick={togglePlay}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
        </Box>
        <Text tone="secondary" size="small">
          (Adds a message every two seconds, then starts again)
        </Text>
      </Box>
      <Box style={{ height: 280 }} {...hoverProps}>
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
      'before they apply. ',
      'Highlight concrete examples of recent launches ',
      'and the kinds of problems the team is tackling next, ',
      'so experienced designers can picture the scope of the role ',
      'and where they will have autonomy to make an impact.',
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
      'so you can do your best work. ',
      'As a senior designer on the team, you will help shape product direction, ',
      'mentor peers across the design chapter, ',
      'and partner closely with stakeholders to raise the bar ',
      'for quality and accessibility across every touchpoint.',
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

  const handleBeforePlay = useCallback(() => {
    if (isFinished) {
      setStep(0);
      setRunKey((current) => current + 1);
    }
  }, [isFinished]);

  const { isPlaying, setIsPlaying, play, togglePlay, hoverProps } =
    useAutoPlayDemo(handleBeforePlay);

  useEffect(() => {
    if (isFinished && isPlaying) {
      setIsPlaying(false);
    }
  }, [isFinished, isPlaying, setIsPlaying]);

  useEffect(() => {
    if (!isPlaying || isFinished) {
      return;
    }

    const advanceStep = () => {
      setStep((current) => Math.min(current + 1, lastStep));
    };

    advanceStep();

    const id = window.setInterval(advanceStep, 350);

    return () => window.clearInterval(id);
  }, [isPlaying, isFinished, lastStep, runKey]);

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
    <Stack space="large">
      <Box display="flex" alignItems="center" gap="small">
        <Box style={{ width: 100 }}>
          {isFinished ? (
            <Button
              size="small"
              variant="ghost"
              icon={<IconRefresh />}
              onClick={() => {
                setStep(0);
                setRunKey((current) => current + 1);
                play();
              }}
            >
              Restart
            </Button>
          ) : (
            <Button
              size="small"
              variant="ghost"
              icon={isPlaying ? <PauseIcon /> : <PlayIcon />}
              onClick={togglePlay}
            >
              {isPlaying ? 'Pause' : 'Play'}
            </Button>
          )}
        </Box>
        <Text tone="secondary" size="small">
          (Streams a three-turn direct conversation)
        </Text>
      </Box>
      <Box style={{ height: 280 }} {...hoverProps}>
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
  subComponents: ['ChatMessageList', 'ChatMessage', 'ChatStreamReveal'],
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
        The visible sent time is hidden from assistive technology, and the exact
        date and time is read at the end of the turn instead. Sent times are not
        tab stops, so relative times are not announced each time they change.
      </Text>
      <Text>
        Copy and feedback are buttons on an assistant turn, after its content.
        The chosen feedback response uses pressed state.
      </Text>
    </Stack>
  ),
  alternatives: [],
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
                  &ldquo;direct&rdquo;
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
                  &ldquo;group&rdquo;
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
        label: 'Message formatting',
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
            <Text>
              Within the last 24 hours the time is relative, such as
              &ldquo;now&rdquo;, &ldquo;2m ago&rdquo; or &ldquo;3h ago&rdquo;,
              and stays up to date while the conversation is open. After that,
              it is shown on a 12-hour clock. Hover the time to see the exact
              date and time in a tooltip.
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
        label: 'Avatars',
        description: (
          <Stack space="large">
            <Text>
              Set <Strong>showAvatars</Strong> on{' '}
              <Strong>ChatMessageList</Strong> to show an{' '}
              <TextLink href="/components/Avatar">Avatar</TextLink> beside each{' '}
              <Strong>participant</Strong> and <Strong>assistant</Strong> turn.
            </Text>
            <Text>
              By default, renders an{' '}
              <TextLink href="/components/Avatar">Avatar</TextLink> using the{' '}
              <Strong>name</Strong> from the <Strong>ChatMessage</Strong>.
            </Text>
            <Text>
              To customise further, provide the <Strong>avatar</Strong> prop.
              For example, to show an image, pass an{' '}
              <TextLink href="/components/Avatar">Avatar</TextLink> with an{' '}
              <Strong>imageUrl</Strong>. The <Strong>name</Strong> is inherited
              from the <Strong>ChatMessage</Strong> unless overridden on the{' '}
              <Strong>Avatar</Strong>. You can also pass a custom element, which
              should be no larger than {chatAvatarSizePx} by {chatAvatarSizePx}.
            </Text>
          </Stack>
        ),
        Example: () =>
          source(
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
                  avatar={
                    <Avatar imageUrl="https://images.unsplash.com/photo-1786908432787-3d7747c0707d" />
                  }
                >
                  <Text>
                    Composes a Braid{' '}
                    <TextLink href="/components/Avatar">Avatar</TextLink> with
                    an image.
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
          ),
      },
      {
        label: 'Embedding content',
        description: (
          <Text>
            Set <Strong>variant</Strong> to <Strong>embed</Strong> on a{' '}
            <Strong>ChatMessage</Strong> for content with no bubble, such as a
            card, a list of suggested replies, or an attachment. It joins the
            turn around it, in the same column. The sent time and actions follow
            the turn.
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
                  variant="embed"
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
    ],
    layout: [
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
              <Strong>name</Strong> changes, or when more than five minutes
              separate messages that include a <Strong>sentDate</Strong>.
              Messages without a <Strong>sentDate</Strong> stay in the current
              turn. The turn uses the first <Strong>name</Strong>, and the last{' '}
              <Strong>avatar</Strong>, <Strong>sentDate</Strong>,{' '}
              <Strong>onCopy</Strong> and <Strong>onFeedback</Strong>.
            </Text>
            <Code>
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
                  &ldquo;group&rdquo;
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
        label: 'Scrolling',
        code: false,
        description: (
          <>
            <Text>
              <Strong>Chat</Strong> fills the height of its parent, and holds
              the <Strong>ChatMessageList</Strong>. Give the parent a height, or
              place the scroller in a column so it fills the space. Scrolling up
              presents a jump to latest button to return the user to the end.
            </Text>

            <Text>
              By default, new messages are pinned to the bottom of the list, and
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
        code: false,
        description: (
          <Stack space="large">
            <Text>
              Set <Strong>streaming</Strong> on an <Strong>assistant</Strong>{' '}
              <Strong>ChatMessage</Strong> while a reply is being generated.
              Words fade in as they arrive, copy and feedback actions wait until
              it finishes, and the log is marked <Strong>aria-busy</Strong> for
              assistive technology. Clear <Strong>streaming</Strong> once the
              reply completes.
            </Text>
            <Text>
              Pair with <Strong>userMessageAnchor=&ldquo;top&rdquo;</Strong> on{' '}
              <Strong>Chat</Strong> to align each new user message to the top of
              the scroll container so the reply can grow below without shifting
              the prompt out of view.
            </Text>
            <Notice>
              <Text>
                The streaming effect is recursively applied to React children of
                a message. For custom components that take props other than{' '}
                <Strong>children</Strong> (such as a Markdown renderer) or{' '}
                <Strong>embed</Strong> variant messages, wrap the rendered text
                in <Strong>ChatStreamReveal</Strong>.
              </Text>
            </Notice>
          </Stack>
        ),
        Example: () => source(<StreamingConversation />),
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
            <Text>
              By default, the day stamp, exact time and 12-hour clock use the
              reader&rsquo;s locale. Relative times, such as &ldquo;2m
              ago&rdquo;, are always in English. Pass{' '}
              <Strong>formatDayStamp</Strong>, <Strong>formatTimeStamp</Strong>,
              and <Strong>formatExactTime</Strong> to{' '}
              <Strong>ChatMessageList</Strong> to match a format your app
              already uses.
            </Text>
            <Text>
              <Strong>formatTimeStamp</Strong> replaces both the relative time
              and the 12-hour clock. It is called again as time passes, so it
              can return a localised relative time.
            </Text>
            <Text tone="promote" id="translations">
              <IconLanguage title="Translation hint" titleId="translations" />{' '}
              To localise or customise the button and feedback labels, provide
              the <Strong>translations</Strong> prop to <Strong>Chat</Strong>.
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
                formatTimeStamp={(date) =>
                  new Intl.DateTimeFormat('es', {
                    hour: 'numeric',
                    minute: '2-digit',
                  }).format(date)
                }
                formatExactTime={(date) =>
                  new Intl.DateTimeFormat('es', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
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
                  for standalone content that is not part of a back-and-forth
                  conversation (use{' '}
                  <TextLink href="/components/Card">Card</TextLink> instead)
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
