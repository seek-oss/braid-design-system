---
'braid-design-system': minor
---

---
new:
  - Chat
  - ChatMessage
  - ChatMessageList
  - ChatStreamReveal
---

**Chat, ChatMessage, ChatMessageList, ChatStreamReveal:** Add components

A conversation list for messages between the user, other participants, an assistant, and system updates. Supports `direct` and `group` conversation types, automatic turn grouping, `standard` (default) and `small` sizes, optional avatars, day stamps and sent times, copy and feedback actions on assistant turns, and customisable translations and date/time formatting. Use `ChatStreamReveal` to reveal streamed text inside custom message content.

**EXAMPLE USAGE:**

```jsx
import {
  Chat,
  ChatMessage,
  ChatMessageList,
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
