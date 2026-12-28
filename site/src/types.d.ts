import type { Source } from '@braid-design-system/source.macro';
import type { Stack } from 'braid-design-system';
import type useScope from 'braid-design-system/playroom/scope';
import type { BoxProps } from 'braid-src/lib/components/Box/Box';
import type { ReactNode, ReactElement, ComponentProps } from 'react';
import type { HelmetData } from 'react-helmet-async';
import type { RouteProps } from 'react-router';

type ReactNodeNoStrings = ComponentProps<typeof Stack>['children'];

export interface AppConfig {
  playroomUrl: string;
  sourceUrlPrefix: string;
  branchName?: string;
  headBranchName: string;
}

export interface RenderContext {
  html: string;
  routerBasename: string;
  appConfig: AppConfig;
  renderDate: number;
  versionMap: Record<string, string>;
  currentVersion: string;
  helmetContext: HelmetData['context'] | Record<string, never>;
}

export type Page = RouteProps & {
  title: string;
  badge?: 'New';
};

type NavigationSection =
  | 'guides'
  | 'foundations'
  | 'examples'
  | 'components'
  | 'styles'
  | 'logic'
  | 'patterns';

interface DocAlternative {
  name: string;
  description: string;
  section?: NavigationSection;
}

type PlayroomExampleProps = ReturnType<typeof useScope>;

type NonEmptyArray<T> = [T, ...T[]];

interface DocSections {
  appearance?: NonEmptyArray<ComponentExample>;
  layout?: NonEmptyArray<ComponentExample>;
  interaction?: NonEmptyArray<ComponentExample>;
  bestPractices?: NonEmptyArray<ComponentExample>;
}

export interface ComponentDocs {
  category: 'Logic' | 'Layout' | 'Content' | 'Icon';
  backLink?: {
    href: string;
    label: string;
  };
  deprecationWarning?: ReactNodeNoStrings;
  banner?: ReactNodeNoStrings;
  description?: ReactNodeNoStrings;
  subComponents?: string[];
  examplebackground?: false;
  Example?: (
    props: ExampleProps & PlayroomExampleProps,
  ) => Source<ReactElement>;
  alternatives: DocAlternative[];
  accessibility?: ReactNodeNoStrings;
  docSections?: DocSections;
  additional?: ComponentExample[];
}

export interface CssDoc {
  banner?: ReactNodeNoStrings;
  description?: ReactNodeNoStrings;
  usage: ReactNodeNoStrings;
  docSections?: DocSections;
  additional?: ComponentExample[];
}

export interface PatternDocs {
  description?: ReactNodeNoStrings;
  alternatives?: DocAlternative[];
  accessibility?: ReactNodeNoStrings;
  docSections?: DocSections;
  additional?: ComponentExample[];
}

export interface TemplateDocs {
  title: string;
  description?: ReactNodeNoStrings;
  usage?: ReactNodeNoStrings;
  Example?: (
    props: ExampleProps & PlayroomExampleProps,
  ) => Source<ReactElement>;
  Container?: (props: { children: ReactNode }) => ReactElement;
  additional?: Array<{
    label?: string;
    description?: ReactNodeNoStrings;
    Example: (
      props: ExampleProps & PlayroomExampleProps,
    ) => Source<ReactElement>;
    Container?: (props: { children: ReactNode }) => ReactElement;
  }>;
}

interface ExampleProps {
  handler: () => void;
}

export interface GalleryComponent {
  itemWidth?: 'icon' | 'standard' | 'wide';
  examples: ComponentExample[];
}

export interface ComponentExample {
  label?: string;
  deprecated?: boolean;
  description?: ReactNodeNoStrings;
  background?: NonNullable<BoxProps['background']> | false;
  Example?: (
    props: ExampleProps & PlayroomExampleProps,
  ) => Source<ReactElement>;
  Container?: (props: { children: ReactNode }) => ReactElement;
  code?: string | false;
  showCodeByDefault?: boolean;
  playroom?: boolean;
}
