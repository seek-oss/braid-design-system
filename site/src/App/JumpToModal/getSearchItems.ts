import {
  allTemplateDocs,
  categorisedComponents,
  documentedComponents,
  documentedCss,
} from '../navigationHelpers';
import { foundationNavItems } from '../routes/foundations';
import guides from '../routes/guides';
import {
  howToEntries,
  patternEntries,
  patternHref,
} from '../routes/patterns/catalog';
import { templateDetailPath } from '../routes/templates/templateDocs';

export const searchCategories = [
  'Guides',
  'Foundations',
  'Components',
  'Patterns',
  'Layouts',
  'Sections',
  'How to',
  'Styles',
  'Logic',
  'Resources',
] as const;

type SearchCategory = (typeof searchCategories)[number];

export interface SearchItem {
  name: string;
  path: string;
  category: SearchCategory;
  hasProps: boolean;
}

const templateSearchCategory = (group: string): 'Layouts' | 'Sections' => {
  if (group === 'layouts') {
    return 'Layouts';
  }

  if (group === 'sections') {
    return 'Sections';
  }

  throw new Error(`Unexpected template group: ${group}`);
};

export const searchItems: SearchItem[] = [
  // Guides
  ...Object.entries(guides).map(([path, guide]) => ({
    name: guide.title,
    path,
    category: 'Guides' as const,
    hasProps: false,
  })),

  // Foundations
  ...foundationNavItems.map((item) => ({
    name: item.name,
    path: item.path,
    category: 'Foundations' as const,
    hasProps: false,
  })),

  // Components (excluding Logic)
  ...documentedComponents
    .filter(({ category }) => category !== 'Logic')
    .map((doc) => ({
      name: doc.name,
      path: `/components/${doc.name}`,
      category: 'Components' as const,
      hasProps: true,
    })),

  // Patterns
  ...patternEntries.map((entry) => ({
    name: entry.title,
    path: patternHref(entry.slug),
    category: 'Patterns' as const,
    hasProps: false,
  })),

  // Templates, grouped by their parent page
  ...allTemplateDocs.map((doc) => ({
    name: doc.title,
    path: templateDetailPath(doc.group, doc.slug),
    category: templateSearchCategory(doc.group),
    hasProps: false,
  })),

  // How to
  ...howToEntries.map((entry) => ({
    name: entry.title,
    path: patternHref(entry.slug),
    category: 'How to' as const,
    hasProps: false,
  })),

  // Styles
  ...documentedCss.map((doc) => ({
    name: doc.name,
    path: `/styles/${doc.name}`,
    category: 'Styles' as const,
    hasProps: false,
  })),

  // Logic
  ...(categorisedComponents.Logic ?? []).map((doc) => ({
    name: doc.name,
    path: `/components/${doc.name}`,
    category: 'Logic' as const,
    hasProps: false,
  })),

  // Resources
  {
    name: 'Releases',
    path: '/releases',
    category: 'Resources',
    hasProps: false,
  },
  {
    name: 'Gallery',
    path: '/gallery',
    category: 'Resources',
    hasProps: false,
  },
];

export type GroupedResults = Record<SearchCategory, SearchItem[]>;

export const groupSearchResults = (items: SearchItem[]): GroupedResults => {
  const groups = Object.fromEntries(
    searchCategories.map((category) => [category, [] as SearchItem[]]),
  ) as GroupedResults;

  items.forEach((item) => {
    groups[item.category].push(item);
  });

  return groups;
};
