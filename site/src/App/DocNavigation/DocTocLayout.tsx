import { Box } from 'braid-design-system';
import type { ReactNode } from 'react';

import { headerScrollOffset } from '../Navigation/navigationSizes';

import { sidebarTocId, Toc, type TocSection, useActiveSection } from './DocToC';
import { FloatingToc } from './FloatingToc';

import * as styles from './DocDetails.css';

export const DocToc = ({
  sections,
  children,
}: {
  sections: TocSection[];
  children: ReactNode;
}) => {
  const activeSection = useActiveSection(sections);

  const handleTocClick = (event: React.MouseEvent, id: string) => {
    event.preventDefault();

    const target = document.getElementById(id);
    if (target) {
      window.scrollTo({
        top:
          window.scrollY +
          target.getBoundingClientRect().top -
          headerScrollOffset,
      });
    }

    try {
      window.history.pushState(null, '', `#${id}`);
    } catch {}
  };

  return (
    <>
      <Box display="flex" gap="xlarge">
        <Box flexGrow={1} minWidth={0}>
          {children}
        </Box>
        <Box className={styles.toc}>
          <Toc
            id={sidebarTocId}
            sections={sections}
            activeSection={activeSection}
            onTocClick={handleTocClick}
          />
        </Box>
      </Box>
      <FloatingToc
        sections={sections}
        activeSection={activeSection}
        onTocClick={handleTocClick}
      />
    </>
  );
};
