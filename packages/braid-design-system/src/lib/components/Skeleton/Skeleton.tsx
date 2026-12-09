import { useMemo, type FC, type ReactNode } from 'react';

import { Box } from '../Box/Box';
import buildDataAttributes, {
  type DataAttributeMap,
} from '../private/buildDataAttributes';

import { SkeletonContext } from './SkeletonContext';

import * as styles from './Skeleton.css';

export interface SkeletonProps {
  children: ReactNode;
  loading?: boolean;
  delayVisibility?: boolean;
  'aria-label'?: string;
  data?: DataAttributeMap;
}

export const Skeleton: FC<SkeletonProps> = ({
  children,
  loading = true,
  delayVisibility = false,
  'aria-label': ariaLabel,
  data,
  ...restProps
}) => {
  const value = useMemo(() => ({ loading }), [loading]);
  const labelled = Boolean(ariaLabel);

  return (
    <SkeletonContext.Provider value={value}>
      <Box
        aria-busy={loading || undefined}
        aria-label={loading && labelled ? ariaLabel : undefined}
        aria-live={loading && labelled ? 'polite' : undefined}
        role={loading && labelled ? 'status' : undefined}
        className={
          delayVisibility && loading ? styles.delayVisibility : undefined
        }
        {...buildDataAttributes({ data, validateRestProps: restProps })}
      >
        {children}
      </Box>
    </SkeletonContext.Provider>
  );
};
