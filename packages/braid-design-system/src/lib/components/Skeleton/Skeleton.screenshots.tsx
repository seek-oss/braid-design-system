import type { Meta, StoryObj } from '@storybook/react-webpack5';

import {
  Avatar,
  Badge,
  Box,
  Button,
  Heading,
  Inline,
  IconLocation,
  Rating,
  Skeleton,
  Stack,
  Text,
} from '../';
import { BackgroundContrastTest } from '../../utils/BackgroundContrastTest';

const meta = {
  title: 'Components/Skeleton',
  component: Skeleton,
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Wrapper: Story = {
  render: () => (
    <Skeleton loading aria-label="Loading">
      <Stack space="medium">
        <Badge>New</Badge>
        <Heading level="4">Senior Product Builder</Heading>
        <Text icon={<IconLocation />}>Melbourne VIC, Australia</Text>
        <Avatar name="Alex Example" />
        <Rating rating={4.5} />
        <Inline space="small">
          <Button>Apply</Button>
        </Inline>
      </Stack>
    </Skeleton>
  ),
};

export const DelayVisibility: Story = {
  name: 'Delay visibility (used to prevent loading flicker)',
  render: () => (
    <Skeleton delayVisibility>
      <Text>Hello</Text>
    </Skeleton>
  ),
};

export const CustomBox: Story = {
  name: 'Custom box',
  render: () => (
    <Box background="shimmer" borderRadius="standard" style={{ height: 80 }} />
  ),
};

export const Contrast: Story = {
  render: () => (
    <Box background="shimmer" borderRadius="standard" style={{ height: 80 }} />
  ),
  decorators: (Story) => (
    <BackgroundContrastTest>
      <Story />
    </BackgroundContrastTest>
  ),
  name: 'Skeleton Contrast',
};
