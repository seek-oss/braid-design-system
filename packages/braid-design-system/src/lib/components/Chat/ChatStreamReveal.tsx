import assert from 'assert';

import { assignInlineVars } from '@vanilla-extract/dynamic';
import {
  Children,
  cloneElement,
  isValidElement,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
} from 'react';

import { ChatMessageContext } from './ChatMessageContext';

import * as styles from './ChatStreamReveal.css';

export interface ChatStreamRevealProps {
  children: ReactNode;
}

const wordStaggerMs = 25;
const maxWordStaggerMs = 250;

const revealWords = (
  node: ReactNode,
  previousCount: number,
  counter: { count: number },
): ReactNode => {
  if (typeof node === 'string') {
    if (!node.trim()) {
      return node;
    }

    const words = node.match(/\s*\S+\s*/g);

    if (!words) {
      return node;
    }

    return words.map((word, index) => {
      const wordIndex = counter.count;
      counter.count += 1;
      const delay =
        wordIndex >= previousCount
          ? Math.min(
              (wordIndex - previousCount) * wordStaggerMs,
              maxWordStaggerMs,
            )
          : 0;

      return (
        <span
          key={index}
          className={styles.streamingWord}
          style={
            delay > 0
              ? assignInlineVars({ [styles.streamingWordDelay]: `${delay}ms` })
              : undefined
          }
        >
          {word}
        </span>
      );
    });
  }

  if (Array.isArray(node)) {
    return Children.map(node, (child) =>
      revealWords(child, previousCount, counter),
    );
  }

  if (
    isValidElement<{ children?: ReactNode }>(node) &&
    node.type !== ChatStreamReveal &&
    node.props.children !== undefined
  ) {
    return cloneElement(
      node,
      undefined,
      revealWords(node.props.children, previousCount, counter),
    );
  }

  return node;
};

export const ChatStreamReveal = ({ children }: ChatStreamRevealProps) => {
  const message = useContext(ChatMessageContext);
  const revealedWordsRef = useRef(0);

  assert(
    message,
    'ChatStreamReveal must be rendered inside a ChatMessage. See the documentation for correct usage: https://seek-oss.github.io/braid-design-system/components/Chat',
  );

  const isStreaming = message.streaming;
  const wordCounter = { count: 0 };
  const renderedChildren = isStreaming
    ? revealWords(children, revealedWordsRef.current, wordCounter)
    : children;

  useEffect(() => {
    if (isStreaming) {
      revealedWordsRef.current = wordCounter.count;
    }
  });

  return <>{renderedChildren}</>;
};
