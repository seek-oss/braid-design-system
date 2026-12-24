import { useMemo } from 'react';

import { slugify } from '../../slugify';

import type { TocSection } from './DocToC';
import type { DocsProviderContextValue } from './DocsContext';

type Docs = DocsProviderContextValue['docs'];

export const getSectionHeading = (sectionKey: string): string => {
  switch (sectionKey) {
    case 'appearance':
      return 'Appearance';
    case 'layout':
      return 'Layout';
    case 'interaction':
      return 'Interaction';
    case 'bestPractices':
      return 'Best practices';
    default:
      return sectionKey.charAt(0).toUpperCase() + sectionKey.slice(1);
  }
};

export const hasContent = (example: {
  description?: unknown;
  code?: unknown;
  Example?: unknown;
}) => Boolean(example.description || example.code || example.Example);

export const getAlternatives = (docs: Docs) =>
  docs && 'alternatives' in docs && docs.alternatives?.length
    ? docs.alternatives
    : undefined;

export const getAlternativesHeading = (docsType: string) =>
  docsType === 'patterns' ? 'Related' : 'Alternatives';

export const hasBestPracticesContent = (docs: Docs) =>
  Boolean(
    docs &&
    'docSections' in docs &&
    docs.docSections?.bestPractices?.some(hasContent),
  );

export const useTocSections = (docs: Docs, docsType: string): TocSection[] =>
  useMemo(() => {
    if (!docs) {
      return [];
    }

    const alternatives = getAlternatives(docs);
    const alternativesHeading = getAlternativesHeading(docsType);
    const alternativesId = slugify(alternativesHeading);
    const hasBestPractices = hasBestPracticesContent(docs);

    const sections: TocSection[] = [];

    if ('accessibility' in docs && docs.accessibility) {
      sections.push({
        id: 'accessibility',
        label: 'Accessibility',
        href: '#accessibility',
      });
    }

    if ('docSections' in docs && docs.docSections) {
      Object.entries(docs.docSections).forEach(
        ([sectionKey, docSectionChildren]) => {
          const hasAnyContent = docSectionChildren.some(hasContent);
          if (!hasAnyContent) {
            return;
          }

          const heading = getSectionHeading(sectionKey);
          const sectionId = slugify(sectionKey);

          const children = docSectionChildren
            .filter((child: { label?: string }): child is { label: string } =>
              Boolean(child.label),
            )
            .map((child: { label: string }) => {
              const childId = slugify(child.label);
              return {
                id: childId,
                label: child.label,
                href: `#${childId}`,
              };
            });

          if (sectionKey === 'bestPractices') {
            const bestPracticesChildren: TocSection[] = [...children];

            if (alternatives) {
              bestPracticesChildren.push({
                id: alternativesId,
                label: alternativesHeading,
                href: `#${alternativesId}`,
              });
            }

            sections.push({
              id: sectionId,
              label: heading,
              href: `#${sectionId}`,
              children:
                bestPracticesChildren.length > 0
                  ? bestPracticesChildren
                  : undefined,
            });
          } else {
            sections.push({
              id: sectionId,
              label: heading,
              href: `#${sectionId}`,
              children: children.length > 0 ? children : undefined,
            });
          }
        },
      );
    }

    docs.additional?.forEach((child) => {
      if (child.label) {
        const id = slugify(child.label);
        sections.push({
          id,
          label: child.label,
          href: `#${id}`,
        });
      }
    });

    if (!hasBestPractices && alternatives) {
      sections.push({
        id: alternativesId,
        label: alternativesHeading,
        href: `#${alternativesId}`,
      });
    }

    return sections;
  }, [docs, docsType]);
