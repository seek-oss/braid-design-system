import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderToString } from 'react-dom/server';

import {
  Box,
  Chat,
  ChatMessage,
  ChatMessageList,
  ChatStreamReveal,
  ContentBlock,
} from '..';
import { BraidTestProvider } from '../../../test';
import { atoms } from '../../css/atoms/atoms';
import { Avatar } from '../Avatar/Avatar';
import { Badge } from '../Badge/Badge';
import { BraidTestProviderContext } from '../BraidTestProvider/BraidTestProviderContext';
import { Text } from '../Text/Text';
import { containerPrefix } from '../private/Announcement/Announcement';

import { formatExactSentTime, getDayKey } from './chatMessageDay';

import { textSizeTrimmed, tone } from '../../css/typography.css';
import { size as avatarSizes } from '../Avatar/Avatar.css';
import { root as hiddenVisually } from '../HiddenVisually/HiddenVisually.css';
import { direction as scrollDirection } from '../ScrollContainer/ScrollContainer.css';
import {
  jumpToLatest,
  jumpToLatestArrow,
  jumpToLatestHidden,
  jumpToLatestLoader,
  jumpToLatestStreaming,
} from './Chat.css';
import * as styles from './ChatMessage.css';
import { messages, messagesWithFooter } from './ChatMessageList.css';
import {
  action,
  avatarGrid,
  avatarGridRowGap,
  avatarSlot,
  avatarSlotWithName,
  chatMessageCount,
  sentRow,
  tight,
} from './ChatMessageTurn.css';
import { streamingWord } from './ChatStreamReveal.css';

const sentAt = new Date('2026-10-23T09:41:00');

// The message count the turn sets on its avatar grid, for example "2".
const chatMessageCountOf = (grid: Element | null) => {
  const [, name] = /^var\((--[^,)]+)/.exec(chatMessageCount) ?? [];

  return (grid as HTMLElement).style.getPropertyValue(name);
};

const classSelector = (classNames: string) =>
  classNames
    .split(' ')
    .filter(Boolean)
    .map((name) => `.${CSS.escape(name)}`)
    .join('');

const classNamesFor = (value: Parameters<typeof atoms>[0]) =>
  atoms(value).split(' ').filter(Boolean);

const scrollerFor = (log: HTMLElement) =>
  log.closest<HTMLElement>(`.${scrollDirection.vertical}`);

const bubbleFor = (text: string) => {
  const message = screen.getByText(text);
  const bubble = message.parentElement;

  if (!bubble) {
    throw new Error(`No bubble found for "${text}"`);
  }

  return bubble;
};

describe('ChatMessageList', () => {
  it('renders a named log around an ordered list of turns', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="participant" name="Alex Nguyen">
              Hello
            </ChatMessage>
            <ChatMessage sender="user" name="You">
              Hi
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const log = screen.getByRole('log', { name: 'Conversation' });
    const list = within(log).getByRole('list');

    expect(list.tagName).toBe('OL');
    expect(log).toHaveClass(...classNamesFor({ outline: 'focus' }));
    expect(log).toHaveAttribute('tabindex', '0');
    expect(list).toHaveClass(
      ...classNamesFor({
        gap: 'xlarge',
      }),
      messages,
    );
    expect(within(list).getAllByRole('listitem')).toHaveLength(2);
    expect(scrollerFor(log)).toHaveClass(
      ...classNamesFor({ height: 'full' }),
      scrollDirection.vertical,
    );
  });

  it('puts data attributes on the log', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList
            label="Conversation"
            type="group"
            data={{ testid: 'conversation' }}
          >
            <ChatMessage sender="user" name="You">
              Hello
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getByRole('log')).toHaveAttribute(
      'data-testid',
      'conversation',
    );
  });

  it('opens on the latest message and follows growth only from the end', () => {
    const conversation = (count: number) => (
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            {Array.from({ length: count }, (_, index) => (
              <ChatMessage
                key={index}
                sender={index % 2 === 0 ? 'participant' : 'user'}
                name={index % 2 === 0 ? 'Alex Nguyen' : 'You'}
              >
                Message {index}
              </ChatMessage>
            ))}
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation(1));
    const scroller = scrollerFor(
      screen.getByRole('log', {
        name: 'Conversation',
      }),
    );

    if (!scroller) {
      throw new Error('ChatMessageList log has no scroll container');
    }

    let height = 0;
    let top = 0;

    Object.defineProperty(scroller, 'scrollHeight', {
      configurable: true,
      get: () => height,
    });
    Object.defineProperty(scroller, 'scrollWidth', {
      configurable: true,
      get: () => 0,
    });
    Object.defineProperty(scroller, 'scrollTop', {
      configurable: true,
      get: () => top,
      set: (value: number) => {
        top = value;
      },
    });

    height = 200;
    rerender(conversation(2));

    expect(top).toBe(200);

    top = 40;
    rerender(conversation(2));

    expect(top).toBe(40);

    height = 360;
    rerender(conversation(3));

    expect(top).toBe(40);

    top = 360;
    height = 480;
    rerender(conversation(4));

    expect(top).toBe(480);
  });

  it('opens a different conversation on its latest message', () => {
    const conversation = (id: string) => (
      <BraidTestProvider>
        <Chat>
          <ChatMessageList key={id} label={id} type="direct">
            <ChatMessage sender="user" name="You">
              <Text>Hello</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );
    const { rerender } = render(conversation('First'));
    const scroller = scrollerFor(screen.getByRole('log'))!;
    let scrollHeight = 1000;

    Object.defineProperty(scroller, 'clientHeight', { value: 200 });
    Object.defineProperty(scroller, 'scrollHeight', {
      get: () => scrollHeight,
    });

    // The reader scrolls up, then opens a shorter conversation.
    scroller.scrollTop = 100;
    fireEvent.scroll(scroller);
    scrollHeight = 600;
    rerender(conversation('Second'));

    expect(scroller.scrollTop).toBe(400);
  });

  it('opens a message taller than the list at its top', () => {
    const conversation = (text: string) => (
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="participant" name="Alex Nguyen">
              Hello
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant">
              {text}
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation('Short'));
    const log = screen.getByRole('log', { name: 'Conversation' });
    const scroller = scrollerFor(log);
    const latest = log.querySelectorAll(`.${styles.root}`).item(1);

    if (!scroller || !(latest instanceof HTMLElement)) {
      throw new Error('ChatMessageList log has no scroll container');
    }

    let height = 800;
    const client = 280;
    let top = 0;
    const messageTop = 120;
    let messageHeight = 500;

    scroller.style.scrollPaddingTop = '40px';
    Object.defineProperty(scroller, 'scrollHeight', {
      configurable: true,
      get: () => height,
    });
    Object.defineProperty(scroller, 'clientHeight', {
      configurable: true,
      get: () => client,
    });
    Object.defineProperty(scroller, 'scrollTop', {
      configurable: true,
      get: () => top,
      set: (value: number) => {
        top = value;
      },
    });
    Object.defineProperty(latest, 'offsetTop', {
      configurable: true,
      get: () => messageTop,
    });
    Object.defineProperty(latest, 'offsetHeight', {
      configurable: true,
      get: () => messageHeight,
    });
    Object.defineProperty(latest, 'offsetParent', {
      configurable: true,
      get: () => scroller,
    });

    rerender(conversation('A message taller than the list'));

    expect(top).toBe(80);

    messageHeight = 700;
    height = 1000;
    rerender(conversation('A message taller than the list, still growing'));

    expect(top).toBe(80);

    top = height - client;
    fireEvent.scroll(scroller);
    messageHeight = 860;
    height = 1160;
    rerender(
      conversation('A message taller than the list, followed to the end'),
    );

    expect(top).toBe(1160 - 280);
  });

  it('leaves a reader at the top of a tall message when a later one arrives', () => {
    const conversation = (followUp?: string) => (
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="assistant" name="Assistant">
              A long answer
            </ChatMessage>
            {followUp ? (
              <ChatMessage sender="user" name="You">
                {followUp}
              </ChatMessage>
            ) : null}
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation());
    const log = screen.getByRole('log', { name: 'Conversation' });
    const scroller = scrollerFor(log);
    const latest = log.querySelector(`.${styles.root}`);

    if (!scroller || !(latest instanceof HTMLElement)) {
      throw new Error('ChatMessageList log has no scroll container');
    }

    let height = 800;
    let top = 0;

    Object.defineProperty(scroller, 'scrollHeight', {
      configurable: true,
      get: () => height,
    });
    Object.defineProperty(scroller, 'clientHeight', {
      configurable: true,
      get: () => 280,
    });
    Object.defineProperty(scroller, 'scrollTop', {
      configurable: true,
      get: () => top,
      set: (value: number) => {
        top = value;
      },
    });
    scroller.style.scrollPaddingTop = '40px';
    Object.defineProperty(latest, 'offsetTop', {
      configurable: true,
      get: () => 80,
    });
    Object.defineProperty(latest, 'offsetHeight', {
      configurable: true,
      get: () => 500,
    });
    Object.defineProperty(latest, 'offsetParent', {
      configurable: true,
      get: () => scroller,
    });

    rerender(conversation());
    expect(top).toBe(40);

    height = 900;
    rerender(conversation('Thanks'));

    expect(top).toBe(40);
  });

  it('shows a jump to latest button while the reader is away from the end', () => {
    const conversation = (count: number) => (
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            {Array.from({ length: count }, (_, index) => (
              <ChatMessage
                key={index}
                sender={index % 2 === 0 ? 'participant' : 'user'}
                name={index % 2 === 0 ? 'Alex Nguyen' : 'You'}
              >
                Message {index}
              </ChatMessage>
            ))}
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation(2));
    const scroller = scrollerFor(
      screen.getByRole('log', {
        name: 'Conversation',
      }),
    );

    if (!scroller) {
      throw new Error('ChatMessageList log has no scroll container');
    }

    let height = 800;
    const client = 280;
    let top = 0;

    Object.defineProperty(scroller, 'scrollHeight', {
      configurable: true,
      get: () => height,
    });
    Object.defineProperty(scroller, 'clientHeight', {
      configurable: true,
      get: () => client,
    });
    Object.defineProperty(scroller, 'scrollTop', {
      configurable: true,
      get: () => top,
      set: (value: number) => {
        top = value;
      },
    });

    const jump = () => {
      const button = document.querySelector(
        'button[aria-label="Jump to latest"]',
      );

      if (!(button instanceof HTMLButtonElement)) {
        throw new Error('Jump to latest button is missing');
      }

      return button;
    };

    rerender(conversation(2));

    expect(top).toBe(height - client);
    expect(jump().parentElement).toHaveAttribute('inert');
    expect(jump().parentElement).toHaveClass(jumpToLatest, jumpToLatestHidden);

    top = 40;
    fireEvent.scroll(scroller);

    expect(jump().parentElement).not.toHaveAttribute('inert');
    expect(jump().parentElement).toHaveClass(jumpToLatest);
    expect(jump().parentElement).not.toHaveClass(jumpToLatestHidden);

    height = 960;
    rerender(conversation(3));

    expect(top).toBe(40);
    expect(jump().parentElement).not.toHaveAttribute('inert');
    expect(jump().parentElement).toHaveClass(jumpToLatest);
    expect(jump().parentElement).not.toHaveClass(jumpToLatestHidden);

    fireEvent.click(screen.getByRole('button', { name: 'Jump to latest' }));

    expect(top).toBe(height - client);
    expect(jump().parentElement).toHaveAttribute('inert');
    expect(jump().parentElement).toHaveClass(jumpToLatest, jumpToLatestHidden);
    expect(document.activeElement).toBe(
      within(screen.getByRole('log', { name: 'Conversation' })).getByRole(
        'list',
      ).lastElementChild,
    );

    height = 1120;
    rerender(conversation(4));

    expect(top).toBe(height - client);
  });

  it('marks the jump to latest button as streaming while a message is streaming', () => {
    const conversation = (streaming: boolean) => (
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You">
              Hello
            </ChatMessage>
            <ChatMessage
              sender="assistant"
              name="Seek AI"
              streaming={streaming}
            >
              Thinking…
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation(true));

    const button = document.querySelector(
      'button[aria-label="Jump to latest"]',
    );

    if (!(button instanceof HTMLButtonElement)) {
      throw new Error('Jump to latest button is missing');
    }

    expect(button.parentElement).toHaveClass(
      jumpToLatest,
      jumpToLatestStreaming,
    );
    expect(
      button.getElementsByClassName(jumpToLatestArrow)[0],
    ).toBeInTheDocument();
    expect(
      button.getElementsByClassName(jumpToLatestLoader)[0],
    ).toBeInTheDocument();

    rerender(conversation(false));

    expect(button.parentElement).not.toHaveClass(jumpToLatestStreaming);
  });

  it('rejects a child that is not a ChatMessage', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="group">
              <span>Nope</span>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/Only ChatMessage elements/);
  });

  it('rejects a missing label', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="" type="group">
              <ChatMessage sender="user" name="You">
                Hello
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/requires a label/);
  });

  it('rejects a missing type', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            {/* @ts-expect-error type is required */}
            <ChatMessageList label="Conversation">
              <ChatMessage sender="user" name="You">
                Hello
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/type of "undefined" is not valid/);
  });

  it('rejects a type that is not direct or group', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList
              label="Conversation"
              // @ts-expect-error not a valid type
              type="name"
            >
              <ChatMessage sender="user" name="You">
                Hello
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/must be "direct" or "group"/);
  });
});

