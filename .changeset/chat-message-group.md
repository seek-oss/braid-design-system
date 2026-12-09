---
'braid-design-system': minor
---

---
new:
  - ChatMessageList
updated:
  - ChatMessage
---

**ChatMessageList:** Render a conversation as a list of messages

`ChatMessageList` is a log named by `label`, with an ordered list of `ChatMessage` children and a `large` space between turns. `type` is required, and is `direct` or `group`. A `group` shows the `name` above the messages of each `participant` and `assistant` turn, to tell them apart. A `direct` conversation has one other sender, so the name is not shown. The name is still read by assistive technology in both. `showAvatars` shows an `Avatar` beside each `participant` and `assistant` turn, and works with either `type`. `size` is `small` or `standard`, and `small` is the default. It sets the default `Text` size and the padding of user and participant messages: `small` text with `small` padding, or `standard` text with `medium` padding. In `standard`, the name, sent time and `system` text scale up from `xsmall` to `small`.

The list fills the height of its parent and scrolls. Give the parent a height, or place the list in a column and it fills the space that is left. The top fades when older messages are out of view. The list opens on the latest message and slides to reveal it when the conversation grows. A message taller than the list opens at its start, below the top fade. While the reader is away from the end, a jump to latest button slides in at the bottom of the list. Choosing it scrolls back to the end.

Consecutive `ChatMessage` children from the same `sender` form one turn. The list groups them for you, so you pass a flat list of messages. A new turn starts when `sender` or `name` changes, or at local midnight when messages include a `sentDate`. The turn shows its name and avatar once, and its sent time and actions follow the turn. When the list has `showAvatars`, every participant and assistant turn is two columns: the avatar, then the messages. The avatar sits at the end of the turn's content, and the space between that content comes from the turn, so a short message stays as tall as its text. The `Avatar` is made from the `name`, and from `imageUrl` when it is passed. Without an image it shows the initial of the name. Pass `avatar` to replace it with your own. `avatar` and `imageUrl` cannot be used together, and neither can be used when the list does not have `showAvatars`. A Braid `Avatar` must not set `size`; the list sets it to `small`. User turns stay end-aligned, with no avatar.

`ChatMessage` is a message in the list, and the only child a list accepts. Its `sender` is `user`, `participant`, `assistant` or `system`. `variant` is `message` by default, a bubble of text. `custom` has no bubble, for content such as a card. `ChatMessage` does not render `Text`, so pass `Text` or other content as its children. `Text` inside a message defaults to `small`, and inside a `system` message to `xsmall` and `secondary`, or `small` in the `standard` list size. `name` is optional for `system` and required for every other sender. A `system` message is centered, with no bubble, avatar, name, sent time, or actions.

`sentDate`, `onCopy` and `onFeedback` belong to a message, and the turn keeps the last one set. The sent time and assistant actions render after the turn's content. The copy button changes to a tick and `Copied` for 4 seconds once `onCopy` succeeds. Return a promise from `onCopy` for an async copy: the success state is skipped if it rejects, or if `onCopy` throws.

`ChatMessageList` takes `translations` to translate the text it provides: `copy`, `copySuccess`, `feedbackPositive`, `feedbackNegative` and `jumpToLatest`, which default to English. The day stamp and sent time use `Intl` in the reader's locale by default, so the locale also decides the clock format. `formatDayStamp` and `formatTime` replace them to match formats your app shares.

The first turn on each local day shows a date stamp, labelled Today, Yesterday or the date, in a neutral regular `Badge`. Pass `sentDate` on a message to show it.

**EXAMPLE USAGE:**

```jsx
import { ChatMessage, ChatMessageList, Text } from 'braid-design-system';

<ChatMessageList label="Conversation" type="direct" showAvatars>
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
</ChatMessageList>;
```
