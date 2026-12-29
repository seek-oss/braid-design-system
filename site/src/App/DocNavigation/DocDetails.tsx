import { CategoryHeading, TitleLink } from '@braid-design-system/docs-ui';
import {
  Stack,
  List,
  TextLink,
  Secondary,
  Text,
  Heading,
} from 'braid-design-system';
import { PlayroomStateProvider } from 'braid-src/lib/playroom/playroomState';
import { useContext } from 'react';

import { PageTitle } from '../Seo/PageTitle';
import { iconDocsPath, isIconDocsName } from '../routes/foundations/iconDocs';
import { patternCatalog } from '../routes/patterns/catalog';

import { DocExample } from './DocExample';
import { DocSection } from './DocSection';
import { DocToc } from './DocTocLayout';
import { DocsContext } from './DocsContext';
import {
  getAlternatives,
  getAlternativesHeading,
  getSectionHeading,
  hasBestPracticesContent,
  hasContent,
} from './useTocSections';

const headingSpacing = 'large';
const innerSectionSpacing = 'xxlarge';
const outerSectionSpacing = 'xxlarge';

const getAlternativeHref = (alt: { name: string; section?: string }) =>
  !alt.section && isIconDocsName(alt.name)
    ? iconDocsPath(alt.name)
    : `/${alt.section || 'components'}/${alt.name}`;

const getAlternativeLabel = (alt: { name: string; section?: string }) =>
  alt.section === 'patterns'
    ? (patternCatalog.find((entry) => entry.slug === alt.name)?.title ??
      alt.name)
    : alt.name;

const AlternativesSection = ({
  alternatives,
  heading,
}: {
  alternatives: Array<{
    name: string;
    description: string;
    section?: string;
  }>;
  heading: string;
}) => (
  <Stack space={headingSpacing}>
    <Heading level="3">
      <TitleLink copyable label={heading}>
        {heading}
      </TitleLink>
    </Heading>
    <List space="large">
      {alternatives.map((alt) => (
        <Text key={`${alt.section ?? 'components'}-${alt.name}`}>
          <TextLink hitArea="large" href={getAlternativeHref(alt)}>
            {getAlternativeLabel(alt)}
          </TextLink>{' '}
          <Secondary>— {alt.description}</Secondary>
        </Text>
      ))}
    </List>
  </Stack>
);

export const DocDetails = () => {
  const { docs, docsName, docsTitle, docsType, tocSections } =
    useContext(DocsContext);

  const alternatives = getAlternatives(docs);
  const alternativesHeading = getAlternativesHeading(docsType);
  const hasBestPractices = hasBestPracticesContent(docs);

  return docs ? (
    <>
      <PageTitle title={docsTitle ?? docsName} />
      <DocToc sections={tocSections}>
        <Stack space="xxlarge">
          <Stack space={outerSectionSpacing}>
            {docs.description ? (
              <Stack space={innerSectionSpacing}>{docs.description}</Stack>
            ) : null}

            {'Example' in docs && docs.Example ? (
              <PlayroomStateProvider>
                <DocExample
                  Example={docs.Example}
                  background={
                    'examplebackground' in docs
                      ? docs.examplebackground
                      : undefined
                  }
                  showCodeByDefault={
                    'category' in docs && docs.category === 'Logic'
                  }
                />
              </PlayroomStateProvider>
            ) : null}

            {'accessibility' in docs && docs.accessibility ? (
              <Stack space={headingSpacing}>
                <Heading level="3">
                  <TitleLink copyable>Accessibility</TitleLink>
                </Heading>
                {docs.accessibility}
              </Stack>
            ) : null}

            {'docSections' in docs &&
              docs.docSections &&
              Object.entries(docs.docSections)
                .filter(([, docSectionChildren]) =>
                  docSectionChildren.some(hasContent),
                )
                .map(([sectionKey, docSectionChildren]) => {
                  const heading = getSectionHeading(sectionKey);
                  return (
                    <Stack key={sectionKey} space="medium">
                      <CategoryHeading component="h2">
                        <TitleLink copyable label={heading}>
                          {heading}
                        </TitleLink>
                      </CategoryHeading>

                      <Stack space={innerSectionSpacing}>
                        {docSectionChildren.map(
                          (example: { label?: string }, index: number) => (
                            <DocSection
                              key={index}
                              section={example}
                              headingSpacing={headingSpacing}
                            />
                          ),
                        )}
                        {sectionKey === 'bestPractices' && alternatives ? (
                          <AlternativesSection
                            alternatives={alternatives}
                            heading={alternativesHeading}
                          />
                        ) : null}
                      </Stack>
                    </Stack>
                  );
                })}

            {(docs.additional || []).map((example, index) => (
              <DocSection
                key={index}
                section={example}
                headingSpacing={headingSpacing}
              />
            ))}

            {!hasBestPractices && alternatives ? (
              <AlternativesSection
                alternatives={alternatives}
                heading={alternativesHeading}
              />
            ) : null}
          </Stack>
        </Stack>
      </DocToc>
    </>
  ) : null;
};
