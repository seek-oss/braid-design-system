import { forwardRef } from 'react';

import {
  type AvatarProps,
  Avatar as BraidAvatar,
  avatarShapes,
} from './Avatar';

import * as styles from './Avatar.css';

export const Avatar = forwardRef<
  HTMLElement,
  Omit<AvatarProps, 'size' | 'shape' | 'icon'> & {
    size?: string;
    shape?: string;
    icon?: AvatarProps['icon'] | boolean;
  }
>(({ size, shape, icon, ...restProps }, ref) => (
  <BraidAvatar
    ref={ref}
    {...restProps}
    size={
      size && size in styles.size ? (size as AvatarProps['size']) : undefined
    }
    shape={
      shape && (avatarShapes as readonly string[]).includes(shape)
        ? (shape as AvatarProps['shape'])
        : undefined
    }
    icon={typeof icon === 'boolean' ? undefined : icon}
  />
));

Avatar.displayName = 'Avatar';
