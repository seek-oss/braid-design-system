import source from '@braid-design-system/source.macro';
import type { GalleryComponent } from 'site/types';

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
} from '../';

export const galleryItems: GalleryComponent = {
  examples: [
    {
      label: 'Wrapper',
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
      label: 'Custom box',
      Example: () =>
        source(
          <Box
            background="shimmer"
            borderRadius="standard"
            style={{ height: 80 }}
          />,
        ),
    },
  ],
};
