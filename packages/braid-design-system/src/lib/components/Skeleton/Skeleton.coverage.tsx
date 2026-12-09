import source from '@braid-design-system/source.macro';
import { useEffect, useState, type ReactNode } from 'react';

import {
  Accordion,
  AccordionItem,
  Actions,
  Alert,
  Autosuggest,
  Avatar,
  Badge,
  Box,
  Button,
  ButtonIcon,
  ButtonLink,
  Card,
  Checkbox,
  Column,
  Columns,
  Disclosure,
  Divider,
  Dropdown,
  FieldLabel,
  FieldMessage,
  Heading,
  Inline,
  List,
  MenuItem,
  MenuRenderer,
  MonthPicker,
  Notice,
  Pagination,
  PasswordField,
  RadioGroup,
  RadioItem,
  Rating,
  Skeleton,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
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
import { IconBookmark, IconChevron, IconHelp } from '../icons';

import * as typographyStyles from '../../css/typography.css';

type CoverageRow = {
  name: string;
  loading: ReactNode;
  loaded: ReactNode;
};

const noop = () => {};

const Reserve = ({
  children,
  borderRadius = 'standard',
  block = false,
}: {
  children: ReactNode;
  borderRadius?: 'standard' | 'large' | 'full';
  block?: boolean;
}) => (
  <Box
    position="relative"
    display={block ? undefined : 'flex'}
    maxWidth={block ? undefined : 'content'}
  >
    <Box aria-hidden opacity={0} pointerEvents="none">
      {children}
    </Box>
    <Box
      position="absolute"
      inset={0}
      borderRadius={borderRadius}
      background="shimmer"
    />
  </Box>
);

const touchableBone = (
  <Box height="touchable" borderRadius="standard" background="shimmer" />
);

const fieldBone = (
  <Stack space="small">
    <Skeleton loading>
      <Text size="small">Label</Text>
    </Skeleton>
    {touchableBone}
  </Stack>
);

const PaginationPageBone = ({ current = false }: { current?: boolean }) =>
  current ? (
    <Reserve>
      <Box width="touchable" height="touchable" />
    </Reserve>
  ) : (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      width="touchable"
      height="touchable"
    >
      <Reserve>
        <Text baseline={false}>8</Text>
      </Reserve>
    </Box>
  );

const PaginationNavBone = ({ direction }: { direction: 'next' | 'prev' }) => {
  const isNext = direction === 'next';

  return (
    <Reserve>
      <Box
        display="flex"
        alignItems="center"
        height="touchable"
        paddingLeft={isNext ? 'small' : 'xsmall'}
        paddingRight={isNext ? 'xsmall' : 'small'}
      >
        <Text>
          {isNext ? null : <IconChevron direction="left" />}
          <Box
            component="span"
            display={isNext ? undefined : ['none', 'inline']}
            marginLeft={isNext ? undefined : 'xsmall'}
            marginRight={isNext ? 'xsmall' : undefined}
          >
            {isNext ? 'Next' : 'Previous'}
          </Box>
          {isNext ? <IconChevron direction="right" /> : null}
        </Text>
      </Box>
    </Reserve>
  );
};

const coverageRows: CoverageRow[] = [
  {
    name: 'Accordion',
    loading: (
      <Stack space="medium">
        <Divider />
        <Skeleton loading>
          <Text size="large">First item</Text>
        </Skeleton>
        <Divider />
        <Skeleton loading>
          <Text size="large">Second item</Text>
        </Skeleton>
        <Divider />
        <Skeleton loading>
          <Text size="large">Third item</Text>
        </Skeleton>
        <Divider />
      </Stack>
    ),
    loaded: (
      <Accordion>
        <AccordionItem label="First item">Hidden</AccordionItem>
        <AccordionItem label="Second item">Hidden</AccordionItem>
        <AccordionItem label="Third item">Hidden</AccordionItem>
      </Accordion>
    ),
  },
  {
    name: 'Actions',
    loading: (
      <Actions>
        <Reserve>
          <Button>Save</Button>
        </Reserve>
        <Reserve>
          <Button variant="transparent">Cancel</Button>
        </Reserve>
      </Actions>
    ),
    loaded: (
      <Actions>
        <Button>Save</Button>
        <Button variant="transparent">Cancel</Button>
      </Actions>
    ),
  },
  {
    name: 'Alert',
    loading: (
      <Reserve block borderRadius="large">
        <Alert>
          <Text>Short message</Text>
        </Alert>
      </Reserve>
    ),
    loaded: (
      <Alert>
        <Text>Short message</Text>
      </Alert>
    ),
  },
  {
    name: 'Autosuggest',
    loading: fieldBone,
    loaded: (
      <Autosuggest
        label="Label"
        value={{ text: 'Value' }}
        onChange={noop}
        onClear={noop}
        suggestions={[]}
      />
    ),
  },
  {
    name: 'Avatar',
    loading: (
      <Skeleton loading>
        <Avatar name="Jane Example" />
      </Skeleton>
    ),
    loaded: <Avatar name="Jane Example" />,
  },
  {
    name: 'Badge',
    loading: (
      <Skeleton loading>
        <Badge tone="positive">New</Badge>
      </Skeleton>
    ),
    loaded: <Badge tone="positive">New</Badge>,
  },
  {
    name: 'Button',
    loading: (
      <Skeleton loading>
        <Button>Action</Button>
      </Skeleton>
    ),
    loaded: <Button>Action</Button>,
  },
  {
    name: 'ButtonIcon',
    loading: (
      <Reserve borderRadius="full">
        <ButtonIcon icon={<IconBookmark />} label="Save" />
      </Reserve>
    ),
    loaded: <ButtonIcon icon={<IconBookmark />} label="Save" />,
  },
  {
    name: 'ButtonLink',
    loading: touchableBone,
    loaded: <ButtonLink href="#">Action</ButtonLink>,
  },
  {
    name: 'Card',
    loading: (
      <Card>
        <Skeleton loading>
          <Text>Card body</Text>
        </Skeleton>
      </Card>
    ),
    loaded: (
      <Card>
        <Text>Card body</Text>
      </Card>
    ),
  },
  {
    name: 'Checkbox',
    loading: (
      <Box position="relative">
        <Box aria-hidden opacity={0} pointerEvents="none">
          <Checkbox checked={false} onChange={noop} label="Label" />
        </Box>
        <Box position="absolute" inset={0} display="flex" alignItems="center">
          <Skeleton loading>
            <Text icon={<IconBookmark />}>Label</Text>
          </Skeleton>
        </Box>
      </Box>
    ),
    loaded: <Checkbox checked={false} onChange={noop} label="Label" />,
  },
  {
    name: 'Columns',
    loading: (
      <Columns space="small">
        <Column>
          <Skeleton loading>
            <Text>One</Text>
          </Skeleton>
        </Column>
        <Column>
          <Skeleton loading>
            <Text>Two</Text>
          </Skeleton>
        </Column>
      </Columns>
    ),
    loaded: (
      <Columns space="small">
        <Column>
          <Text>One</Text>
        </Column>
        <Column>
          <Text>Two</Text>
        </Column>
      </Columns>
    ),
  },
  {
    name: 'Disclosure',
    loading: (
      <Skeleton loading>
        <Text>Show more</Text>
      </Skeleton>
    ),
    loaded: (
      <Disclosure
        expandLabel="Show more"
        collapseLabel="Show less"
        id="coverage-disclosure"
      >
        Hidden
      </Disclosure>
    ),
  },
  {
    name: 'Dropdown',
    loading: fieldBone,
    loaded: (
      <Dropdown label="Label" onChange={noop} value="One">
        <option>One</option>
        <option>Two</option>
      </Dropdown>
    ),
  },
  {
    name: 'FieldLabel',
    loading: (
      <Skeleton loading>
        <Text size="small">Label</Text>
      </Skeleton>
    ),
    loaded: <FieldLabel htmlFor={false} label="Label" />,
  },
  {
    name: 'FieldMessage',
    loading: (
      <Skeleton loading>
        <Text size="small">Hint</Text>
      </Skeleton>
    ),
    loaded: <FieldMessage id="coverage-field-message" message="Hint" />,
  },
  {
    name: 'Heading',
    loading: (
      <Skeleton loading>
        <Heading level="4">Heading</Heading>
      </Skeleton>
    ),
    loaded: <Heading level="4">Heading</Heading>,
  },
  {
    name: 'Inline',
    loading: (
      <Inline space="small">
        <Skeleton loading>
          <Text>One</Text>
        </Skeleton>
        <Skeleton loading>
          <Text>Two</Text>
        </Skeleton>
      </Inline>
    ),
    loaded: (
      <Inline space="small">
        <Text>One</Text>
        <Text>Two</Text>
      </Inline>
    ),
  },
  {
    name: 'List',
    loading: (
      <Skeleton loading>
        <List>
          {[].map((item) => (
            <Text key={item}>{item}</Text>
          ))}
        </List>
      </Skeleton>
    ),
    loaded: (
      <List>
        <Text>One</Text>
        <Text>Two</Text>
      </List>
    ),
  },
  {
    name: 'MenuRenderer',
    loading: (
      <Skeleton loading>
        <Text>Menu</Text>
      </Skeleton>
    ),
    loaded: (
      <MenuRenderer
        trigger={(triggerProps) => (
          <Box cursor="pointer" {...triggerProps}>
            <Text>Menu</Text>
          </Box>
        )}
      >
        <MenuItem onClick={noop}>Item</MenuItem>
      </MenuRenderer>
    ),
  },
  {
    name: 'MonthPicker',
    loading: (
      <Stack space="small">
        <Skeleton loading>
          <Text size="small">Label</Text>
        </Skeleton>
        <Columns space="small">
          <Column>{touchableBone}</Column>
          <Column>{touchableBone}</Column>
        </Columns>
      </Stack>
    ),
    loaded: (
      <MonthPicker
        label="Label"
        onChange={noop}
        value={{ month: 1, year: 2026 }}
      />
    ),
  },
  {
    name: 'Notice',
    loading: (
      <Skeleton loading>
        <Text>Short message</Text>
      </Skeleton>
    ),
    loaded: (
      <Notice>
        <Text>Short message</Text>
      </Notice>
    ),
  },
  {
    name: 'Pagination',
    loading: (
      <Box display="flex" justifyContent="center" alignItems="center">
        <Box
          paddingRight={{ mobile: 'medium', tablet: 'xxsmall' }}
          opacity={0}
          pointerEvents="none"
          aria-hidden
        >
          <PaginationNavBone direction="prev" />
        </Box>
        <Box paddingRight={{ tablet: 'xxsmall' }}>
          <PaginationPageBone current />
        </Box>
        <Box
          display={{ mobile: 'none', tablet: 'block' }}
          paddingRight={{ tablet: 'xxsmall' }}
        >
          <PaginationPageBone />
        </Box>
        <Box
          display={{ mobile: 'none', tablet: 'block' }}
          paddingRight={{ tablet: 'xxsmall' }}
        >
          <PaginationPageBone />
        </Box>
        <Box
          display={{ mobile: 'none', tablet: 'block' }}
          paddingRight={{ tablet: 'xxsmall' }}
        >
          <PaginationPageBone />
        </Box>
        <Box display={{ mobile: 'none', tablet: 'block' }}>
          <PaginationPageBone />
        </Box>
        <Box paddingLeft={{ mobile: 'medium', tablet: 'xxsmall' }}>
          <PaginationNavBone direction="next" />
        </Box>
      </Box>
    ),
    loaded: (
      <Pagination
        page={1}
        total={5}
        label="Pagination"
        linkProps={() => ({
          href: '#',
          onClick: (event) => event.preventDefault(),
        })}
      />
    ),
  },
  {
    name: 'PasswordField',
    loading: fieldBone,
    loaded: <PasswordField label="Label" onChange={noop} value="Value" />,
  },
  {
    name: 'RadioGroup',
    loading: (
      <Box position="relative">
        <Box aria-hidden opacity={0} pointerEvents="none">
          <RadioGroup value="1" onChange={noop} label="Label">
            <RadioItem label="One" value="1" />
            <RadioItem label="Two" value="2" />
          </RadioGroup>
        </Box>
        <Box position="absolute" inset={0}>
          <Stack space="small">
            <Skeleton loading>
              <Text size="small">Label</Text>
            </Skeleton>
            <Skeleton loading>
              <Text>One</Text>
            </Skeleton>
            <Skeleton loading>
              <Text>Two</Text>
            </Skeleton>
          </Stack>
        </Box>
      </Box>
    ),
    loaded: (
      <RadioGroup value="1" onChange={noop} label="Label">
        <RadioItem label="One" value="1" />
        <RadioItem label="Two" value="2" />
      </RadioGroup>
    ),
  },
  {
    name: 'Rating',
    loading: (
      <Skeleton loading>
        <Rating rating={4.5} />
      </Skeleton>
    ),
    loaded: <Rating rating={4.5} />,
  },
  {
    name: 'Table',
    loading: (
      <Table label="Coverage">
        <TableHeader>
          <TableRow>
            <TableHeaderCell>
              <Skeleton loading>
                <Text>Name</Text>
              </Skeleton>
            </TableHeaderCell>
            <TableHeaderCell>
              <Skeleton loading>
                <Text>Role</Text>
              </Skeleton>
            </TableHeaderCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              <Skeleton loading>
                <Text>Alex</Text>
              </Skeleton>
            </TableCell>
            <TableCell>
              <Skeleton loading>
                <Text>Design</Text>
              </Skeleton>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    ),
    loaded: (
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
      </Table>
    ),
  },
  {
    name: 'Tag',
    loading: (
      <Reserve borderRadius="full">
        <Tag>Tag</Tag>
      </Reserve>
    ),
    loaded: <Tag>Tag</Tag>,
  },
  {
    name: 'Text',
    loading: (
      <Skeleton loading>
        <Text>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
      </Skeleton>
    ),
    loaded: (
      <Text>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Text>
    ),
  },
  {
    name: 'Textarea',
    loading: (
      <Stack space="small">
        <Skeleton loading>
          <Text size="small">Label</Text>
        </Skeleton>
        <Box
          background="shimmer"
          borderRadius="standard"
          style={{ height: 80 }}
        />
      </Stack>
    ),
    loaded: <Textarea label="Label" onChange={noop} value="Value" />,
  },
  {
    name: 'TextDropdown',
    loading: (
      <Skeleton loading>
        <Text>One</Text>
      </Skeleton>
    ),
    loaded: (
      <Text>
        <TextDropdown
          label="Options"
          value="One"
          onChange={noop}
          options={['One', 'Two']}
        />
      </Text>
    ),
  },
  {
    name: 'TextField',
    loading: fieldBone,
    loaded: <TextField label="Label" onChange={noop} value="Value" />,
  },
  {
    name: 'TextLink',
    loading: (
      <Skeleton loading>
        <Text>Text link</Text>
      </Skeleton>
    ),
    loaded: (
      <Text>
        <TextLink href="#">Text link</TextLink>
      </Text>
    ),
  },
  {
    name: 'TextLinkButton',
    loading: (
      <Skeleton loading>
        <Text>Text button</Text>
      </Skeleton>
    ),
    loaded: (
      <Text>
        <TextLinkButton>Text button</TextLinkButton>
      </Text>
    ),
  },
  {
    name: 'Tiles',
    loading: (
      <Tiles columns={2} space="small">
        <Skeleton loading>
          <Text>One</Text>
        </Skeleton>
        <Skeleton loading>
          <Text>Two</Text>
        </Skeleton>
      </Tiles>
    ),
    loaded: (
      <Tiles columns={2} space="small">
        <Text>One</Text>
        <Text>Two</Text>
      </Tiles>
    ),
  },
  {
    name: 'Toggle',
    loading: (
      <Reserve>
        <Toggle on={false} onChange={noop} label="On" />
      </Reserve>
    ),
    loaded: <Toggle on={false} onChange={noop} label="On" />,
  },
  {
    name: 'TooltipRenderer',
    loading: (
      <Reserve>
        <TooltipRenderer tooltip={<Text>Hint</Text>}>
          {({ triggerProps }) => (
            <Box aria-label="Help" {...triggerProps}>
              <IconHelp />
            </Box>
          )}
        </TooltipRenderer>
      </Reserve>
    ),
    loaded: (
      <TooltipRenderer tooltip={<Text>Hint</Text>}>
        {({ triggerProps }) => (
          <Box aria-label="Help" {...triggerProps}>
            <IconHelp />
          </Box>
        )}
      </TooltipRenderer>
    ),
  },
  {
    name: 'useToast',
    loading: (
      <Skeleton loading>
        <Button>Show toast</Button>
      </Skeleton>
    ),
    loaded: <Button>Show toast</Button>,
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

  return (
    <Box className={typographyStyles.fontFamily} aria-busy={isLoading}>
      <Stack space="xlarge">
        {coverageRows.map(({ name, loading, loaded }) => (
          <Stack key={name} space="xsmall">
            <Text size="xsmall" tone="secondary">
              {name}
            </Text>
            <Box>{isLoading ? loading : loaded}</Box>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
};

export const coveragePlayroom = source(
  <Stack space="xlarge">
    <Stack space="xsmall">
      <Text size="xsmall" tone="secondary">
        Button
      </Text>
      <Skeleton loading>
        <Button>Action</Button>
      </Skeleton>
    </Stack>
    <Stack space="xsmall">
      <Text size="xsmall" tone="secondary">
        Heading
      </Text>
      <Skeleton loading>
        <Heading level="4">Heading</Heading>
      </Skeleton>
    </Stack>
    <Stack space="xsmall">
      <Text size="xsmall" tone="secondary">
        Badge
      </Text>
      <Skeleton loading>
        <Badge tone="positive">New</Badge>
      </Skeleton>
    </Stack>
    <Stack space="xsmall">
      <Text size="xsmall" tone="secondary">
        Avatar
      </Text>
      <Skeleton loading>
        <Avatar name="Jane Example" />
      </Skeleton>
    </Stack>
    <Stack space="xsmall">
      <Text size="xsmall" tone="secondary">
        Rating
      </Text>
      <Skeleton loading>
        <Rating rating={4.5} />
      </Skeleton>
    </Stack>
  </Stack>,
);
