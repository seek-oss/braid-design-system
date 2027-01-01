import { createContext, useContext, type ReactNode } from 'react';

export interface SkeletonContextValue {
  loading: boolean;
}

export const SkeletonContext = createContext<SkeletonContextValue | null>(null);

const skeletonOff: SkeletonContextValue = { loading: false };

export const useSkeleton = () => {
  const ctx = useContext(SkeletonContext);

  return {
    loading: Boolean(ctx?.loading),
  };
};

export const SuppressSkeleton = ({ children }: { children: ReactNode }) => (
  <SkeletonContext.Provider value={skeletonOff}>
    {children}
  </SkeletonContext.Provider>
);
