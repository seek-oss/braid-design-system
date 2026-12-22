import {
  useBackground,
  useBackgroundLightness,
} from '../Box/BackgroundContext';
import type { BoxBackgroundVariant } from '../Box/Box';

import * as styles from './Skeleton.css';

// Bones already contrast with these, or their colour is unknown.
const opaqueBoneBackgrounds: BoxBackgroundVariant[] = [
  'body',
  'surface',
  'customLight',
];

// Keeps bones visible on tinted surfaces that share their colour.
export const useSkeletonBlend = () => {
  const { lightMode: background } = useBackground();
  const { lightMode: lightness } = useBackgroundLightness();

  return lightness === 'light' && !opaqueBoneBackgrounds.includes(background)
    ? styles.blendOnLight
    : undefined;
};