describe('turns', () => {
  it('shows the name once and the time after the messages', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={sentAt}
            >
              <Text>First</Text>
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={sentAt}
            >
              <Text>Second</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getAllByText('Alex Nguyen')).toHaveLength(1);
    expect(screen.getByText('Alex Nguyen')).not.toHaveClass(hiddenVisually);
    const [dayStamp, sent] = Array.from(document.querySelectorAll('time'));

    expect(document.querySelectorAll('time')).toHaveLength(2);
    expect(dayStamp).toHaveAttribute('dateTime', '2026-10-23');
    expect(sent).toHaveAttribute('dateTime', sentAt.toISOString());
    const largeRadius = classNamesFor({ borderRadius: 'large' });

    expect(bubbleFor('First')).toHaveClass(...largeRadius);
    expect(bubbleFor('First')).not.toHaveClass(styles.radius.start);
    expect(bubbleFor('Second')).toHaveClass(
      ...largeRadius,
      styles.radius.start,
    );
  });

  it('keeps the user name for assistive technology only', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="user" name="You">
              Hello
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getByText('You')).toHaveClass(hiddenVisually);
  });

  it('squares only the bottom sender corner on the last message in each turn', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="participant" name="Alex Nguyen">
              <Text>Solo participant</Text>
            </ChatMessage>
            <ChatMessage sender="user" name="You">
              <Text>Solo user</Text>
            </ChatMessage>
            <ChatMessage sender="participant" name="Alex Nguyen">
              <Text>First</Text>
            </ChatMessage>
            <ChatMessage sender="participant" name="Alex Nguyen">
              <Text>Second</Text>
            </ChatMessage>
            <ChatMessage sender="user" name="You">
              <Text>Third</Text>
            </ChatMessage>
            <ChatMessage sender="user" name="You">
              <Text>Fourth</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const largeRadius = classNamesFor({ borderRadius: 'large' });

    expect(document.querySelector(`.${CSS.escape(tight)}`)).not.toBeNull();
    expect(bubbleFor('Solo user').parentElement).toHaveClass(
      ...classNamesFor({ justifyContent: 'flexEnd' }),
    );
    expect(bubbleFor('Third').parentElement).toHaveClass(
      ...classNamesFor({ justifyContent: 'flexEnd' }),
    );
    expect(bubbleFor('Fourth').parentElement).toHaveClass(
      ...classNamesFor({ justifyContent: 'flexEnd' }),
    );

    for (const text of ['Solo participant', 'Second']) {
      const style = getComputedStyle(bubbleFor(text));
      expect(bubbleFor(text)).toHaveClass(...largeRadius, styles.radius.start);
      expect(style.borderBottomLeftRadius).not.toBe(style.borderTopLeftRadius);
      expect(style.borderBottomRightRadius).toBe(style.borderTopLeftRadius);
    }

    for (const text of ['Solo user', 'Fourth']) {
      const style = getComputedStyle(bubbleFor(text));
      expect(bubbleFor(text)).toHaveClass(...largeRadius, styles.radius.user);
      expect(style.borderBottomRightRadius).not.toBe(
        style.borderTopRightRadius,
      );
      expect(style.borderBottomLeftRadius).toBe(style.borderTopRightRadius);
    }

    for (const text of ['First', 'Third']) {
      const style = getComputedStyle(bubbleFor(text));
      expect(bubbleFor(text)).toHaveClass(...largeRadius);
      expect(bubbleFor(text)).not.toHaveClass(
        styles.radius.start,
        styles.radius.user,
      );
      expect(style.borderBottomLeftRadius).toBe(style.borderTopLeftRadius);
      expect(style.borderBottomRightRadius).toBe(style.borderTopRightRadius);
    }
  });

  it('shows the avatar in its own column, beside the end of the bubbles', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct" showAvatars>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              avatar={<Avatar name="Alex Nguyen" />}
            >
              First
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={sentAt}
            >
              Second
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const slots = document.querySelectorAll(`.${CSS.escape(avatarSlot)}`);
    const sent = document.querySelector(
      `time[datetime="${sentAt.toISOString()}"]`,
    );
    const first = screen.getByText('First').closest(`.${styles.root}`);
    const second = screen.getByText('Second').closest(`.${styles.root}`);
    const grid = slots[0].parentElement;

    expect(slots).toHaveLength(1);
    expect(slots[0].firstElementChild).toHaveClass(avatarSizes.small);
    expect(grid).toHaveClass(
      avatarGrid,
      avatarGridRowGap.tight,
      ...classNamesFor({ alignItems: 'flexEnd' }),
    );
    // The grid holds the count, and the avatar slot spans that many rows.
    expect(chatMessageCountOf(grid)).toBe('2');
    expect(slots[0]).not.toHaveClass(avatarSlotWithName);
    expect(slots[0]).not.toHaveAttribute('style');
    expect(slots[0]).toHaveStyle({ gridColumn: '1' });
    expect(first).toHaveStyle({ gridColumn: '2' });
    expect(second).toHaveStyle({ gridColumn: '2' });
    expect(second).not.toContainElement(slots[0] as HTMLElement);
    // The time is the next row in the message column, so the avatar lines up
    // with the last message rather than the time.
    expect(sent?.parentElement).toHaveClass(sentRow);
    expect(sent?.parentElement).toHaveStyle({ gridColumn: '2' });
    expect(second).not.toContainElement(sent as HTMLElement);
    expect(grid).toContainElement(sent as HTMLElement);
    expect(screen.getByText('Alex Nguyen')).toHaveClass(hiddenVisually);
  });

  it('matches the assistant row gap in the avatar grid to the list size', () => {
    const { rerender } = render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct" showAvatars>
            <ChatMessage
              sender="assistant"
              name="Assistant"
              avatar={<Avatar name="Assistant" />}
            >
              First
            </ChatMessage>
            <ChatMessage
              sender="assistant"
              name="Assistant"
              onCopy={() => undefined}
              onFeedback={() => undefined}
            >
              Second
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const grid = document.querySelector(classSelector(avatarGrid));

    expect(grid).toHaveClass(avatarGridRowGap.openStandard);
    expect(grid).not.toHaveClass(avatarGridRowGap.tight);
    expect(
      screen.getByRole('button', { name: 'Copy' }).closest(`.${styles.root}`),
    ).toBeNull();
    expect(grid).toContainElement(screen.getByRole('button', { name: 'Copy' }));

    rerender(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList
            label="Conversation"
            type="direct"
            size="small"
            showAvatars
          >
            <ChatMessage
              sender="assistant"
              name="Assistant"
              avatar={<Avatar name="Assistant" />}
            >
              First
            </ChatMessage>
            <ChatMessage
              sender="assistant"
              name="Assistant"
              onCopy={() => undefined}
              onFeedback={() => undefined}
            >
              Second
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(document.querySelector(classSelector(avatarGrid))).toHaveClass(
      avatarGridRowGap.openSmall,
    );
  });

  it('renders a custom avatar unchanged', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct" showAvatars>
            <ChatMessage
              sender="assistant"
              name="Assistant"
              avatar={<span>Agent</span>}
            >
              Hello
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getByText('Agent').parentElement).toHaveClass(avatarSlot);
  });

  it('rejects a size on a Braid Avatar', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="direct" showAvatars>
              <ChatMessage
                sender="participant"
                name="Alex Nguyen"
                avatar={<Avatar name="Alex Nguyen" size="large" />}
              >
                Hello
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/size/);
  });

  it('reserves the avatar column and uses the name initial when a run has no avatar', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct" showAvatars>
            <ChatMessage sender="participant" name="Alex Nguyen">
              First
            </ChatMessage>
            <ChatMessage sender="participant" name="Alex Nguyen">
              Second
            </ChatMessage>
            <ChatMessage sender="user" name="You">
              Reply
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const slots = document.querySelectorAll(`.${CSS.escape(avatarSlot)}`);

    expect(slots).toHaveLength(1);
    expect(slots[0]).toContainElement(screen.getByText('A'));
    expect(screen.getByText('First').closest(`.${styles.root}`)).toHaveStyle({
      gridColumn: '2',
    });
    expect(screen.getByText('Second').closest(`.${styles.root}`)).toHaveStyle({
      gridColumn: '2',
    });
    expect(screen.getByText('Alex Nguyen')).toHaveClass(hiddenVisually);
    expect(
      screen.getByText('Reply').closest(`.${styles.root}`),
    ).not.toHaveStyle({ gridColumn: '2' });
  });

  it('rejects an avatar when the list does not show avatars', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage
                sender="participant"
                name="Alex Nguyen"
                avatar={<Avatar name="Alex Nguyen" />}
              >
                Hello
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/showAvatars/);
  });

  it('passes the message name to a Braid Avatar when Avatar has no name', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct" showAvatars>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              avatar={<Avatar />}
            >
              Hello
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const slot = document.querySelector(`.${CSS.escape(avatarSlot)}`);

    expect(slot).toContainElement(screen.getByText('A'));
    expect(slot?.firstElementChild).toHaveClass(avatarSizes.small);
  });

  it('keeps the name provided on a Braid Avatar instead of the message name', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct" showAvatars>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              avatar={<Avatar name="Sam Taylor" />}
            >
              Hello
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const slot = document.querySelector(`.${CSS.escape(avatarSlot)}`);

    expect(slot).toContainElement(screen.getByText('S'));
    expect(slot?.firstElementChild).toHaveClass(avatarSizes.small);
  });

  it('aligns the name with the message column when avatars are shown in a group', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group" showAvatars>
            <ChatMessage sender="participant" name="Alex Nguyen">
              Hello
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const slot = document.querySelector(`.${CSS.escape(avatarSlot)}`);
    const grid = slot?.parentElement;
    const name = screen.getByText('Alex Nguyen');

    expect(
      document.querySelectorAll(`.${CSS.escape(avatarSlot)}`),
    ).toHaveLength(1);
    expect(slot).toHaveClass(avatarSlotWithName);
    expect(name).not.toHaveClass(hiddenVisually);
    expect(grid).toContainElement(name);
    expect(name.parentElement).toHaveStyle({ gridColumn: '2' });
  });

  it('keeps a participant name for assistive technology only in a direct list', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="participant" name="Alex Nguyen">
              Hello
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant">
              Hi
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getByText('Alex Nguyen')).toHaveClass(hiddenVisually);
    expect(screen.getByText('Assistant')).toHaveClass(hiddenVisually);
    expect(document.querySelector(`.${CSS.escape(avatarSlot)}`)).toBeNull();
  });

  it('renders a system message as centered secondary text', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct" showAvatars>
            <ChatMessage
              sender="system"
              sentDate={sentAt}
              onCopy={() => undefined}
              onFeedback={() => undefined}
            >
              <Text>Alex Nguyen joined the conversation.</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const message = screen.getByText('Alex Nguyen joined the conversation.');

    expect(message).toHaveClass(tone.secondary, textSizeTrimmed.small);
    expect(message.parentElement).toHaveClass(
      ...classNamesFor({ textAlign: 'center' }),
    );
    expect(message.parentElement).not.toHaveClass(styles.maxWidth);
    expect(document.querySelector(`.${CSS.escape(avatarSlot)}`)).toBeNull();
    expect(
      screen.getByRole('listitem').querySelector(`.${hiddenVisually}`),
    ).toBeNull();
    expect(
      within(screen.getByRole('log')).queryByRole('button'),
    ).not.toBeInTheDocument();
    // Only the day stamp is a time. System messages show no sent time.
    expect(document.querySelectorAll('time')).toHaveLength(1);
    expect(document.querySelector('li > time')).toHaveAttribute(
      'dateTime',
      '2026-10-23',
    );
  });

  it('keeps the name, sent time and system text at small in the default size', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date('2026-10-23T09:42:00')}
            >
              <Text>Can you summarise this role?</Text>
            </ChatMessage>
            <ChatMessage sender="system">
              <Text>Alex Nguyen joined the conversation.</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getByText('Alex Nguyen')).toHaveClass(textSizeTrimmed.small);
    expect(
      document.querySelector(
        `.${CSS.escape(sentRow)} time [aria-hidden="true"]`,
      )?.firstElementChild,
    ).toHaveClass(textSizeTrimmed.small);
    expect(
      screen.getByText('Alex Nguyen joined the conversation.'),
    ).toHaveClass(textSizeTrimmed.small);
  });

  it('scales the name, sent time and system text down to xsmall in the small size', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group" size="small">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date('2026-10-23T09:42:00')}
            >
              <Text>Can you summarise this role?</Text>
            </ChatMessage>
            <ChatMessage sender="system">
              <Text>Alex Nguyen joined the conversation.</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getByText('Alex Nguyen')).toHaveClass(textSizeTrimmed.xsmall);
    expect(
      document.querySelector(
        `.${CSS.escape(sentRow)} time [aria-hidden="true"]`,
      )?.firstElementChild,
    ).toHaveClass(textSizeTrimmed.xsmall);
    expect(
      screen.getByText('Alex Nguyen joined the conversation.'),
    ).toHaveClass(textSizeTrimmed.xsmall);
  });

  it('does not require a name on a system message', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage sender="system">
                Alex Nguyen joined the conversation.
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).not.toThrow();
  });

  it('requires a name on a participant message', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage sender="participant">Hello</ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/name/);
  });

  it('rejects an avatar on a system message', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="direct" showAvatars>
              <ChatMessage sender="system" avatar={<Avatar name="System" />}>
                Alex Nguyen joined the conversation.
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/centered text/);
  });

  it('rejects an avatar on a user message', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="direct" showAvatars>
              <ChatMessage
                sender="user"
                name="You"
                avatar={<Avatar name="You" />}
              >
                Hello
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/end-aligned/);
  });

  it('shows the sent time and actions after other content in the turn', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct" showAvatars>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={sentAt}
            >
              Hello
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              variant="embed"
            >
              <span>Card</span>
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant">
              Reply
            </ChatMessage>
            <ChatMessage
              sender="assistant"
              name="Assistant"
              variant="embed"
              onCopy={() => undefined}
              onFeedback={() => undefined}
            >
              <span>Sources</span>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const sent = document.querySelector(
      `time[datetime="${sentAt.toISOString()}"]`,
    );
    const copy = screen.getByRole('button', { name: 'Copy' });
    const card = screen.getByText('Card');
    const sources = screen.getByText('Sources');
    const participantGrid = card.closest(classSelector(avatarGrid));

    expect(
      card.compareDocumentPosition(sent as Node) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      sources.compareDocumentPosition(copy) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    // The avatar spans the message and the custom content, not the time or actions.
    expect(chatMessageCountOf(participantGrid)).toBe('2');
    // Custom content has no bubble, but it still sits in the message column.
    expect(card.closest(`.${styles.root}`)).toHaveStyle({ gridColumn: '2' });
    expect(sources.closest(`.${styles.root}`)).toHaveStyle({
      gridColumn: '2',
    });
    expect(sent?.parentElement).toHaveClass(sentRow);
    expect(sent?.parentElement).toHaveStyle({ gridColumn: '2' });
    expect(copy.closest(`.${styles.root}`)).toBeNull();
  });

  it('rejects a sentDate that is not a valid date', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage sender="user" name="You" sentDate="nope">
                Hello
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/not a valid date/);
  });

  it('rejects a message outside a list', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <ChatMessage sender="user" name="You">
            Hello
          </ChatMessage>
        </BraidTestProvider>,
      ),
    ).toThrow(/inside a ChatMessageList/);
  });
});

