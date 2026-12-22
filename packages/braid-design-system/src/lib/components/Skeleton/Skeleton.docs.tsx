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

import { CoverageRecipe, coverageCode } from './Skeleton.coverage';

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
      A placeholder that holds the shape of your content while it loads. Wrap
      your existing layout in a <Strong>Skeleton</Strong> and any supported
      components inside will be replaced with placeholders of the same size,
      preventing the page from shifting when the content arrives.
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
        Provide an <Strong>aria-label</Strong> to describe what is loading. This
        will be announced to screen reader users with a{' '}
        <TextLink href="https://www.w3.org/TR/wai-aria/#aria-live">
          polite
        </TextLink>{' '}
        level of importance, while the placeholders themselves are hidden from
        assistive technology.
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
        'For indicating a short wait, or when the layout of the content is not known.',
    },
    {
      name: 'Button',
      description:
        'For indicating progress on an action the user has just taken, using its loading state.',
    },
  ],
  additional: [
    {
      label: 'Supported components',
      description: (
        <>
          <Text>
            The following components are replaced with a placeholder when inside
            a Skeleton: <TextLink href="/components/Avatar">Avatar</TextLink>,{' '}
            <TextLink href="/components/Badge">Badge</TextLink>,{' '}
            <TextLink href="/components/Button">Button</TextLink>,{' '}
            <TextLink href="/components/Heading">Heading</TextLink>,{' '}
            <TextLink href="/components/List">List</TextLink>,{' '}
            <TextLink href="/components/Rating">Rating</TextLink> and{' '}
            <TextLink href="/components/Text">Text</TextLink>.
          </Text>
          <Text>
            For other components, only the text inside them is replaced. For
            example, a <TextLink href="/components/Checkbox">Checkbox</TextLink>{' '}
            will have a placeholder for its label, but the checkbox itself will
            still be visible.
          </Text>
          <Text>
            If part of the layout is ready before the rest, wrap it in another
            Skeleton with <Strong>loading</Strong> set to <Strong>false</Strong>{' '}
            to show its content.
          </Text>
        </>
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
      label: 'Content that is not available yet',
      description: (
        <>
          <Text>
            You don&rsquo;t need to provide sample content while you wait for
            data. An empty{' '}
            <TextLink href="/components/Heading">Heading</TextLink> or{' '}
            <TextLink href="/components/Text">Text</TextLink> will show a single
            line at the correct size, and an empty{' '}
            <TextLink href="/components/List">List</TextLink> will show three
            items.
          </Text>
          <Text>
            This means the same layout can be used before and after the data
            arrives, by using optional chaining for any missing values, e.g.{' '}
            <Strong>{`{data?.title}`}</Strong>.
          </Text>
        </>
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
      label: 'Custom placeholders',
      description: (
        <Text>
          For anything that isn&rsquo;t a supported component, such as an image,
          you can create your own placeholder by setting the{' '}
          <Strong>background</Strong> of a{' '}
          <TextLink href="/components/Box">Box</TextLink> to{' '}
          <Strong>shimmer</Strong>. Choose a size and border radius that matches
          the content it stands in for.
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
      label: 'Buttons',
      description: (
        <>
          <Text>
            A <TextLink href="/components/Button">Button</TextLink> inside a
            Skeleton is replaced with a placeholder of the same size, and
            can&rsquo;t be interacted with until loading is complete.
          </Text>
          <Text>
            If the button is already on screen and the user is waiting on its
            action, use the <Strong>loading</Strong> prop on Button instead.
          </Text>
        </>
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
            the placeholders. In order to reduce this visual noise, you can opt
            to delay the visibility of the skeleton by {animationDelayValueInMs}
            ms via the <Strong>delayVisibility</Strong> prop.
          </Text>
          <Text>
            For users who prefer reduced motion, the skeleton is shown straight
            away and is not animated.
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
      label: 'Designing the loading state',
      description: (
        <>
          <Text>
            Where possible, wrap the same layout you will show once the content
            has loaded. Keeping the heading levels, text sizes and spacing the
            same ensures that nothing moves when the content arrives. The length
            of the text only needs to be a rough match.
          </Text>
          <Text>
            If the content fails to load, replace the skeleton with an error
            message rather than leaving it on screen.
          </Text>
        </>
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
            This example is based on the{' '}
            <TextLink href="/examples/job-summary">Job Summary</TextLink>, and
            alternates between its loading and loaded states.
          </Text>
          <Text>
            Notice that the save button stays visible throughout. Controls that
            don&rsquo;t depend on the content being loaded can remain in place.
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
        <>
          <Text>
            A preview of how components could look while loading, alternating
            between their loading and loaded states. Components that
            aren&rsquo;t supported yet, such as form fields, use custom
            placeholders to match their shape.
          </Text>
          <Text>
            For{' '}
            <TextLink href="/components/TooltipRenderer">
              TooltipRenderer
            </TextLink>
            , only the element that opens the tooltip is shown. The code shows
            the loading state of each component.
          </Text>
        </>
      ),
      Example: () => ({
        code: coverageCode,
        value: <CoverageRecipe />,
      }),
    },
    {
      label: 'When to use',
      description: (
        <Stack space="xlarge">
          <Stack space="large">
            <Text>Use a Skeleton if your content:</Text>
            <List space="large">
              <Text>
                has a predictable layout, such as a card, list, form or profile
              </Text>
              <Text>would noticeably shift the page when it arrives.</Text>
            </List>
          </Stack>
          <Stack space="large">
            <Text>Don&rsquo;t use a Skeleton if:</Text>
            <List space="large">
              <Text>
                the wait is short or only affects a small area (use a{' '}
                <TextLink href="/components/Loader">Loader</TextLink> instead)
              </Text>
              <Text>
                the user is waiting on a button they have just clicked (use the{' '}
                <Strong>loading</Strong> prop on{' '}
                <TextLink href="/components/Button">Button</TextLink> instead)
              </Text>
              <Text>
                the content has failed to load (show an error message and a way
                to try again instead).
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
