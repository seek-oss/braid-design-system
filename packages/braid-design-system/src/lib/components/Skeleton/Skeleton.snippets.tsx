import source from '@braid-design-system/source.macro';

import {
  Avatar,
  Badge,
  Box,
  Button,
  Heading,
  Inline,
  Rating,
  Skeleton,
  Stack,
  Text,
} from '../../playroom/components';
import type { Snippets } from '../private/Snippets';

export const snippets: Snippets = [
  {
    description: 'Wrapper',
    code: source(
      <Skeleton loading aria-label="Loading">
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
    description: 'Custom box',
    code: source(
      <Box
        background="shimmer"
        borderRadius="standard"
        style={{ height: 80 }}
      />,
    ),
  },
  {
    description: 'Delayed region',
    code: source(
      <Skeleton loading delayVisibility aria-label="Loading">
        <Stack space="medium">
          <Heading level="3">Product Builder</Heading>
          <Text>Melbourne</Text>
        </Stack>
      </Skeleton>,
    ),
  },
];