describe('grouping', () => {
  const turnSizes = () =>
    within(screen.getByRole('log'))
      .getAllByRole('listitem')
      .map((item) => item.querySelectorAll(`.${styles.root}`).length);

  it('joins a run of the same sender into one turn, and starts a new turn when the sender changes', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="participant" name="Alex Nguyen">
              1
            </ChatMessage>
            <ChatMessage sender="participant" name="Alex Nguyen">
              2
            </ChatMessage>
            <ChatMessage sender="user" name="You">
              3
            </ChatMessage>
            <ChatMessage sender="user" name="You">
              4
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant">
              5
            </ChatMessage>
            <ChatMessage sender="participant" name="Alex Nguyen">
              6
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(turnSizes()).toEqual([2, 2, 1, 1]);
  });

  it('starts a new turn when the name changes, even for the same sender', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="participant" name="Alex Nguyen">
              Hello
            </ChatMessage>
            <ChatMessage sender="participant" name="Sam Taylor">
              Hi
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(turnSizes()).toEqual([1, 1]);
    expect(screen.getByText('Alex Nguyen')).toBeVisible();
    expect(screen.getByText('Sam Taylor')).toBeVisible();
  });

  it('starts a new turn when more than five minutes separate messages', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 9, 0, 0)}
            >
              First
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 9, 5, 1)}
            >
              Later
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(turnSizes()).toEqual([1, 1]);
  });

  it('keeps a turn together when consecutive messages are within five minutes', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 9, 0)}
            >
              First
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 9, 5)}
            >
              Five minutes later
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 9, 10)}
            >
              Another five minutes later
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(turnSizes()).toEqual([3]);
  });

  it('keeps a turn together across local midnight when messages are within five minutes', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 23, 58)}
            >
              Before midnight
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 24, 0, 2)}
            >
              After midnight
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(turnSizes()).toEqual([2]);
  });

  it('starts a new turn across local midnight when more than five minutes separate messages', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 23, 50)}
            >
              Before midnight
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 24, 0, 10)}
            >
              After midnight
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(turnSizes()).toEqual([1, 1]);
    expect(document.querySelectorAll('li > time')).toHaveLength(2);
  });

  it('starts a new turn when the day returns to an earlier day, without reordering', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 9, 0)}
            >
              One
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 24, 9, 0)}
            >
              Two
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 9, 0)}
            >
              Three
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(turnSizes()).toEqual([1, 1, 1]);
    expect(
      Array.from(document.querySelectorAll('li > time')).map((time) =>
        time.getAttribute('dateTime'),
      ),
    ).toEqual(['2026-10-23', '2026-10-24', '2026-10-23']);
  });

  it('lets a message with no sentDate join the current turn', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 9, 0)}
            >
              One
            </ChatMessage>
            <ChatMessage sender="participant" name="Alex Nguyen">
              Two
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 9, 5)}
            >
              Three
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(turnSizes()).toEqual([3]);
  });

  it('takes the avatar from the last message that has one', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct" showAvatars>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              avatar={<Avatar imageUrl="first.png" />}
            >
              One
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              avatar={<Avatar imageUrl="second.png" />}
            >
              Two
            </ChatMessage>
            <ChatMessage sender="participant" name="Alex Nguyen">
              Three
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const slot = document.querySelector(`.${CSS.escape(avatarSlot)}`);

    expect(turnSizes()).toEqual([3]);
    expect(slot?.querySelector('img')).toHaveAttribute('src', 'second.png');
  });

  it('shows the sent time of the last dated message in a turn', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 9, 0)}
            >
              <Text>One</Text>
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={new Date(2026, 9, 23, 9, 5)}
            >
              <Text>Two</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const times = document.querySelectorAll('time');

    expect(times).toHaveLength(2);
    expect(times[1]).toHaveAttribute(
      'dateTime',
      new Date(2026, 9, 23, 9, 5).toISOString(),
    );
  });

  it('allows system messages without a name to share a turn', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="system">Alex joined</ChatMessage>
            <ChatMessage sender="system">Sam joined</ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(turnSizes()).toEqual([2]);
  });

  it('rejects a message without a valid sender', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage
                // @ts-expect-error not a valid sender
                sender="bot"
                name="Bot"
              >
                Hello
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/sender/);
  });

  it('rejects a variant that is not text or embed', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage
                sender="assistant"
                name="Assistant"
                // @ts-expect-error not a valid variant
                variant="card"
              >
                Hello
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/variant of "card"/);
  });
});

