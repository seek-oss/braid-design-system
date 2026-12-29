import { createContext } from 'react';

import type { PatternDocs } from '../../types';
import type { getHistory } from '../Updates';
import type {
  getComponentDocs,
  getComponentSnippets,
  getCssDoc,
} from '../navigationHelpers';

import type { TocSection } from './DocToC';

export interface DocsProviderContextValue {
  docsName: string;
  docsType: string;
  docsTitle?: string;
  docs?:
    | ReturnType<typeof getCssDoc>
    | ReturnType<typeof getComponentDocs>
    | PatternDocs;
  history?: ReturnType<typeof getHistory>;
  snippets?: ReturnType<typeof getComponentSnippets>;
  tocSections: TocSection[];
}

export const DocsContext = createContext<DocsProviderContextValue>({
  docsName: '',
  docsType: '',
  tocSections: [],
});
