import source, { type Source } from '@braid-design-system/source.macro';
import { useEffect, useState, type ReactElement } from 'react';

import {
  Accordion,
  AccordionItem,
  Actions,
  Alert,
  Autosuggest,
  Avatar,
  Badge,
  Bleed,
  Box,
  Button,
  ButtonIcon,
  ButtonLink,
  Card,
  Checkbox,
  Column,
  Columns,
  Disclosure,
  Dropdown,
  FieldLabel,
  FieldMessage,
  Heading,
  Hidden,
  Inline,
  List,
  MonthPicker,
  Notice,
  Pagination,
  PasswordField,
  RadioGroup,
  RadioItem,
  Rating,
  Secondary,
  Skeleton,
  Stack,
  Step,
  Stepper,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  Tabs,
  TabsProvider,
  Tag,
  Text,
  TextDropdown,
  TextField,
  TextLink,
  TextLinkButton,
  Textarea,
  Tiles,
  Toggle,
  TooltipRenderer,
} from '../';
import { IconBookmark, IconHelp, IconInfo } from '../icons';

interface CoverageRow {
  name: string;
  example: Source<ReactElement>;
  /** For components that Skeleton doesn't replace on its own. */
  loading?: Source<ReactElement>;
}

const coverageRows: CoverageRow[] = [
  {
    name: 'Accordion',
    example: source(
      <Accordion>
        <AccordionItem label="First item">
          <Text>Content</Text>
        </AccordionItem>
        <AccordionItem label="Second item">
          <Text>Content</Text>
        </AccordionItem>
        <AccordionItem label="Third item">
          <Text>Content</Text>
        </AccordionItem>
      </Accordion>,
    ),
  },
  {
    name: 'Actions',
    example: source(
      <Actions>
        <Button>Save</Button>
        <Button variant="transparent">Cancel</Button>
      </Actions>,
    ),
  },
  {
    name: 'Alert',
    loading: source(
      <Box
        background="infoLight"
        borderRadius="large"
        paddingX="gutter"
        paddingY="medium"
      >
        <Columns space="small" alignY="center">
          <Column width="content">
            <Box
              background="shimmer"
              borderRadius="small"
              style={{ height: 24.5, width: 24.5 }}
            />
          </Column>
          <Column>
            <Skeleton loading>
              <Text>Short message</Text>
            </Skeleton>
          </Column>
        </Columns>
      </Box>,
    ),
    example: source(
      <Alert>
        <Text>Short message</Text>
      </Alert>,
    ),
  },
  {
    name: 'Autosuggest',
    loading: source(
      <Stack space="small">
        <Skeleton loading>
          <FieldLabel htmlFor={false} label="Label" />
        </Skeleton>
        <Box background="shimmer" borderRadius="standard" height="touchable" />
      </Stack>,
    ),
    example: source(
      <Autosuggest
        label="Label"
        value={{ text: 'Value' }}
        onChange={() => {}}
        onClear={() => {}}
        suggestions={[]}
      />,
    ),
  },
  {
    name: 'Avatar',
    example: source(<Avatar name="Jane Example" />),
  },
  {
    name: 'Badge',
    example: source(<Badge tone="positive">New</Badge>),
  },
  {
    name: 'Button',
    example: source(<Button>Action</Button>),
  },
  {
    name: 'ButtonIcon',
    loading: source(
      <Box
        background="shimmer"
        borderRadius="full"
        style={{ height: 40, width: 40 }}
      />,
    ),
    example: source(<ButtonIcon icon={<IconBookmark />} label="Save" />),
  },
  {
    name: 'ButtonLink',
    loading: source(
      <Skeleton loading>
        <Button>Action</Button>
      </Skeleton>,
    ),
    example: source(<ButtonLink href="#">Action</ButtonLink>),
  },
  {
    name: 'Card',
    example: source(
      <Card>
        <Text>Card body</Text>
      </Card>,
    ),
  },
  {
    name: 'Checkbox',
    loading: source(
      <Columns space="xsmall" alignY="center">
        <Column width="content">
          <Box
            background="shimmer"
            borderRadius="standard"
            style={{ height: 24, width: 24 }}
          />
        </Column>
        <Column>
          <Skeleton loading>
            <Text>Label</Text>
          </Skeleton>
        </Column>
      </Columns>,
    ),
    example: source(
      <Checkbox checked={false} onChange={() => {}} label="Label" />,
    ),
  },
  {
    name: 'Disclosure',
    example: source(
      <Disclosure
        expandLabel="Show more"
        collapseLabel="Show less"
        id="coverage-disclosure"
      >
        <Text>Content</Text>
      </Disclosure>,
    ),
  },
  {
    name: 'Dropdown',
    loading: source(
      <Stack space="small">
        <Skeleton loading>
          <FieldLabel htmlFor={false} label="Label" />
        </Skeleton>
        <Box background="shimmer" borderRadius="standard" height="touchable" />
      </Stack>,
    ),
    example: source(
      <Dropdown label="Label" onChange={() => {}} value="One">
        <option>One</option>
        <option>Two</option>
      </Dropdown>,
    ),
  },
  {
    name: 'FieldLabel',
    example: source(<FieldLabel htmlFor={false} label="Label" />),
  },
  {
    name: 'FieldMessage',
    example: source(
      <FieldMessage id="coverage-field-message" message="Hint" />,
    ),
  },
  {
    name: 'Heading',
    example: source(<Heading level="4">Heading</Heading>),
  },
  {
    name: 'Inline',
    example: source(
      <Inline space="small">
        <Text>One</Text>
        <Text>Two</Text>
      </Inline>,
    ),
  },
  {
    name: 'List',
    example: source(
      <List>
        <Text>One</Text>
        <Text>Two</Text>
      </List>,
    ),
  },
  {
    name: 'MonthPicker',
    loading: source(
      <Stack space="small">
        <Skeleton loading>
          <FieldLabel htmlFor={false} label="Label" />
        </Skeleton>
        <Columns space="xsmall">
          <Column>
            <Box
              background="shimmer"
              borderRadius="standard"
              height="touchable"
            />
          </Column>
          <Column>
            <Box
              background="shimmer"
              borderRadius="standard"
              height="touchable"
            />
          </Column>
        </Columns>
      </Stack>,
    ),
    example: source(
      <MonthPicker
        label="Label"
        onChange={() => {}}
        value={{ month: 1, year: 2026 }}
      />,
    ),
  },
  {
    name: 'Notice',
    loading: source(
      <Skeleton loading>
        <Text icon={<IconInfo />}>Short message</Text>
      </Skeleton>,
    ),
    example: source(
      <Notice>
        <Text>Short message</Text>
      </Notice>,
    ),
  },
  {
    name: 'Pagination',
    example: source(
      <Pagination
        page={1}
        total={5}
        label="Pagination"
        linkProps={() => ({
          href: '#',
          onClick: (event) => event.preventDefault(),
        })}
      />,
    ),
  },
  {
    name: 'PasswordField',
    loading: source(
      <Stack space="small">
        <Skeleton loading>
          <FieldLabel htmlFor={false} label="Label" />
        </Skeleton>
        <Box background="shimmer" borderRadius="standard" height="touchable" />
      </Stack>,
    ),
    example: source(
      <PasswordField label="Label" onChange={() => {}} value="Value" />,
    ),
  },
  {
    name: 'RadioGroup',
    loading: source(
      <Stack space="small">
        <Skeleton loading>
          <FieldLabel htmlFor={false} label="Label" />
        </Skeleton>
        <Columns space="xsmall" alignY="center">
          <Column width="content">
            <Box
              background="shimmer"
              borderRadius="full"
              style={{ height: 24, width: 24 }}
            />
          </Column>
          <Column>
            <Skeleton loading>
              <Text>One</Text>
            </Skeleton>
          </Column>
        </Columns>
        <Columns space="xsmall" alignY="center">
          <Column width="content">
            <Box
              background="shimmer"
              borderRadius="full"
              style={{ height: 24, width: 24 }}
            />
          </Column>
          <Column>
            <Skeleton loading>
              <Text>Two</Text>
            </Skeleton>
          </Column>
        </Columns>
      </Stack>,
    ),
    example: source(
      <RadioGroup value="1" onChange={() => {}} label="Label">
        <RadioItem label="One" value="1" />
        <RadioItem label="Two" value="2" />
      </RadioGroup>,
    ),
  },
  {
    name: 'Rating',
    example: source(<Rating rating={4.5} />),
  },
  {
    name: 'Secondary',
    example: source(
      <Text>
        Primary <Secondary>secondary</Secondary>
      </Text>,
    ),
  },
  {
    name: 'Stepper',
    loading: source(
      <Box>
        <Hidden above="mobile">
          <Stack space="medium">
            <Box display="flex" alignItems="center">
              <Box
                background="shimmer"
                borderRadius="full"
                flexShrink={0}
                style={{ height: 20, width: 20 }}
              />
              <Box
                background="shimmer"
                flexGrow={1}
                marginX="xxsmall"
                style={{ height: 2 }}
              />
              <Box
                background="shimmer"
                borderRadius="full"
                flexShrink={0}
                style={{ height: 20, width: 20 }}
              />
              <Box
                background="shimmer"
                flexGrow={1}
                marginX="xxsmall"
                style={{ height: 2 }}
              />
              <Box
                background="shimmer"
                borderRadius="full"
                flexShrink={0}
                style={{ height: 20, width: 20 }}
              />
            </Box>
            <Skeleton loading>
              <Text>Two</Text>
            </Skeleton>
          </Stack>
        </Hidden>
        <Hidden below="tablet">
          <Tiles columns={3} space="none">
            {['One', 'Two', 'Three'].map((step, index) => (
              <Box key={step} position="relative">
                {index > 0 ? (
                  <Box
                    position="absolute"
                    background="shimmer"
                    style={{
                      height: 2,
                      top: 9,
                      left: 'calc(-50% + 14px)',
                      right: 'calc(50% + 14px)',
                    }}
                  />
                ) : null}
                <Stack space="medium" align="center">
                  <Box
                    background="shimmer"
                    borderRadius="full"
                    flexShrink={0}
                    style={{ height: 20, width: 20 }}
                  />
                  <Skeleton loading>
                    <Text>{step}</Text>
                  </Skeleton>
                </Stack>
              </Box>
            ))}
          </Tiles>
        </Hidden>
      </Box>,
    ),
    example: source(
      <Stepper label="Steps" progress={2}>
        <Step>One</Step>
        <Step>Two</Step>
        <Step>Three</Step>
      </Stepper>,
    ),
  },
  {
    name: 'Table',
    example: source(
      <Table label="Coverage">
        <TableHeader>
          <TableRow>
            <TableHeaderCell>
              <Text>Name</Text>
            </TableHeaderCell>
            <TableHeaderCell>
              <Text>Role</Text>
            </TableHeaderCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              <Text>Alex</Text>
            </TableCell>
            <TableCell>
              <Text>Design</Text>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    ),
  },
  {
    name: 'Tabs',
    example: source(
      <TabsProvider>
        <Tabs label="Coverage tabs">
          <Tab>First</Tab>
          <Tab>Second</Tab>
        </Tabs>
      </TabsProvider>,
    ),
  },
  {
    name: 'Tag',
    example: source(<Tag>Tag</Tag>),
  },
  {
    name: 'Text',
    example: source(
      <Text>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>,
    ),
  },
  {
    name: 'Textarea',
    loading: source(
      <Stack space="small">
        <Skeleton loading>
          <FieldLabel htmlFor={false} label="Label" />
        </Skeleton>
        <Box
          background="shimmer"
          borderRadius="standard"
          style={{ height: 97 }}
        />
      </Stack>,
    ),
    example: source(
      <Textarea label="Label" onChange={() => {}} value="Value" />,
    ),
  },
  {
    name: 'TextDropdown',
    example: source(
      <Text>
        <TextDropdown
          label="Options"
          value="One"
          onChange={() => {}}
          options={['One', 'Two']}
        />
      </Text>,
    ),
  },
  {
    name: 'TextField',
    loading: source(
      <Stack space="small">
        <Skeleton loading>
          <FieldLabel htmlFor={false} label="Label" />
        </Skeleton>
        <Box background="shimmer" borderRadius="standard" height="touchable" />
      </Stack>,
    ),
    example: source(
      <TextField label="Label" onChange={() => {}} value="Value" />,
    ),
  },
  {
    name: 'TextLink',
    example: source(
      <Text>
        <TextLink href="#">Text link</TextLink>
      </Text>,
    ),
  },
  {
    name: 'TextLinkButton',
    example: source(
      <Text>
        <TextLinkButton>Text button</TextLinkButton>
      </Text>,
    ),
  },
  {
    name: 'Tiles',
    example: source(
      <Tiles columns={2} space="small">
        <Text>One</Text>
        <Text>Two</Text>
      </Tiles>,
    ),
  },
  {
    name: 'Toggle',
    loading: source(
      <Columns space="xsmall" alignY="center">
        <Column width="content">
          <Bleed vertical="xsmall">
            <Box
              background="shimmer"
              borderRadius="full"
              style={{ height: 24, width: 38 }}
            />
          </Bleed>
        </Column>
        <Column>
          <Skeleton loading>
            <Text>On</Text>
          </Skeleton>
        </Column>
      </Columns>,
    ),
    example: source(<Toggle on={false} onChange={() => {}} label="On" />),
  },
  {
    name: 'TooltipRenderer',
    loading: source(
      <Box
        background="shimmer"
        borderRadius="full"
        style={{ height: 24.5, width: 24.5 }}
      />,
    ),
    example: source(
      <TooltipRenderer tooltip={<Text>Hint</Text>}>
        {({ triggerProps }) => (
          <Box aria-label="Help" {...triggerProps}>
            <IconHelp />
          </Box>
        )}
      </TooltipRenderer>,
    ),
  },
];

