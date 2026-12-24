import { Box } from 'braid-design-system';
import { Fragment, useEffect, useId, useRef, useState } from 'react';
import { useMedia, useWindowScroll } from 'react-use';

import { contentBlockXLWidth } from '../Navigation/navigationSizes';

import { Toc, type TocSection } from './DocToC';

import * as styles from './FloatingToc.css';

export const floatingTocMinimapId = 'doc-toc-minimap';

const scrollIdleMs = 2500;
const scrollCloseThresholdPx = 300;

const TocMinimapLine = ({
  isChild,
  isActive,
}: {
  isChild?: boolean;
  isActive: boolean;
}) => (
  <Box
    component="span"
    className={[
      styles.minimapLine,
      isChild && styles.minimapLineChild,
      isActive && styles.minimapLineActive,
    ]}
  />
);

const TocMinimap = ({
  sections,
  activeSection,
  isOpen,
  controlsId,
  buttonRef,
  onOpen,
}: {
  sections: readonly TocSection[];
  activeSection: string;
  isOpen: boolean;
  controlsId: string;
  buttonRef: React.Ref<HTMLButtonElement>;
  onOpen: () => void;
}) => (
  <Box
    component="button"
    id={floatingTocMinimapId}
    ref={buttonRef}
    type="button"
    aria-label="Open table of contents"
    aria-expanded={isOpen}
    aria-controls={controlsId}
    onClick={onOpen}
    padding="small"
    cursor="pointer"
    display="flex"
    flexDirection="column"
    alignItems="flexEnd"
    gap="xxsmall"
  >
    {sections.map((section) => (
      <Fragment key={section.id}>
        <TocMinimapLine isActive={activeSection === section.id} />
        {section.children?.map((child) => (
          <TocMinimapLine
            key={child.id}
            isChild
            isActive={activeSection === child.id}
          />
        ))}
      </Fragment>
    ))}
  </Box>
);

const TocWindow = ({
  id,
  windowRef,
  sections,
  activeSection,
  onSelect,
}: {
  id: string;
  windowRef: React.Ref<HTMLDivElement>;
  sections: readonly TocSection[];
  activeSection: string;
  onSelect: (event: React.MouseEvent, id: string) => void;
}) => (
  <Box id={id} ref={windowRef} padding="medium" className={styles.tocWindow}>
    <Toc
      sections={sections}
      activeSection={activeSection}
      onTocClick={onSelect}
      space="small"
      listClassName={styles.windowScroll}
    />
  </Box>
);

const FloatingTocContent = ({
  sections,
  activeSection,
  onTocClick,
}: {
  sections: readonly TocSection[];
  activeSection: string;
  onTocClick: (event: React.MouseEvent, id: string) => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const minimapRef = useRef<HTMLButtonElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef(false);
  const windowId = useId();

  const paused = isOpen || isInteracting;
  const { y } = useWindowScroll();
  const previousYRef = useRef(y);
  const openScrollYRef = useRef<number | null>(null);

  useEffect(() => {
    if (previousYRef.current === y) {
      return;
    }

    previousYRef.current = y;
    setIsScrolling(true);

    if (
      openScrollYRef.current !== null &&
      Math.abs(y - openScrollYRef.current) >= scrollCloseThresholdPx
    ) {
      openScrollYRef.current = null;
      setIsOpen(false);
      setIsInteracting(false);
    }
  }, [y]);

  useEffect(() => {
    if (!isScrolling || paused) {
      return;
    }

    const timeout = window.setTimeout(
      () => setIsScrolling(false),
      scrollIdleMs,
    );
    return () => window.clearTimeout(timeout);
  }, [y, isScrolling, paused]);

  const isVisible = isOpen || isScrolling || isInteracting;

  const close = () => {
    setIsOpen(false);
    setIsInteracting(false);
  };

  useEffect(() => {
    setIsOpen(false);
    setIsInteracting(false);
  }, [sections]);

  useEffect(() => {
    if (isOpen) {
      openScrollYRef.current = window.scrollY;
      windowRef.current?.querySelector('a')?.focus();
    } else {
      openScrollYRef.current = null;
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false;
        minimapRef.current?.focus();
      }
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        close();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        restoreFocusRef.current = true;
        close();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (event: React.MouseEvent, id: string) => {
    onTocClick(event, id);
    restoreFocusRef.current = true;
    close();
  };

  return (
    <Box
      ref={containerRef}
      position="fixed"
      bottom={0}
      right={0}
      padding="medium"
      zIndex="dropdown"
      opacity={isVisible ? undefined : 0}
      pointerEvents={isVisible ? undefined : 'none'}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocus={() => setIsInteracting(true)}
      onBlur={(event) => {
        const nextFocus = event.relatedTarget as Node | null;
        if (
          nextFocus &&
          containerRef.current &&
          !containerRef.current.contains(nextFocus)
        ) {
          close();
        }
      }}
      className={styles.container}
    >
      <Box position="relative">
        <Box
          background="surface"
          borderRadius="standard"
          boxShadow="small"
          inert={isOpen || undefined}
          className={isOpen ? styles.slideOut : styles.slideIn}
        >
          <TocMinimap
            sections={sections}
            activeSection={activeSection}
            isOpen={isOpen}
            controlsId={windowId}
            buttonRef={minimapRef}
            onOpen={() => setIsOpen(true)}
          />
        </Box>
        <Box
          position="absolute"
          bottom={0}
          right={0}
          background="surface"
          borderRadius="large"
          boxShadow="medium"
          inert={!isOpen || undefined}
          className={isOpen ? styles.slideIn : styles.slideOut}
        >
          <TocWindow
            id={windowId}
            windowRef={windowRef}
            sections={sections}
            activeSection={activeSection}
            onSelect={handleSelect}
          />
        </Box>
      </Box>
    </Box>
  );
};

export const FloatingToc = ({
  sections,
  activeSection,
  onTocClick,
}: {
  sections: readonly TocSection[];
  activeSection: string;
  onTocClick: (event: React.MouseEvent, id: string) => void;
}) => {
  const isNarrow = useMedia(`(max-width: ${contentBlockXLWidth}px)`, false);

  if (!isNarrow || sections.length === 0) {
    return null;
  }

  return (
    <FloatingTocContent
      sections={sections}
      activeSection={activeSection}
      onTocClick={onTocClick}
    />
  );
};