describe('ChatMessage', () => {
  it('shows copy and feedback after an assistant turn', () => {
    const onFeedback = vi.fn();

    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="assistant" name="Assistant" sentDate={sentAt}>
              First
            </ChatMessage>
            <ChatMessage
              sender="assistant"
              name="Assistant"
              onCopy={() => undefined}
              onFeedback={onFeedback}
            >
              Second
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getAllByRole('button', { name: 'Copy' })).toHaveLength(1);
    // Only the day stamp is a time here. Assistant messages show no sent time.
    expect(document.querySelectorAll('time')).toHaveLength(1);
    expect(document.querySelector('li > time')).toHaveAttribute(
      'dateTime',
      '2026-10-23',
    );

    const good = screen.getByRole('button', { name: 'Good response' });

    expect(good).toHaveAttribute('aria-pressed', 'false');

    fireEvent.click(good);

    expect(
      screen.getByRole('button', { name: 'Good response' }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('button', { name: 'Bad response' }),
    ).toHaveAttribute('aria-pressed', 'false');
    expect(onFeedback).toHaveBeenLastCalledWith('positive');

    fireEvent.click(screen.getByRole('button', { name: 'Good response' }));

    expect(
      screen.getByRole('button', { name: 'Good response' }),
    ).toHaveAttribute('aria-pressed', 'false');
    expect(onFeedback).toHaveBeenLastCalledWith(undefined);
  });

  it('clears the feedback response when a later message takes over the turn', () => {
    const conversation = (hasFollowUp: boolean) => (
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage
              key="first"
              sender="assistant"
              name="Assistant"
              onFeedback={() => undefined}
            >
              <Text>First</Text>
            </ChatMessage>
            {hasFollowUp ? (
              <ChatMessage
                key="second"
                sender="assistant"
                name="Assistant"
                onFeedback={() => undefined}
              >
                <Text>Second</Text>
              </ChatMessage>
            ) : null}
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );
    const { rerender } = render(conversation(false));
    const positive = screen.getByRole('button', { name: 'Good response' });

    fireEvent.click(positive);
    rerender(conversation(false));
    expect(positive).toHaveAttribute('aria-pressed', 'true');

    rerender(conversation(true));
    expect(positive).toHaveAttribute('aria-pressed', 'false');
  });

  it('does not render text for the message', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="participant" name="Alex Nguyen">
              Plain
            </ChatMessage>
            <ChatMessage sender="participant" name="Alex Nguyen">
              <span>Custom</span>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    // Plain content is not wrapped in Text. It is the bubble's own text.
    expect(screen.getByText('Plain')).toHaveClass(styles.maxWidth);
    expect(screen.getByText('Custom').parentElement).toHaveClass(
      styles.maxWidth,
    );
    expect(
      document.querySelector(`.${CSS.escape(textSizeTrimmed.standard)}`),
    ).toBeNull();
  });

  it('sets the default text size for text in a message', () => {
    const { rerender } = render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="assistant" name="Assistant">
              <Text>Reply</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getByText('Reply')).toHaveClass(textSizeTrimmed.standard);

    rerender(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group" size="small">
            <ChatMessage sender="assistant" name="Assistant">
              <Text>Reply</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getByText('Reply')).toHaveClass(textSizeTrimmed.small);
  });

  it('squares only the last bubble after custom content within the same turn', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              variant="embed"
            >
              <span>Attachment</span>
            </ChatMessage>
            <ChatMessage sender="participant" name="Alex Nguyen">
              <Text>First</Text>
            </ChatMessage>
            <ChatMessage sender="participant" name="Alex Nguyen">
              <Text>Second</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const largeRadius = classNamesFor({ borderRadius: 'large' });

    expect(screen.getByText('Attachment')).toBeVisible();
    expect(screen.getByText('Attachment').parentElement).toHaveClass(
      styles.maxWidth,
    );
    expect(bubbleFor('First')).toHaveClass(...largeRadius);
    expect(bubbleFor('First')).not.toHaveClass(styles.radius.start);
    expect(bubbleFor('Second')).toHaveClass(
      ...largeRadius,
      styles.radius.start,
    );
  });

  it('aligns custom user content to the end with the message max width', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You" variant="embed">
              <span>Shared card</span>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const container = screen.getByText('Shared card').parentElement;

    expect(container).toHaveClass(
      styles.maxWidth,
      ...classNamesFor({ width: 'full' }),
    );
    expect(container).not.toHaveClass(styles.radius.user);
    expect(container?.parentElement).toHaveClass(
      ...classNamesFor({ justifyContent: 'flexEnd' }),
    );
  });

  describe('copy', () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });

    afterEach(() => {
      vi.useRealTimers();
    });

    // The polite region that Announcement portals to the body.
    const announcement = () =>
      document.querySelector(`[id^="${containerPrefix}"]`);

    const renderCopy = (props = {}) => {
      const onCopy = vi.fn();

      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage
                sender="assistant"
                name="Assistant"
                onCopy={onCopy}
                {...props}
              >
                <Text>Reply</Text>
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      );

      return onCopy;
    };

    it('shows a tick and the success label for 4 seconds after copying', () => {
      const onCopy = renderCopy();
      const copyIcon = screen
        .getByRole('button', { name: 'Copy' })
        .querySelector('svg')?.innerHTML;

      fireEvent.click(screen.getByRole('button', { name: 'Copy' }));

      const copied = screen.getByRole('button', { name: 'Copied' });

      expect(onCopy).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('button', { name: 'Copy' })).toBeNull();
      expect(copied.querySelector('svg')?.innerHTML).not.toBe(copyIcon);

      act(() => {
        vi.advanceTimersByTime(3999);
      });

      expect(screen.getByRole('button', { name: 'Copied' })).toBeVisible();

      act(() => {
        vi.advanceTimersByTime(1);
      });

      expect(screen.getByRole('button', { name: 'Copy' })).toBeVisible();
      expect(screen.queryByRole('button', { name: 'Copied' })).toBeNull();
    });

    it('waits for an async copy before showing the success state', async () => {
      let resolve: () => void = () => undefined;
      const onCopy = vi.fn(
        () =>
          new Promise<void>((res) => {
            resolve = res;
          }),
      );

      renderCopy({ onCopy });

      fireEvent.click(screen.getByRole('button', { name: 'Copy' }));

      // Pending: no success state, no timer, and further clicks are ignored.
      expect(screen.getByRole('button', { name: 'Copy' })).toBeVisible();
      expect(announcement()?.textContent).toBe('');
      fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
      expect(onCopy).toHaveBeenCalledTimes(1);

      await act(async () => {
        resolve();
      });

      expect(screen.getByRole('button', { name: 'Copied' })).toBeVisible();
      expect(announcement()?.textContent).toBe('Copied');

      act(() => {
        vi.advanceTimersByTime(4000);
      });

      expect(screen.getByRole('button', { name: 'Copy' })).toBeVisible();
    });

    it('stays as Copy when an async copy fails, and can be tried again', async () => {
      const onCopy = vi
        .fn<() => Promise<void>>()
        .mockRejectedValueOnce(new Error('denied'))
        .mockResolvedValueOnce(undefined);

      renderCopy({ onCopy });

      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
      });

      expect(screen.getByRole('button', { name: 'Copy' })).toBeVisible();
      expect(screen.queryByRole('button', { name: 'Copied' })).toBeNull();
      expect(announcement()?.textContent).toBe('');

      // No timer was started by the failure.
      act(() => {
        vi.advanceTimersByTime(4000);
      });

      expect(screen.getByRole('button', { name: 'Copy' })).toBeVisible();

      await act(async () => {
        fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
      });

      expect(screen.getByRole('button', { name: 'Copied' })).toBeVisible();
      expect(onCopy).toHaveBeenCalledTimes(2);
    });

    it('stays as Copy when onCopy throws', () => {
      const onCopy = vi.fn(() => {
        throw new Error('denied');
      });

      renderCopy({ onCopy });

      // The error is not swallowed. React rethrows it from the event handler.
      const errors: unknown[] = [];
      const onError = (event: ErrorEvent) => {
        event.preventDefault();
        errors.push(event.error);
      };

      window.addEventListener('error', onError);
      fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
      window.removeEventListener('error', onError);

      expect(errors).toHaveLength(1);
      expect(screen.getByRole('button', { name: 'Copy' })).toBeVisible();
      expect(announcement()?.textContent).toBe('');
    });

    it('announces the success label politely', () => {
      renderCopy();

      expect(announcement()?.getAttribute('aria-live')).toBe('polite');
      expect(announcement()?.textContent).toBe('');

      fireEvent.click(screen.getByRole('button', { name: 'Copy' }));

      expect(announcement()?.textContent).toBe('Copied');

      act(() => {
        vi.advanceTimersByTime(4000);
      });

      expect(announcement()?.textContent).toBe('');
    });

    it('renders no announcement when the turn cannot copy', () => {
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage sender="assistant" name="Assistant">
                <Text>Reply</Text>
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      );

      expect(announcement()).toBeNull();
    });

    it('ignores clicks until the success state ends', () => {
      const onCopy = renderCopy();

      fireEvent.click(screen.getByRole('button', { name: 'Copy' }));
      act(() => {
        vi.advanceTimersByTime(3000);
      });
      fireEvent.click(screen.getByRole('button', { name: 'Copied' }));

      expect(onCopy).toHaveBeenCalledTimes(1);

      // The ignored click does not restart the first copy's timer.
      act(() => {
        vi.advanceTimersByTime(1000);
      });

      expect(screen.getByRole('button', { name: 'Copy' })).toBeVisible();

      fireEvent.click(screen.getByRole('button', { name: 'Copy' }));

      expect(onCopy).toHaveBeenCalledTimes(2);
    });
  });

  it('uses translated button labels', () => {
    render(
      <BraidTestProvider>
        <Chat
          translations={{
            copy: 'Copiar',
            copySuccess: 'Copiado',
            feedbackPositive: 'Buena respuesta',
            feedbackNegative: 'Mala respuesta',
            jumpToLatest: 'Ir al último',
          }}
        >
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="assistant"
              name="Assistant"
              onCopy={() => undefined}
              onFeedback={() => undefined}
            >
              <Text>Reply</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(
      screen.getByRole('button', { name: 'Buena respuesta' }),
    ).toBeVisible();
    expect(
      screen.getByRole('button', { name: 'Mala respuesta' }),
    ).toBeVisible();

    fireEvent.click(screen.getByRole('button', { name: 'Copiar' }));

    expect(screen.getByRole('button', { name: 'Copiado' })).toBeVisible();
    expect(
      document.querySelector('button[aria-label="Ir al último"]'),
    ).not.toBeNull();
    expect(
      document.querySelector('button[aria-label="Jump to latest"]'),
    ).toBeNull();
  });

  it('merges partial translations with defaults', () => {
    render(
      <BraidTestProvider>
        <Chat
          translations={{
            jumpToLatest: 'Ir al último',
          }}
        >
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="assistant"
              name="Assistant"
              onCopy={() => undefined}
              onFeedback={() => undefined}
            >
              <Text>Reply</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(
      document.querySelector('button[aria-label="Ir al último"]'),
    ).not.toBeNull();
    expect(screen.getByRole('button', { name: 'Copy' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Good response' })).toBeVisible();
    expect(screen.getByRole('button', { name: 'Bad response' })).toBeVisible();
  });

  it('does not show copy or feedback on a user turn', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="user"
              name="You"
              onCopy={() => undefined}
              onFeedback={() => undefined}
            >
              Hello
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(
      within(screen.getByRole('log')).queryByRole('button'),
    ).not.toBeInTheDocument();
  });
});

describe('date stamps', () => {
  const monday = (hour: number, minute = 0) =>
    new Date(2020, 2, 9, hour, minute);
  const tuesday = (hour: number, minute = 0) =>
    new Date(2020, 2, 10, hour, minute);
  const longDate = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' });
  const relative = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' });

  it('shows one stamp on the first turn of each local day', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={monday(9)}
            >
              First
            </ChatMessage>
            <ChatMessage sender="user" name="You" sentDate={monday(9, 5)}>
              Second
            </ChatMessage>
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={tuesday(8)}
            >
              Third
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const items = within(screen.getByRole('log')).getAllByRole('listitem');
    const stamps = document.querySelectorAll('li > time');

    expect(stamps).toHaveLength(2);
    expect(items[0].firstElementChild).toBe(stamps[0]);
    expect(items[1].querySelector(':scope > time')).toBeNull();
    expect(items[2].firstElementChild).toBe(stamps[1]);
    expect(stamps[0]).toHaveAttribute('dateTime', '2020-03-09');
    expect(stamps[1]).toHaveAttribute('dateTime', '2020-03-10');
    expect(stamps[0]).toHaveTextContent(longDate.format(monday(9)));
    expect(stamps[1]).toHaveTextContent(longDate.format(tuesday(8)));
  });

  it('adds the message gap between the stamp and the turn on a dated item', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={monday(9)}
            >
              First
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const item = screen.getByRole('listitem');

    expect(item).toHaveClass(...classNamesFor({ gap: 'xlarge' }));
  });

  it('labels the current and previous local day as Today and Yesterday', () => {
    const now = new Date();
    const yesterday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - 1,
      12,
    );

    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="participant" name="Alex Nguyen" sentDate={now}>
              Now
            </ChatMessage>
            <ChatMessage sender="user" name="You" sentDate={yesterday}>
              Before
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const stamps = document.querySelectorAll('li > time');

    const titleCase = (text: string) =>
      text.charAt(0).toLocaleUpperCase() + text.slice(1);

    expect(stamps[0]).toHaveTextContent(titleCase(relative.format(0, 'day')));
    expect(stamps[1]).toHaveTextContent(titleCase(relative.format(-1, 'day')));
  });

  it('formats the sent time with formatTimeStamp instead of the default', () => {
    const formatTimeStamp = vi.fn(
      (date: Date) => `at ${date.getHours()}h${date.getMinutes()}`,
    );

    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList
            label="Conversation"
            type="group"
            formatTimeStamp={formatTimeStamp}
          >
            <ChatMessage sender="user" name="You" sentDate={sentAt}>
              <Text>Hello</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const sent = document.querySelector(
      `time[datetime="${sentAt.toISOString()}"]`,
    );

    expect(sent).toHaveTextContent('at 9h41');
    expect(formatTimeStamp).toHaveBeenCalledWith(sentAt);
    // The day stamp keeps its default.
    expect(document.querySelector('li > time')).not.toHaveTextContent('at ');
  });

  it('shows relative sent times within the last 24 hours after hydration', () => {
    vi.useFakeTimers();
    const now = new Date('2026-10-23T10:05:00');
    vi.setSystemTime(now);

    const justNow = new Date('2026-10-23T10:04:40');
    const twoMinutesAgo = new Date('2026-10-23T10:03:00');
    const threeHoursAgo = new Date('2026-10-23T07:05:00');
    const twentyFourHoursAgo = new Date('2026-10-22T10:05:00');

    try {
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage
                sender="user"
                name="You"
                sentDate={twentyFourHoursAgo}
              >
                <Text>Yesterday</Text>
              </ChatMessage>
              <ChatMessage
                sender="participant"
                name="Alex"
                sentDate={threeHoursAgo}
              >
                <Text>Earlier</Text>
              </ChatMessage>
              <ChatMessage
                sender="participant"
                name="Alex"
                sentDate={twoMinutesAgo}
              >
                <Text>Recent</Text>
              </ChatMessage>
              <ChatMessage sender="user" name="You" sentDate={justNow}>
                <Text>Latest</Text>
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      );

      const relativeFormat = new Intl.RelativeTimeFormat('en-US', {
        numeric: 'auto',
        style: 'narrow',
      });

      const justNowEl = document.querySelector(
        `time[datetime="${justNow.toISOString()}"]`,
      );
      const twoMinutesAgoEl = document.querySelector(
        `time[datetime="${twoMinutesAgo.toISOString()}"]`,
      );
      const threeHoursAgoEl = document.querySelector(
        `time[datetime="${threeHoursAgo.toISOString()}"]`,
      );
      const twentyFourHoursAgoEl = document.querySelector(
        `time[datetime="${twentyFourHoursAgo.toISOString()}"]`,
      );

      // The visible time is hidden from assistive technology and is not a tab
      // stop, so the exact time is read instead of a relative time that
      // changes while the conversation is open.
      expect(justNowEl).toHaveTextContent(relativeFormat.format(0, 'second'));
      expect(justNowEl).not.toHaveAttribute('tabindex');
      expect(justNowEl).not.toHaveAttribute('aria-describedby');
      expect(
        justNowEl?.querySelector('[aria-hidden="true"]'),
      ).toHaveTextContent(relativeFormat.format(0, 'second'));
      expect(justNowEl).toHaveTextContent(formatExactSentTime(justNow));
      expect(twoMinutesAgoEl).toHaveTextContent(
        relativeFormat.format(-2, 'minute'),
      );
      expect(twoMinutesAgoEl).not.toHaveAttribute('tabindex');
      expect(twoMinutesAgoEl).toHaveTextContent(
        formatExactSentTime(twoMinutesAgo),
      );
      expect(threeHoursAgoEl).toHaveTextContent(
        relativeFormat.format(-3, 'hour'),
      );
      expect(threeHoursAgoEl).not.toHaveAttribute('tabindex');
      expect(threeHoursAgoEl).toHaveTextContent(
        formatExactSentTime(threeHoursAgo),
      );
      expect(twentyFourHoursAgoEl).toHaveTextContent(
        /\d{1,2}:\d{2}\s?(AM|PM)/i,
      );
      expect(twentyFourHoursAgoEl).not.toHaveAttribute('tabindex');
      expect(twentyFourHoursAgoEl).toHaveTextContent(
        formatExactSentTime(twentyFourHoursAgo),
      );
    } finally {
      vi.useRealTimers();
    }
  });

  it('refreshes relative sent times when a new message arrives after mount', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-10-23T10:05:00'));

    const relativeFormat = new Intl.RelativeTimeFormat('en-US', {
      numeric: 'auto',
      style: 'narrow',
    });

    try {
      const { rerender } = render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="direct">
              {null}
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      );

      vi.advanceTimersByTime(10 * 1000);
      const sentAtNow = new Date();

      rerender(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="direct">
              <ChatMessage sender="user" name="You" sentDate={sentAtNow}>
                <Text>Hello!</Text>
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      );

      const sentEl = document.querySelector(
        `time[datetime="${sentAtNow.toISOString()}"]`,
      );

      expect(sentEl).toHaveTextContent(relativeFormat.format(0, 'second'));

      act(() => {
        vi.advanceTimersByTime(2 * 60 * 1000);
      });

      expect(sentEl).toHaveTextContent(relativeFormat.format(-2, 'minute'));
    } finally {
      vi.useRealTimers();
    }
  });

  it('treats a sent date slightly ahead of the clock as now, and keeps it current', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-10-23T10:05:00'));
    const slightlyAhead = new Date('2026-10-23T10:05:05');

    try {
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList label="Conversation" type="direct">
              <ChatMessage sender="user" name="You" sentDate={slightlyAhead}>
                <Text>Hello</Text>
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      );

      const sent = document.querySelector(
        `time[datetime="${slightlyAhead.toISOString()}"]`,
      );

      expect(sent).toHaveTextContent('now');
      // The visible time is hidden, so the log does not announce each change,
      // and it does not add a tab stop.
      expect(sent?.querySelector('[aria-hidden="true"]')).toHaveTextContent(
        'now',
      );
      expect(sent).not.toHaveAttribute('tabindex');

      act(() => {
        vi.advanceTimersByTime(3 * 60 * 1000);
      });

      expect(sent).toHaveTextContent('2m ago');
    } finally {
      vi.useRealTimers();
    }
  });

  it('refreshes a relative time from formatTimeStamp', () => {
    vi.useFakeTimers();
    const sentDate = new Date('2026-10-23T10:05:00');
    vi.setSystemTime(sentDate);

    try {
      render(
        <BraidTestProvider>
          <Chat>
            <ChatMessageList
              label="Conversation"
              type="direct"
              formatTimeStamp={(date) =>
                `${Math.floor((Date.now() - date.getTime()) / 60000)} min`
              }
            >
              <ChatMessage sender="user" name="You" sentDate={sentDate}>
                <Text>Hello</Text>
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      );

      const sent = document.querySelector(
        `time[datetime="${sentDate.toISOString()}"]`,
      );

      expect(sent).toHaveTextContent('0 min');

      act(() => {
        vi.advanceTimersByTime(3 * 60 * 1000);
      });

      expect(sent).toHaveTextContent('3 min');
    } finally {
      vi.useRealTimers();
    }
  });

  it('leaves dates out of server markup, as they depend on the reader', () => {
    const html = renderToString(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You" sentDate={sentAt}>
              <Text>Hello</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(html).toContain('Hello');
    expect(html).not.toContain('<time');
  });

  it('adds a hover tooltip to the sent time when formatExactTime is provided', async () => {
    const formatExactTime = vi.fn(() => '9 Mar 2020, 9:41 am');

    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList
            label="Conversation"
            type="group"
            formatExactTime={formatExactTime}
          >
            <ChatMessage sender="user" name="You" sentDate={sentAt}>
              <Text>Hello</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const sent = document.querySelector(
      `time[datetime="${sentAt.toISOString()}"]`,
    );

    expect(formatExactTime).toHaveBeenCalledWith(sentAt);
    // Not a tab stop, as there would be one for every turn. The exact time is
    // read by assistive technology instead.
    expect(sent).not.toHaveAttribute('tabindex');
    expect(sent).not.toHaveAttribute('aria-describedby');
    expect(
      within(sent as HTMLElement).getByText('9 Mar 2020, 9:41 am'),
    ).toBeInTheDocument();

    await userEvent.hover(sent as HTMLElement);

    expect(await screen.findByRole('tooltip')).toHaveTextContent(
      '9 Mar 2020, 9:41 am',
    );
  });

  it('shows the sent time on a 12-hour clock by default', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="user" name="You" sentDate={sentAt}>
              <Text>Hello</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(
      document.querySelector(`time[datetime="${sentAt.toISOString()}"]`),
    ).toHaveTextContent(/\d{1,2}:\d{2}\s?(AM|PM)/i);
  });

  it('formats the day stamp with formatDayStamp instead of the default', () => {
    const formatDayStamp = vi.fn((date: Date) => `Day ${getDayKey(date)}`);

    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList
            label="Conversation"
            type="group"
            formatDayStamp={formatDayStamp}
          >
            <ChatMessage sender="user" name="You" sentDate={monday(9)}>
              <Text>First</Text>
            </ChatMessage>
            <ChatMessage sender="user" name="You" sentDate={new Date()}>
              <Text>Now</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const stamps = document.querySelectorAll('li > time');

    // Called for every day stamp, so Today is not special-cased.
    expect(stamps[0]).toHaveTextContent('Day 2020-03-09');
    expect(stamps[1]).toHaveTextContent(`Day ${getDayKey(new Date())}`);
    expect(stamps[0]).toHaveAttribute('dateTime', '2020-03-09');
    expect(formatDayStamp).toHaveBeenCalledWith(monday(9));
  });

  it('omits the sent time and day stamp nodes when formatters return an empty string', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList
            label="Conversation"
            type="group"
            formatTimeStamp={() => ''}
            formatDayStamp={() => ''}
          >
            <ChatMessage sender="user" name="You" sentDate={sentAt}>
              <Text>Hello</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(document.querySelectorAll('time')).toHaveLength(0);
  });

  it('uses the same neutral regular Badge as the Braid Badge', () => {
    render(
      <BraidTestProvider>
        <Badge tone="neutral" weight="regular">
          Reference
        </Badge>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage
              sender="participant"
              name="Alex Nguyen"
              sentDate={monday(9)}
            >
              First
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getByText(longDate.format(monday(9))).className).toBe(
      screen.getByText('Reference').className,
    );
  });

  it('shows no stamp for a turn with no dated message', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="participant" name="Alex Nguyen">
              Undated
            </ChatMessage>
            <ChatMessage sender="user" name="You" sentDate={monday(9)}>
              Dated
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const items = within(screen.getByRole('log')).getAllByRole('listitem');
    const stamps = document.querySelectorAll('li > time');

    expect(stamps).toHaveLength(1);
    expect(items[0].querySelector(':scope > time')).toBeNull();
    expect(items[1].firstElementChild).toBe(stamps[0]);
  });

  it('aligns turns to the start when userMessageAnchor is top', () => {
    const conversation = (anchor: 'top' | 'bottom') => (
      <BraidTestProvider>
        <Chat userMessageAnchor={anchor}>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You">
              Hello
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant">
              How can I help?
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation('bottom'));

    const list = within(
      screen.getByRole('log', { name: 'Conversation' }),
    ).getByRole('list');

    expect(list).toHaveClass(...classNamesFor({ justifyContent: 'flexEnd' }));

    rerender(conversation('top'));

    expect(list).toHaveClass(...classNamesFor({ justifyContent: 'flexStart' }));
  });

  it('only reserves trailing space with userMessageAnchor top after a new turn arrives in a constrained container', () => {
    const conversation = (followUp?: string) => (
      <BraidTestProvider>
        <Chat userMessageAnchor="top">
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You">
              Hello
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant">
              How can I help?
            </ChatMessage>
            {followUp ? (
              <ChatMessage sender="user" name="You">
                {followUp}
              </ChatMessage>
            ) : null}
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation());
    const log = screen.getByRole('log', { name: 'Conversation' });
    const scroller = scrollerFor(log);

    if (!scroller) {
      throw new Error('ChatMessageList log has no scroll container');
    }

    Object.defineProperty(scroller, 'clientHeight', {
      configurable: true,
      get: () => 280,
    });
    Object.defineProperty(scroller, 'scrollHeight', {
      configurable: true,
      get: () => 280,
    });

    // Initial static render keeps its natural height (no trailing padding).
    const list = within(log).getByRole('list');
    expect(list.style.paddingBottom).toBe('');

    // A new turn arrives in a height-constrained container.
    rerender(conversation('Tell me more'));
    const turns = within(log).getAllByRole('listitem');
    const latestTurn = turns[turns.length - 1];

    Object.defineProperty(latestTurn, 'offsetTop', {
      configurable: true,
      get: () => 160,
    });
    Object.defineProperty(latestTurn, 'offsetHeight', {
      configurable: true,
      get: () => 40,
    });

    rerender(conversation('Tell me more'));

    expect(list.style.paddingBottom).toBe('200px');
  });

  it('does not inflate an unconstrained container with trailing space with userMessageAnchor top', () => {
    const conversation = (followUp?: string) => (
      <BraidTestProvider>
        <Chat userMessageAnchor="top">
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You">
              Hello
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant">
              How can I help?
            </ChatMessage>
            {followUp ? (
              <ChatMessage sender="user" name="You">
                {followUp}
              </ChatMessage>
            ) : null}
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation());
    const log = screen.getByRole('log', { name: 'Conversation' });
    const scroller = scrollerFor(log);

    if (!scroller) {
      throw new Error('ChatMessageList log has no scroll container');
    }

    // Simulate an unconstrained container whose clientHeight grows with paddingBottom.
    Object.defineProperty(scroller, 'clientHeight', {
      configurable: true,
      get: () => 200 + (Number.parseFloat(log.style.paddingBottom) || 0),
    });
    Object.defineProperty(scroller, 'scrollHeight', {
      configurable: true,
      get: () => 200 + (Number.parseFloat(log.style.paddingBottom) || 0),
    });

    rerender(conversation('Tell me more'));

    expect(log.style.paddingBottom).toBe('');
  });

  it('does not pin to end or re-attach scroll listeners while streaming chunks with userMessageAnchor top', () => {
    const conversation = (reply: string) => (
      <BraidTestProvider>
        <Chat userMessageAnchor="top">
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You">
              Tell me more
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant">
              {reply}
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation('First chunk'));
    const log = screen.getByRole('log', { name: 'Conversation' });
    const scroller = scrollerFor(log);

    if (!scroller) {
      throw new Error('ChatMessageList log has no scroll container');
    }

    const addListenerSpy = vi.spyOn(scroller, 'addEventListener');
    const removeListenerSpy = vi.spyOn(scroller, 'removeEventListener');

    let height = 280;
    let top = 0;

    Object.defineProperty(scroller, 'clientHeight', {
      configurable: true,
      get: () => 280,
    });
    Object.defineProperty(scroller, 'scrollHeight', {
      configurable: true,
      get: () => height,
    });
    Object.defineProperty(scroller, 'scrollTop', {
      configurable: true,
      get: () => top,
      set: (value: number) => {
        top = value;
      },
    });

    height = 600;
    rerender(conversation('First chunk, second chunk, third chunk'));

    // Does not pin to end as streamed content overflows below.
    expect(top).toBe(0);
    // Does not tear down or re-attach the scroll listener on streamed updates.
    expect(addListenerSpy).not.toHaveBeenCalled();
    expect(removeListenerSpy).not.toHaveBeenCalled();
  });

  it('uses subpixel bounding rects for trailing space so streaming does not jitter scrollTop', () => {
    const conversation = (reply?: string) => (
      <BraidTestProvider>
        <Chat userMessageAnchor="top">
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You">
              First question
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant">
              First answer
            </ChatMessage>
            <ChatMessage sender="user" name="You">
              Second question
            </ChatMessage>
            {reply ? (
              <ChatMessage sender="assistant" name="Assistant" streaming>
                {reply}
              </ChatMessage>
            ) : null}
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(
      <BraidTestProvider>
        <Chat userMessageAnchor="top">
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You">
              First question
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant">
              First answer
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const log = screen.getByRole('log', { name: 'Conversation' });
    const scroller = scrollerFor(log);

    if (!scroller) {
      throw new Error('ChatMessageList log has no scroll container');
    }

    scroller.style.scrollPaddingTop = '40px';
    Object.defineProperty(scroller, 'clientHeight', {
      configurable: true,
      get: () => 280,
    });
    Object.defineProperty(scroller, 'scrollHeight', {
      configurable: true,
      get: () => 498,
    });
    scroller.getBoundingClientRect = () =>
      ({ top: 0, bottom: 280, height: 280 }) as DOMRect;

    // A new user turn arrives and becomes the anchor at offsetTop 258 (target scrollTop = 218).
    rerender(conversation());
    const turns = within(log).getAllByRole('listitem');
    const anchorTurn = turns[2];
    Object.defineProperty(anchorTurn, 'offsetTop', {
      configurable: true,
      get: () => 258,
    });
    Object.defineProperty(anchorTurn, 'offsetParent', {
      configurable: true,
      get: () => scroller,
    });

    // Streamed assistant turn arrives with subpixel layout where offsetTop + offsetHeight (367 + 21 = 388)
    // overestimates the actual rect bottom (387.47) by 0.53px.
    rerender(conversation('First streamed line'));
    const assistantTurn = within(log).getAllByRole('listitem')[3];
    Object.defineProperty(assistantTurn, 'offsetTop', {
      configurable: true,
      get: () => 367,
    });
    Object.defineProperty(assistantTurn, 'offsetHeight', {
      configurable: true,
      get: () => 21,
    });
    assistantTurn.getBoundingClientRect = () =>
      ({
        top: 366.67 - scroller.scrollTop,
        bottom: 387.47 - scroller.scrollTop,
        height: 20.8,
      }) as DOMRect;

    rerender(conversation('First streamed line updated'));

    // Needed scrollHeight is 258 - 40 + 280 = 498; 387.47 + 111 = 498.47 >= 498
    // (offset-based integer math would have set 110px, giving 497.47 -> scrollHeight 497 -> 1px clamp).
    expect(within(log).getByRole('list').style.paddingBottom).toBe('111px');
  });

  it('does not cancel the top-anchor slide when a browser-clamped scroll event fires before the first frame', () => {
    const frames = new Map<number, FrameRequestCallback>();
    let nextFrameId = 1;
    const rafSpy = vi
      .spyOn(window, 'requestAnimationFrame')
      .mockImplementation((cb) => {
        const id = nextFrameId++;
        frames.set(id, cb);
        return id;
      });
    const cafSpy = vi
      .spyOn(window, 'cancelAnimationFrame')
      .mockImplementation((id) => {
        frames.delete(id);
      });

    try {
      const conversation = (withReply: boolean) => (
        <BraidTestProvider>
          <BraidTestProviderContext.Provider value={false}>
            <Chat userMessageAnchor="top">
              <ChatMessageList label="Conversation" type="direct">
                <ChatMessage sender="user" name="You">
                  Help me write an ad
                </ChatMessage>
                <ChatMessage sender="assistant" name="Assistant">
                  {withReply ? 'Salary guidance' : 'Salary guidance + buttons'}
                </ChatMessage>
                {withReply ? (
                  <ChatMessage sender="user" name="You">
                    Check the market
                  </ChatMessage>
                ) : null}
              </ChatMessageList>
            </Chat>
          </BraidTestProviderContext.Provider>
        </BraidTestProvider>
      );

      const { rerender } = render(conversation(false));
      const log = screen.getByRole('log', { name: 'Conversation' });
      const scroller = scrollerFor(log);

      if (!scroller) {
        throw new Error('ChatMessageList log has no scroll container');
      }

      let top = 400;
      let scrollHeight = 900;
      Object.defineProperty(scroller, 'clientHeight', {
        configurable: true,
        get: () => 500,
      });
      Object.defineProperty(scroller, 'scrollHeight', {
        configurable: true,
        get: () => scrollHeight,
      });
      Object.defineProperty(scroller, 'scrollTop', {
        configurable: true,
        get: () => top,
        set: (value: number) => {
          top = value;
        },
      });

      // User scrolls to the bottom, clearing ownedScroll.
      fireEvent.scroll(scroller);

      // Suggestions unmount (shrinking content, browser clamps scrollTop to 200)
      // and a new user turn mounts at offsetTop 600; trailing space restores scrollHeight.
      top = 200;
      scrollHeight = 1100;
      rerender(conversation(true));

      const anchorTurn = within(log).getAllByRole('listitem')[2];
      Object.defineProperty(anchorTurn, 'offsetTop', {
        configurable: true,
        get: () => 600,
      });
      Object.defineProperty(anchorTurn, 'offsetHeight', {
        configurable: true,
        get: () => 40,
      });
      Object.defineProperty(anchorTurn, 'offsetParent', {
        configurable: true,
        get: () => scroller,
      });

      // Browser dispatches the queued scroll event at the clamped scrollTop
      // before the first animation frame runs.
      fireEvent.scroll(scroller);

      // The slide must still be scheduled and finish below the top fade (600 - 40 = 560).
      expect(frames.size).toBeGreaterThan(0);
      act(() => {
        const [, step] = Array.from(frames.entries())[0];
        step(0);
      });
      act(() => {
        const [, step] = Array.from(frames.entries())[0];
        step(1000);
      });

      expect(top).toBe(560);
    } finally {
      rafSpy.mockRestore();
      cafSpy.mockRestore();
    }
  });

  it('reveals assistant message words smoothly while streaming is enabled on the message', () => {
    const { rerender } = render(
      <BraidTestProvider>
        <Chat userMessageAnchor="top">
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You">
              <Text>Hello there</Text>
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant" streaming>
              <Text>Hi how can I help?</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const log = screen.getByRole('log', { name: 'Conversation' });
    const [userTurn, assistantTurn] = within(log).getAllByRole('listitem');

    expect(userTurn.querySelectorAll(`.${streamingWord}`)).toHaveLength(0);
    expect(assistantTurn.querySelectorAll(`.${streamingWord}`)).toHaveLength(5);

    rerender(
      <BraidTestProvider>
        <Chat userMessageAnchor="top">
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You">
              <Text>Hello there</Text>
            </ChatMessage>
            <ChatMessage sender="assistant" name="Assistant" streaming={false}>
              <Text>Hi how can I help?</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(assistantTurn.querySelectorAll(`.${streamingWord}`)).toHaveLength(0);
  });

  it('throws when ChatStreamReveal is rendered outside a ChatMessage', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <ChatStreamReveal>Hello</ChatStreamReveal>
        </BraidTestProvider>,
      ),
    ).toThrow(/ChatStreamReveal must be rendered inside a ChatMessage/);
  });

  it('reveals words via ChatStreamReveal inside a custom component taking text as a prop', () => {
    const CustomRenderer = ({ text }: { text: string }) => (
      <Text>
        <ChatStreamReveal>{text}</ChatStreamReveal>
      </Text>
    );

    const { rerender } = render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="assistant" name="Assistant" streaming>
              <CustomRenderer text="Hello from custom" />
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const log = screen.getByRole('log', { name: 'Conversation' });
    const [assistantTurn] = within(log).getAllByRole('listitem');

    expect(assistantTurn.querySelectorAll(`.${streamingWord}`)).toHaveLength(3);

    rerender(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="assistant" name="Assistant" streaming={false}>
              <CustomRenderer text="Hello from custom" />
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(assistantTurn.querySelectorAll(`.${streamingWord}`)).toHaveLength(0);
  });

  it('reveals words via ChatStreamReveal inside an embed ChatMessage', () => {
    const { rerender } = render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage
              sender="assistant"
              name="Assistant"
              variant="embed"
              streaming
            >
              <Text>
                <ChatStreamReveal>Streaming custom card</ChatStreamReveal>
              </Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const log = screen.getByRole('log', { name: 'Conversation' });
    const [assistantTurn] = within(log).getAllByRole('listitem');

    expect(assistantTurn.querySelectorAll(`.${streamingWord}`)).toHaveLength(3);

    rerender(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage
              sender="assistant"
              name="Assistant"
              variant="embed"
              streaming={false}
            >
              <Text>
                <ChatStreamReveal>Streaming custom card</ChatStreamReveal>
              </Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(assistantTurn.querySelectorAll(`.${streamingWord}`)).toHaveLength(0);
  });

  it('does not double-wrap words when ChatStreamReveal is nested directly inside a text ChatMessage', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="assistant" name="Assistant" streaming>
              <Text>
                <ChatStreamReveal>One two three</ChatStreamReveal>
              </Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const log = screen.getByRole('log', { name: 'Conversation' });
    const [assistantTurn] = within(log).getAllByRole('listitem');

    expect(assistantTurn.querySelectorAll(`.${streamingWord}`)).toHaveLength(3);
  });

  it('marks the log aria-busy while an assistant reply is streaming', () => {
    const conversation = (streaming: boolean) => (
      <BraidTestProvider>
        <Chat userMessageAnchor="top">
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage sender="user" name="You">
              <Text>Hello</Text>
            </ChatMessage>
            <ChatMessage
              sender="assistant"
              name="Assistant"
              streaming={streaming}
            >
              <Text>Hi</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation(true));
    const log = screen.getByRole('log', { name: 'Conversation' });

    expect(log).toHaveAttribute('aria-busy', 'true');

    rerender(conversation(false));

    expect(log).not.toHaveAttribute('aria-busy');
  });

  it('hides copy and feedback actions while streaming and animates them in once complete', () => {
    const conversation = (streaming: boolean) => (
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage
              sender="assistant"
              name="Assistant"
              streaming={streaming}
              onCopy={() => undefined}
              onFeedback={() => undefined}
            >
              <Text>Hi</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation(true));
    const [assistantTurn] = screen.getAllByRole('listitem');

    expect(
      within(assistantTurn).queryByRole('button', { name: 'Copy' }),
    ).not.toBeInTheDocument();
    expect(
      within(assistantTurn).queryByRole('button', { name: 'Helpful' }),
    ).not.toBeInTheDocument();

    rerender(conversation(false));

    expect(
      within(assistantTurn).getByRole('button', { name: 'Copy' }),
    ).toBeInTheDocument();
    expect(assistantTurn.querySelectorAll(`.${action}`)).toHaveLength(3);
  });

  it('does not animate copy and feedback actions when the turn was not streaming', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="direct">
            <ChatMessage
              sender="assistant"
              name="Assistant"
              onCopy={() => undefined}
              onFeedback={() => undefined}
            >
              <Text>Hi</Text>
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const [assistantTurn] = screen.getAllByRole('listitem');

    expect(
      within(assistantTurn).getByRole('button', { name: 'Copy' }),
    ).toBeInTheDocument();
    expect(assistantTurn.querySelectorAll(`.${action}`)).toHaveLength(0);
  });
});

