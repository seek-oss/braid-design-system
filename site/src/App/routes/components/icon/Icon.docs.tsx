import source from '@braid-design-system/source.macro';
import {
  Inline,
  Box,
  Text,
  Stack,
  Heading,
  Strong,
  TextLink,
  Notice,
  IconTag,
  Tiles,
  IconImage,
  IconCaution,
  IconFilter,
  IconDate,
  IconDelete,
  IconArrow,
  IconSettings,
  IconPeople,
  IconMinus,
  List,
  IconRenderer,
} from 'braid-design-system';
import { iconScaleIncrease } from 'braid-src/lib/hooks/useIcon/icon.css';
import { PlayroomStateProvider } from 'braid-src/lib/playroom/playroomState';

import type { ComponentDocs } from '../../../../types';
import { DocExample } from '../../../DocNavigation/DocExample';
import { iconographyPath } from '../../foundations/iconDocs';

const docs: ComponentDocs = {
  category: 'Content',
  description: (
    <Text>
      Braid exports each icon as an individual named component (for example,{' '}
      <Strong>IconTag</Strong> or <Strong>IconChevron</Strong>) sharing the
      common API documented below. To find an icon or check icon-specific props
      such as <Strong>direction</Strong> or <Strong>active</Strong>,{' '}
      <TextLink href={iconographyPath}>
        browse the full set in Iconography
      </TextLink>
      .
    </Text>
  ),
  Example: () =>
    source(
      <Heading level="2">
        <Inline space="medium" align="center">
          <IconImage />
          <IconCaution />
          <IconFilter />
          <IconDate />
          <IconDelete />
          <IconArrow />
          <IconSettings />
          <IconPeople />
        </Inline>
      </Heading>,
    ),
  accessibility: (
    <>
      <Text>
        Follows the{' '}
        <TextLink href="https://www.w3.org/TR/wai-aria-1.2/#img">img</TextLink>{' '}
        role when a <Strong>title</Strong> is provided. As a result this applies
        the following:
      </Text>
      <List>
        <Text>
          Applies the <Strong>img</Strong> role to the svg element,
        </Text>
        <Text>
          Adds the provided title to a <Strong>title</Strong> element inside the
          svg element,
        </Text>
        <Text>
          Associates the title element with the svg via <Strong>id</Strong>{' '}
          using <Strong>aria-labelledby</Strong>.
        </Text>
      </List>
      <Text>
        If not being used as an image, the icon will be deemed as{' '}
        <Strong>decorative</Strong> and hidden from assistive technologies by
        applying the <Strong>aria-hidden</Strong> attribute.
      </Text>
      <PlayroomStateProvider>
        <DocExample
          Example={() =>
            source(
              <Tiles space="large" columns={2}>
                <Stack space="medium">
                  <Text size="xsmall" tone="secondary">
                    DECORATIVE (i.e. hidden, will not be read)
                  </Text>
                  <IconTag size="large" />
                </Stack>
                <Stack space="medium">
                  <Text size="xsmall" tone="secondary">
                    IMAGE (i.e. Read as “Classification”)
                  </Text>
                  <IconTag
                    title="Classification"
                    titleId="iconId"
                    size="large"
                  />
                </Stack>
              </Tiles>,
            )
          }
        />
      </PlayroomStateProvider>
    </>
  ),
  alternatives: [],
  docSections: {
    appearance: [
      {
        label: 'Inline sizing',
        description: (
          <>
            <Text>
              For sizing relative to accompanying text. When using an icon
              within a <TextLink href="/components/Text">Text</TextLink> or{' '}
              <TextLink href="/components/Heading">Heading</TextLink> component,
              it will scale in size accordingly.
            </Text>
            <Text>
              In this form, icons are scaled to {(iconScaleIncrease + 1) * 100}%
              of the text size and are bled into the surrounding layout — not
              introducing any additional whitespace.
            </Text>
            <Notice>
              <Text>
                The <Strong>size</Strong> prop cannot be used, as the size is
                determined by the parent typography component.
              </Text>
            </Notice>
          </>
        ),
        Example: () =>
          source(
            <Stack space="large">
              <Text size="xsmall" icon={<IconTag />}>
                Text size xsmall with an icon
              </Text>
              <Text size="small" icon={<IconTag />}>
                Text size small with an icon
              </Text>
              <Text size="standard" icon={<IconTag />}>
                Text size standard with an icon
              </Text>
              <Text size="large" icon={<IconTag />}>
                Text size large with an icon
              </Text>
              <Heading level="4" icon={<IconTag />}>
                Heading level 4 with an icon
              </Heading>
              <Heading level="3" icon={<IconTag />}>
                Heading level 3 with an icon
              </Heading>
              <Heading level="2" icon={<IconTag />}>
                Heading level 2 with an icon
              </Heading>
              <Heading level="1" icon={<IconTag />}>
                Heading level 1 with an icon
              </Heading>
            </Stack>,
          ),
      },
      {
        label: 'Block sizing',
        description: (
          <>
            <Text>
              For sizing relative to text line heights. The{' '}
              <Strong>size</Strong> prop can be used to choose from line heights
              as per the{' '}
              <TextLink href="/components/Text">text size scale</TextLink>.
            </Text>
            <Notice>
              <Text>
                As this scale is only for use outside of typographic components,
                its utility is limited.
              </Text>
            </Notice>
          </>
        ),
        Example: () =>
          source(
            <Tiles space="large" columns={4}>
              <Stack space="small">
                <Text size="xsmall" tone="secondary">
                  XSMALL
                </Text>
                <IconTag size="xsmall" />
              </Stack>
              <Stack space="small">
                <Text size="xsmall" tone="secondary">
                  SMALL
                </Text>
                <IconTag size="small" />
              </Stack>
              <Stack space="small">
                <Text size="xsmall" tone="secondary">
                  STANDARD
                </Text>
                <IconTag size="standard" />
              </Stack>
              <Stack space="small">
                <Text size="xsmall" tone="secondary">
                  LARGE
                </Text>
                <IconTag size="large" />
              </Stack>
            </Tiles>,
          ),
      },
      {
        label: 'Fill sizing',
        description: (
          <Text>
            For bespoke sizing, the <Strong>size</Strong> prop can be set to{' '}
            <Strong>fill</Strong>, allowing the icon to grow to the size of its
            container.
          </Text>
        ),
        Example: () =>
          source(
            <Stack space="small">
              <Text size="xsmall" tone="secondary">
                INSIDE A 100x100 CONTAINER
              </Text>
              <Box style={{ height: 100, width: 100 }}>
                <IconTag size="fill" />
              </Box>
            </Stack>,
          ),
      },
      {
        label: 'Tones',
        description: (
          <>
            <Text>
              The foreground colour of icons can be set by applying the correct{' '}
              <Strong>tone</Strong>. When placed inside of a{' '}
              <TextLink href="/components/Text#tones">Text</TextLink> component,
              icons will inherit its tone.
            </Text>
            <Text>
              Additionally, an icon can have an explicit <Strong>tone</Strong>{' '}
              specified to override the inherited colour.
            </Text>
          </>
        ),
        Example: () =>
          source(
            <Tiles space="small" columns={2}>
              <Stack space="medium">
                <Text size="xsmall" tone="secondary">
                  INHERITED TONES
                </Text>

                <Text icon={<IconTag />}>Neutral</Text>
                <Text tone="secondary" icon={<IconTag />}>
                  Secondary
                </Text>
                <Text tone="critical" icon={<IconTag />}>
                  Critical
                </Text>
                <Text tone="caution" icon={<IconTag />}>
                  Caution
                </Text>
                <Text tone="positive" icon={<IconTag />}>
                  Positive
                </Text>
                <Text tone="info" icon={<IconTag />}>
                  Info
                </Text>
                <Text tone="promote" icon={<IconTag />}>
                  Promote
                </Text>
                <Text tone="formAccent" icon={<IconTag />}>
                  FormAccent
                </Text>
                <Text tone="brandAccent" icon={<IconTag />}>
                  BrandAccent
                </Text>
              </Stack>

              <Stack space="medium">
                <Text size="xsmall" tone="secondary">
                  EXPLICIT TONE
                </Text>

                <Text icon={<IconTag tone="brandAccent" />}>
                  Neutral with brandAccent icon
                </Text>
              </Stack>
            </Tiles>,
          ),
      },
      {
        label: 'Using custom icons',
        description: (
          <>
            <Text>
              Braid aims to provide an icon set that caters to the majority of
              use cases spanning across many products. However, there may be a
              need to have product-specific icons outside of the library. For
              this use case consumers can use the <Strong>IconRenderer</Strong>{' '}
              component.
            </Text>
            <Text>
              Uses the render prop pattern to provide the required classes to
              style and align a custom icon. To make the alignment of icons and
              typography as seamless as possible, IconRenderer supports{' '}
              <TextLink href="#inline-sizing">inline sizing</TextLink>. As a
              result, for inline sizing, it must be used inside either a{' '}
              <TextLink href="/components/Text">Text</TextLink> or{' '}
              <TextLink href="/components/Heading">Heading</TextLink> component.
              It can also be passed to the <Strong>icon</Strong> slot of{' '}
              <TextLink href="/components/ButtonIcon">ButtonIcon</TextLink>.
            </Text>
            <Text>
              For example, here is a custom circle alongside a Heading:
            </Text>
          </>
        ),
        Example: () =>
          source(
            <Heading level="1">
              <IconRenderer>
                {({ className }) => (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className={className}
                  >
                    <circle cx="12" cy="12" r="10" />
                  </svg>
                )}
              </IconRenderer>{' '}
              Heading
            </Heading>,
          ),
      },
      {
        label: 'Custom icon colour',
        description: (
          <>
            <Text>
              The Braid icon set is designed using only a single colour (black),
              and then configured to adopt the colour of either their parent
              component or the specified <TextLink href="#tones">tone</TextLink>{' '}
              prop.
            </Text>
            <Text>
              If the custom icon should inherit its colour, this can be done
              using the{' '}
              <TextLink href="https://developer.mozilla.org/en-US/docs/Web/CSS/color_value#currentcolor_keyword">
                currentColor
              </TextLink>{' '}
              value. A <TextLink href="#tones">tone</TextLink> may also be
              provided explicitly when the icon is required to deviate from the
              parent text.
            </Text>
          </>
        ),
        Example: () =>
          source(
            <Stack space="large">
              <Stack space="medium">
                <Text size="xsmall" tone="secondary">
                  INHERITED COLOUR (fill=&ldquo;currentColor&rdquo;)
                </Text>
                <Text
                  size="large"
                  tone="brandAccent"
                  icon={
                    <IconRenderer>
                      {({ className }) => (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          className={className}
                          fill="currentColor"
                        >
                          <circle cx="12" cy="12" r="10" />
                        </svg>
                      )}
                    </IconRenderer>
                  }
                >
                  Text
                </Text>
              </Stack>
              <Stack space="medium">
                <Text size="xsmall" tone="secondary">
                  EXPLICIT TONE
                </Text>
                <Text
                  size="large"
                  icon={
                    <IconRenderer tone="brandAccent">
                      {({ className }) => (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          className={className}
                          fill="currentColor"
                        >
                          <circle cx="12" cy="12" r="10" />
                        </svg>
                      )}
                    </IconRenderer>
                  }
                >
                  Text
                </Text>
              </Stack>
            </Stack>,
          ),
      },
    ],
    layout: [
      {
        label: 'Vertical alignment',
        description: (
          <Text>
            The position of an icon may require adjustment based on the
            characters it neighbours. By default, icons are optimized to sit
            alongside capital letters. If required, the <Strong>alignY</Strong>{' '}
            prop can be set to <Strong>lowercase</Strong> — typically for use in
            the middle or at the end of a sentence.
          </Text>
        ),
        Example: () =>
          source(
            <Stack space="large">
              <Text size="xsmall" tone="secondary">
                ALIGNMENT OF THE MINUS ICON
              </Text>
              <Stack space="medium">
                <Text>
                  <IconMinus alignY="uppercase" /> Uppercase alignment
                </Text>
                <Text>
                  Lowercase alignment <IconMinus alignY="lowercase" />
                </Text>
              </Stack>
            </Stack>,
          ),
      },
    ],
  },
};

export default docs;
