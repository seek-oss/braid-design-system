---
'braid-design-system': minor
---

---
new:
  - ChatMessageList
  - ChatMessage
  - Chat
---

**ChatMessageList, ChatMessage, Chat:** Add components

A conversation list for messages between the user, other participants, an assistant, and system updates. Supports `direct` and `group` conversation types, automatic turn grouping, `standard` (default) and `small` sizes, optional avatars, day stamps and sent times, copy and feedback actions on assistant turns, and customisable translations and date/time formatting.

`Chat` holds a `ChatMessageList` in a scrolling area, with a jump to latest button. Set `userMessageAnchor="top"` on it for streaming replies. The list can sit inside a wrapper such as `ContentBlock` to limit its width, while the whole area still scrolls.

**EXAMPLE USAGE:**

```jsx
import {
  ChatMessage,
  ChatMessageList,
  Chat,
  Text,
} from 'braid-design-system';

<Chat>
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
  </ChatMessageList>
</Chat>;
```