describe('Chat', () => {
  it('rejects a list outside a Chat', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="user" name="You">
              Hello
            </ChatMessage>
          </ChatMessageList>
        </BraidTestProvider>,
      ),
    ).toThrow(/inside a Chat/);
  });

  it('puts data attributes on the root element', () => {
    render(
      <BraidTestProvider>
        <Chat data={{ testid: 'chat' }}>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="user" name="You">
              Hello
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    expect(screen.getByTestId('chat')).toContainElement(
      screen.getByRole('log'),
    );
  });

  it('rejects a userMessageAnchor that is not top or bottom', () => {
    expect(() =>
      render(
        <BraidTestProvider>
          <Chat
            // @ts-expect-error not a valid anchor
            userMessageAnchor="middle"
          >
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage sender="user" name="You">
                Hello
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      ),
    ).toThrow(/userMessageAnchor of "middle" is not valid/);
  });

  it('follows the end when wrapped in ContentBlock and offset Box', () => {
    const conversation = (count: number) => (
      <BraidTestProvider>
        <Chat>
          <Box paddingRight="xlarge">
            <ContentBlock width="medium">
              <ChatMessageList label="Conversation" type="group">
                {Array.from({ length: count }, (_, index) => (
                  <ChatMessage key={index} sender="user" name="You">
                    Message {index}
                  </ChatMessage>
                ))}
              </ChatMessageList>
            </ContentBlock>
          </Box>
        </Chat>
      </BraidTestProvider>
    );

    const { rerender } = render(conversation(1));
    const log = screen.getByRole('log');
    const scroller = log.closest(`.${scrollDirection.vertical}`)!;

    let height = 0;
    let top = 0;

    Object.defineProperty(scroller, 'scrollHeight', {
      configurable: true,
      get: () => height,
    });
    Object.defineProperty(scroller, 'scrollTop', {
      configurable: true,
      get: () => top,
      set: (value: number) => {
        top = value;
      },
    });

    height = 200;
    rerender(conversation(2));

    expect(top).toBe(200);

    top = 40;
    fireEvent.scroll(scroller);
    height = 360;
    rerender(conversation(3));

    expect(top).toBe(40);
    // Jump to latest sits outside the scroll container so it is not faded.
    const jump = screen.getByRole('button', {
      name: 'Jump to latest',
      hidden: true,
    });
    expect(scroller).not.toContainElement(jump);
  });

  it('renders footer below the conversation', () => {
    render(
      <BraidTestProvider>
        <Chat
          footer={
            <ContentBlock width="medium">
              <button type="button">Send</button>
            </ContentBlock>
          }
        >
          <ContentBlock width="medium">
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage sender="user" name="You">
                Hello
              </ChatMessage>
            </ChatMessageList>
          </ContentBlock>
        </Chat>
      </BraidTestProvider>,
    );

    const log = screen.getByRole('log');
    const list = within(log).getByRole('list');
    expect(log).toBeInTheDocument();
    expect(list).toHaveClass(messagesWithFooter.standard);
    expect(screen.getByRole('button', { name: 'Send' })).toBeInTheDocument();
  });

  describe('when the footer resizes', () => {
    const originalResizeObserver = window.ResizeObserver;
    const observers: Array<{
      callback: ResizeObserverCallback;
      elements: Set<Element>;
    }> = [];

    const notifyResize = (element: Element, height: number) =>
      act(() => {
        for (const { callback, elements } of observers) {
          if (elements.has(element)) {
            callback(
              [{ contentRect: { height } } as ResizeObserverEntry],
              {} as ResizeObserver,
            );
          }
        }
      });

    beforeEach(() => {
      observers.length = 0;
      window.ResizeObserver = class {
        elements = new Set<Element>();
        constructor(callback: ResizeObserverCallback) {
          observers.push({ callback, elements: this.elements });
        }
        observe = (element: Element) => this.elements.add(element);
        unobserve = (element: Element) => this.elements.delete(element);
        disconnect = () => this.elements.clear();
      } as unknown as typeof ResizeObserver;
    });

    afterEach(() => {
      window.ResizeObserver = originalResizeObserver;
    });

    const renderChat = () => {
      render(
        <BraidTestProvider>
          <Chat footer={<button type="button">Send</button>}>
            <ChatMessageList label="Conversation" type="group">
              <ChatMessage sender="user" name="You">
                Hello
              </ChatMessage>
            </ChatMessageList>
          </Chat>
        </BraidTestProvider>,
      );

      const scroller = scrollerFor(screen.getByRole('log'))!;
      const resizeScroller = (clientHeight: number) => {
        Object.defineProperties(scroller, {
          scrollHeight: { configurable: true, value: 800 },
          clientHeight: { configurable: true, value: clientHeight },
        });
        notifyResize(scroller, clientHeight);
      };

      resizeScroller(280);
      expect(scroller.scrollTop).toBe(520);

      return { scroller, resizeScroller };
    };

    it('stays at the end', () => {
      const { scroller, resizeScroller } = renderChat();

      resizeScroller(200);

      expect(scroller.scrollTop).toBe(600);
    });

    it('does not move a reader who has scrolled away', () => {
      const { scroller, resizeScroller } = renderChat();

      scroller.scrollTop = 100;
      fireEvent.scroll(scroller);
      resizeScroller(200);

      expect(scroller.scrollTop).toBe(100);
    });

    it('holds the footer at the height of its content', () => {
      renderChat();
      const content = screen.getByRole('button', {
        name: 'Send',
      }).parentElement!;

      notifyResize(content, 97);

      expect(content.parentElement).toHaveStyle({ minHeight: '97px' });
    });
  });

  it('does not apply footer spacing when footer is omitted', () => {
    render(
      <BraidTestProvider>
        <Chat>
          <ChatMessageList label="Conversation" type="group">
            <ChatMessage sender="user" name="You">
              Hello
            </ChatMessage>
          </ChatMessageList>
        </Chat>
      </BraidTestProvider>,
    );

    const list = within(screen.getByRole('log')).getByRole('list');
    expect(list).not.toHaveClass(messagesWithFooter.standard);
    expect(list).not.toHaveClass(messagesWithFooter.small);
  });

  it('reduces footer spacing to large in a small list', () => {
    render(
      <BraidTestProvider>
        <Chat
          footer={
            <ContentBlock width="medium">
              <button type="button">Send</button>
            </ContentBlock>
          }
        >
          <ContentBlock width="medium">
            <ChatMessageList label="Conversation" type="group" size="small">
              <ChatMessage sender="user" name="You">
                Hello
              </ChatMessage>
            </ChatMessageList>
          </ContentBlock>
        </Chat>
      </BraidTestProvider>,
    );

    const list = within(screen.getByRole('log')).getByRole('list');
    expect(list).toHaveClass(messagesWithFooter.small);
    expect(list).not.toHaveClass(messagesWithFooter.standard);
  });
});
