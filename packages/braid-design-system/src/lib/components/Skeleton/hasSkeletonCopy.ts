import type { ReactNode } from 'react';

export const hasSkeletonCopy = (children: ReactNode): boolean => {
  if (children == null || typeof children === 'boolean') {
    return false;
  }

  if (typeof children === 'string') {
    return children.trim().length > 0;
  }

  if (typeof children === 'number') {
    return true;
  }

  if (Array.isArray(children)) {
    return children.some(hasSkeletonCopy);
  }

  return true;
};
