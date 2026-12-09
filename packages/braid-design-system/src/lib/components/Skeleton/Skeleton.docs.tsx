import source from '@braid-design-system/source.macro';
import { useEffect, useState } from 'react';
import Code from 'site/App/Code/Code';
import type { ComponentDocs } from 'site/types';

import {
  Avatar,
  Badge,
  Box,
  Button,
  ButtonIcon,
  Card,
  Column,
  Columns,
  Divider,
  Heading,
  Inline,
  List,
  Rating,
  Skeleton,
  Stack,
  Strong,
  Text,
  TextLink,
} from '../';
import { Placeholder } from '../../playroom/components';
import {
  IconBookmark,
  IconLanguage,
  IconLocation,
  IconMoney,
  IconTag,
} from '../icons';
import { dataAttributeDocs } from '../private/dataAttribute.docs';

import { CoverageRecipe, coveragePlayroom } from './Skeleton.coverage';

import { animationDelayValueInMs } from './Skeleton.css';

const jobCardLoaded = source(
  <Stack space="large">
    <Columns space="small">
      <Column>
        <Stack space="small">
          <Badge tone="positive">New</Badge>
          <Heading level="4">Product Builder</Heading>
          <Inline space="small" alignY="center">
            <Text>Braid Design Pty Ltd</Text>
            <Rating rating={4.5} />
          </Inline>
        </Stack>
      </Column>
      <Column width="content">
        <Box width="touchable" height="touchable" overflow="hidden">
          <Placeholder height="100%" width="100%" label="Logo" />
        </Box>
      </Column>
    </Columns>
    <Stack space="small">
      <Text tone="secondary" icon={<IconLocation />}>
        Melbourne
      </Text>
      <Text tone="secondary" icon={<IconTag />}>
        Information Technology
      </Text>
      <Text tone="secondary" icon={<IconMoney />}>
        150k+
      </Text>
    </Stack>
    <Text>
      Long description of card details providing more information about the
      role, the team, and what the day to day looks like.
    </Text>
    <Columns space="small" alignY="center">
      <Column>
        <Text tone="secondary" size="small">
          2d ago
        </Text>
      </Column>
      <Column width="content">
        <ButtonIcon
          variant="transparent"
          size="large"
          icon={<IconBookmark />}
          label="Save job"
        />
      </Column>
    </Columns>
  </Stack>,
);

const JobCardRecipe = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setIsLoading((loading) => !loading);
    }, 2500);

    return () => clearInterval(id);
  }, []);

  return (
    <Skeleton loading={isLoading} aria-label="Loading job">
      <Card>{jobCardLoaded.value}</Card>
    </Skeleton>
  );
};