export const CoverageRecipe = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      setIsLoading((loading) => !loading);
    }, 2500);

    return () => clearInterval(id);
  }, []);

  const renderRow = ({ example, loading }: CoverageRow) => {
    if (!isLoading) {
      return example.value;
    }

    return loading?.value ?? <Skeleton loading>{example.value}</Skeleton>;
  };

  return (
    <Box aria-busy={isLoading}>
      <Stack space="xlarge">
        {coverageRows.map((row) => (
          <Stack key={row.name} space="xsmall">
            <Text size="xsmall" tone="secondary">
              {row.name}
            </Text>
            {renderRow(row)}
          </Stack>
        ))}
      </Stack>
    </Box>
  );
};

const indent = (code: string) => code.replace(/^(?=.)/gm, '  ');

const wrap = (openingTag: string, children: string, closingTag: string) =>
  [openingTag, indent(children), closingTag].join('\n');

// Generated from the same rows as the preview, so the two can't drift apart.
export const coverageCode = wrap(
  '<Stack space="xlarge">',
  coverageRows
    .map(({ name, example, loading }) =>
      wrap(
        '<Stack space="xsmall">',
        [
          wrap('<Text size="xsmall" tone="secondary">', name, '</Text>'),
          loading?.code ??
            wrap('<Skeleton loading>', example.code, '</Skeleton>'),
        ].join('\n'),
        '</Stack>',
      ),
    )
    .join('\n'),
  '</Stack>',
);