const docs: ComponentDocs = {
  category: 'Content',
  description: (
    <Text>
      Wrap existing Braid UI in <Strong>Skeleton</Strong> while a region is
      loading. Wired components paint a matching bone from their own props. For
      a custom rectangle, set <Strong>background=&quot;shimmer&quot;</Strong> on
      a <TextLink href="/components/Box">Box</TextLink>.
    </Text>
  ),
  Example: () =>
    source(
      <Skeleton loading aria-label="Loading">
        <Stack space="small">
          <Heading level="4">Lorem ipsum dolor</Heading>
          <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            dignissim.
          </Text>
          <Inline space="small">
            <Button>Apply</Button>
          </Inline>
        </Stack>
      </Skeleton>,
    ),
  accessibility: (
    <Stack space="large">
      <Text>
        Put an <Strong>aria-label</Strong> on the Skeleton wrapper so the region
        is announced once as a polite status. Wired leaves are hidden from
        assistive technologies while loading.
      </Text>
      <Code playroom={false}>
        {
          source(
            <Skeleton loading aria-label="Loading job">
              <Heading level="4">Product Builder</Heading>
              <Text>Melbourne</Text>
            </Skeleton>,
          ).code
        }
      </Code>
      <Text tone="promote" id="translations">
        <IconLanguage title="Translation hint" titleId="translations" /> The{' '}
        announced message can be customised by providing the{' '}
        <Strong>aria-label</Strong> prop.
      </Text>
    </Stack>
  ),
  alternatives: [
    {
      name: 'Loader',
      description:
        'For a compact spinner on small, simple, or short in-place waits.',
    },
    {
      name: 'Button',
      description:
        'For an in-place spinner on a control that is already on screen.',
    },
  ],
  additional: [
    {
      label: 'Wrapper',
      description: (
        <Text>
          Set <Strong>loading</Strong> on <Strong>Skeleton</Strong> to paint
          wired children — currently{' '}
          <TextLink href="/components/Avatar">Avatar</TextLink>,{' '}
          <TextLink href="/components/Text">Text</TextLink>,{' '}
          <TextLink href="/components/Heading">Heading</TextLink>,{' '}
          <TextLink href="/components/Button">Button</TextLink>,{' '}
          <TextLink href="/components/Badge">Badge</TextLink>,{' '}
          <TextLink href="/components/Rating">Rating</TextLink> and{' '}
          <TextLink href="/components/List">List</TextLink> — using the same
          shimmer. Nested <Strong>Skeleton loading={`{false}`}</Strong> turns
          bones off for a region that has already arrived.
        </Text>
      ),
      Example: () =>
        source(
          <Skeleton loading>
            <Stack space="small">
              <Badge>New</Badge>
              <Heading level="4">Senior Product Builder</Heading>
              <Text>Melbourne VIC, Australia</Text>
              <Avatar name="Alex Example" />
              <Rating rating={4.5} />
              <Inline space="small">
                <Button>Apply</Button>
              </Inline>
            </Stack>
          </Skeleton>,
        ),
    },
    {
      label: 'Empty content',
      description: (
        <Text>
          When a wrapped <TextLink href="/components/Heading">Heading</TextLink>{' '}
          or <TextLink href="/components/Text">Text</TextLink> has no copy yet,
          it still paints a default bar at that size. An empty{' '}
          <TextLink href="/components/List">List</TextLink> paints three rows.
          Use optional chaining so the tree still mounts, e.g.{' '}
          <Strong>{`{data?.title}`}</Strong>.
        </Text>
      ),
      Example: () => {
        const data: {
          heading?: string;
          description?: string;
          items?: string[];
        } = {};

        return source(
          <Skeleton loading>
            <Stack space="small">
              <Heading level="4">{data?.heading}</Heading>
              <Text>{data?.description}</Text>
              <List>
                {(data.items ?? []).map((item) => (
                  <Text key={item}>{item}</Text>
                ))}
              </List>
            </Stack>
          </Skeleton>,
        );
      },
    },
    {
      label: 'Custom box',
      description: (
        <Text>
          When wrapping real UI is not enough, set{' '}
          <Strong>background=&quot;shimmer&quot;</Strong> on a{' '}
          <TextLink href="/components/Box">Box</TextLink> and set width, height
          and radius yourself — for example an image slot.
        </Text>
      ),
      Example: () =>
        source(
          <Box
            background="shimmer"
            borderRadius="standard"
            style={{ height: 80 }}
          />,
        ),
    },
    {
      label: 'Button',
      description: (
        <Text>
          Wrap a <TextLink href="/components/Button">Button</TextLink> to paint
          a bone at the same size. Once the control is on screen and waiting on
          an action, use the Button <Strong>loading</Strong> spinner instead.
        </Text>
      ),
      Example: () =>
        source(
          <Skeleton loading>
            <Stack space="medium">
              <Inline space="small">
                <Button>Apply</Button>
              </Inline>
              <Inline space="small">
                <Button size="small">Apply</Button>
              </Inline>
            </Stack>
          </Skeleton>,
        ),
    },
    {
      label: 'Delayed visibility',
      description: (
        <>
          <Text>
            If content loads quickly, users are likely to see a quick flash of
            the placeholder. In order to reduce this visual noise, you can opt
            to delay the visibility of the skeleton by {animationDelayValueInMs}
            ms via the <Strong>delayVisibility</Strong> prop.
          </Text>
          <Text>
            Apply it to the wrapper. A shimmer is shown by default, and stays
            static when the user prefers reduced motion.
          </Text>
        </>
      ),
      Example: ({ setDefaultState, getState, setState }) =>
        source(
          <>
            {setDefaultState('counter', 0)}
            <Stack space="large">
              <Skeleton
                key={getState('counter')}
                delayVisibility
                aria-label="Loading"
              >
                <Stack space="medium">
                  <Heading level="3">Product Builder</Heading>
                  <Text>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  </Text>
                </Stack>
              </Skeleton>
              <Divider />
              <Inline space="medium">
                <Button
                  onClick={() => setState('counter', getState('counter') + 1)}
                >
                  Replay
                </Button>
              </Inline>
            </Stack>
          </>,
        ),
    },
    {
      label: 'Composing a region',
      description: (
        <Text>
          Wrap the loaded layout in{' '}
          <TextLink href="/components/Skeleton">Skeleton</TextLink>. Match the
          spacing and hierarchy of{' '}
          <TextLink href="/components/Stack">Stack</TextLink>,{' '}
          <TextLink href="/components/Card">Card</TextLink> and{' '}
          <TextLink href="/components/Inline">Inline</TextLink>. If a request
          fails, replace the skeleton with an inline error rather than leaving
          it on screen.
        </Text>
      ),
      Example: () =>
        source(
          <Skeleton loading aria-label="Loading">
            <Stack space="medium">
              <Heading level="2">Product Builder</Heading>
              <Text>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </Text>
              <Inline space="small">
                <Button>Apply</Button>
              </Inline>
            </Stack>
          </Skeleton>,
        ),
    },
    {
      label: 'Recipes',
      description: (
        <>
          <Text>
            This card follows the{' '}
            <TextLink href="/examples/job-summary">Job Summary</TextLink>{' '}
            example, with a skeleton in each slot. Widths can be approximate;
            heading level, text size and spacing should match so the layout
            holds when content arrives.
          </Text>
          <Text>
            Controls that are already on screen, such as the save action, can
            stay in place. The preview loops between loading and content.
          </Text>
        </>
      ),
      Example: () => ({
        code: `<Skeleton loading aria-label="Loading job">
  <Card>
    ${jobCardLoaded.code.replace(/\n/g, '\n    ')}
  </Card>
</Skeleton>
`,
        value: <JobCardRecipe />,
      }),
    },
    {
      label: 'Coverage',
      description: (
        <Text>
          A proof of concept of in-flow components swapping to content. Where
          there is no Skeleton type, space is held with a rectangle over the
          real control. Overlays such as{' '}
          <TextLink href="/components/Dialog">Dialog</TextLink> and{' '}
          <TextLink href="/components/Drawer">Drawer</TextLink> show a
          placeholder for the trigger. The preview loops; Playroom shows a small
          sample.
        </Text>
      ),
      Example: () => ({
        code: coveragePlayroom.code,
        value: <CoverageRecipe />,
      }),
    },
    {
      label: 'When to use',
      description: (
        <Stack space="xlarge">
          <Stack space="large">
            <Text>Use a Skeleton:</Text>
            <List space="large">
              <Text>
                when the loaded UI is structured (cards, lists, forms, profiles)
                and a shift would be noticeable
              </Text>
              <Text>
                to hold space for content that is not yet on screen, including
                buttons that have not rendered.
              </Text>
            </List>
          </Stack>
          <Stack space="large">
            <Text>Don&rsquo;t use a Skeleton:</Text>
            <List space="large">
              <Text>
                for a compact, in-context wait (use a{' '}
                <TextLink href="/components/Loader">Loader</TextLink> instead)
              </Text>
              <Text>
                on a control that is already on screen (use the Button{' '}
                <Strong>loading</Strong> prop instead)
              </Text>
              <Text>
                after a request has failed (show an inline error and retry
                instead).
              </Text>
            </List>
          </Stack>
        </Stack>
      ),
    },
    dataAttributeDocs({
      code: `
        <Skeleton
          data={{ testid: 'skeleton-1' }}
          // => data-testid="skeleton-1"
        >
          <Text>Hello</Text>
        </Skeleton>
      `,
      supportsNativeSyntax: false,
    }),
  ],
};

export default docs;
