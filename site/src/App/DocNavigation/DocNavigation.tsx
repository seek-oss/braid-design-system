import assert from 'assert';

import {
  Alert,
  Badge,
  Box,
  Divider,
  Heading,
  Link,
  Stack,
  Text,
  Inline,
  ButtonIcon,
  IconChevron,
} from 'braid-design-system';
import { useBackgroundLightness } from 'braid-src/lib/components/Box/BackgroundContext';
import { negativeMargin } from 'braid-src/lib/css/negativeMargin/negativeMargin';
import {
  type ReactNode,
  type ReactElement,
  useState,
  cloneElement,
  Children,
  createContext,
  useContext,
  type ComponentProps,
} from 'react';
import flattenChildren from 'react-keyed-flatten-children';
import {
  useParams,
  useMatch,
  Outlet,
  useResolvedPath,
  useLocation,
  useNavigate,
} from 'react-router';

import { SkipLink } from '../SkipLink/SkipLink';
import { getHistory } from '../Updates';
import {
  getComponentDocs,
  getComponentSnippets,
  getCssDoc,
} from '../navigationHelpers';
import {
  getCssDocFileName,
  getCssFoundationDoc,
  isCssDoc,
  isCssFoundationDoc,
} from '../routes/foundations/cssDocs';
import { getFoundationPageDocs } from '../routes/foundations/getFoundationPageDocs';
import {
  iconDocsPath,
  iconographyPath,
  isIconDocsName,
} from '../routes/foundations/iconDocs';
import {
  getFoundationPageDocMeta,
  isFoundationPageDoc,
} from '../routes/foundations/pageDocs';
import { getPatternDocs } from '../routes/patterns';
import { getPatternEntry } from '../routes/patterns/catalog';

import { sidebarTocId } from './DocToC';
import { DocsContext, type DocsProviderContextValue } from './DocsContext';
import { floatingTocMinimapId } from './FloatingToc';
import { useTocSections } from './useTocSections';

import * as styles from './DocNavigation.css';

const DocNavigationItemIndexContext = createContext(-1);

interface DocNavigationItemProps {
  href: string;
  badge?: ReactElement<ComponentProps<typeof Badge>>;
  badgeTitle?: string;
  children: ReactNode;
}
export const DocNavigationItem = ({
  href,
  badge,
  children,
}: DocNavigationItemProps) => {
  assert(
    !badge || badge.props.bleedY === undefined,
    "Badge elements cannot set the 'bleedY' prop when passed to a NavigationItem component",
  );
  const resolved = useResolvedPath(href);
  const active = useMatch({ path: resolved.pathname, end: true });
  const lightness = useBackgroundLightness();
  const index = useContext(DocNavigationItemIndexContext);
  const [hovered, setHovered] = useState(false);

  const badgeSpacing = 'xsmall';
  const badgeElement = badge
    ? cloneElement(badge, { bleedY: true })
    : undefined;

  return (
    <Box component="li">
      <Link
        href={href}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        aria-current={active ? 'page' : undefined}
        className={styles.docNavLink}
      >
        {/* Active, strong title */}
        <Box
          component="span"
          display="flex"
          gap={badgeSpacing}
          position="relative"
          alignItems="center"
          opacity={active ? undefined : 0}
          paddingY={styles.navItemPaddingY}
        >
          <Box
            component="span"
            position="absolute"
            width="full"
            zIndex={1}
            bottom={0}
            className={[
              styles.activeUnderline,
              styles.activeUnderlineColor[lightness.lightMode],
              styles.activeUnderlineColor[lightness.darkMode],
            ]}
          />
          <Text size="standard" weight="strong">
            {children}
          </Text>
          {badgeElement}
        </Box>

        {/* Inactive, weak title */}
        <Box
          component="span"
          aria-hidden
          display="flex"
          gap={badgeSpacing}
          alignItems="center"
          position="absolute"
          top={0}
          paddingY={styles.navItemPaddingY}
          opacity={active ? 0 : undefined}
          className={index !== 0 ? styles.centerHorizontally : undefined}
        >
          <Text
            size="standard"
            weight="medium"
            tone={hovered ? 'neutral' : 'secondary'}
          >
            {children}
          </Text>
          {badgeElement}
        </Box>
      </Link>
    </Box>
  );
};

interface DocNavigationBarProps {
  title: string;
  children: ReactNode;
}
export const DocNavigationBar = ({
  title,
  children,
}: DocNavigationBarProps) => {
  const navigationItems = flattenChildren(children);

  assert(
    navigationItems.every(
      (navigationItem) =>
        typeof navigationItem === 'object' &&
        navigationItem !== null &&
        'type' in navigationItem &&
        navigationItem.type === DocNavigationItem,
    ),
    'All child nodes within a Navigation must be NavigationItem elements',
  );

  return (
    <Box
      component="nav"
      aria-label={title}
      className={[
        negativeMargin('top', styles.navItemPaddingY),
        negativeMargin('left', styles.navItemPaddingX),
      ]}
    >
      <Box component="ul" display="flex" alignItems="center" overflow="auto">
        {Children.map(navigationItems, (navigationItem, index) => (
          <DocNavigationItemIndexContext.Provider value={index}>
            {navigationItem}
          </DocNavigationItemIndexContext.Provider>
        ))}
      </Box>
      <Box
        paddingLeft={styles.navItemPaddingX}
        className={styles.inactiveUnderlineCorrection}
      >
        <Divider />
      </Box>
    </Box>
  );
};

export const DocNavigation = () => {
  const { docsName = '', docsType = '' } = useParams();
  const { state, pathname } = useLocation();
  const navigate = useNavigate();
  const iconBrowseSearch: string | undefined = state?.iconBrowseSearch;
  const isIconFoundationDoc =
    docsType === '' &&
    isIconDocsName(docsName) &&
    pathname.startsWith(`${iconographyPath}/`);
  const docsPath = isIconFoundationDoc
    ? iconDocsPath(docsName)
    : `/${docsType}/${docsName}`;
  const showComponentProps = docsType === 'components' || isIconFoundationDoc;

  let snippets: DocsProviderContextValue['snippets'] = [];
  let history: DocsProviderContextValue['history'] = [];
  let docs: DocsProviderContextValue['docs'];
  const isPatternDocs = docsType === 'patterns';
  const isFoundationPage = isFoundationPageDoc(docsType, docsName);
  let docsTitle = docsName;
  if (isPatternDocs) {
    docsTitle = getPatternEntry(docsName).title;
  } else if (isFoundationPage) {
    docsTitle = getFoundationPageDocMeta(docsName)?.title ?? docsName;
  } else if (isCssFoundationDoc(docsType, docsName)) {
    docsTitle = getCssFoundationDoc(docsName)?.title ?? docsName;
  }

  if (isPatternDocs) {
    docs = getPatternDocs(docsName);
  } else if (isFoundationPage) {
    docs = getFoundationPageDocs(docsName);
  } else if (isCssDoc(docsType, docsName)) {
    history = getHistory(getCssDocFileName(docsName));
    docs = getCssDoc(docsName);
  } else {
    snippets = getComponentSnippets(docsName) || [];

    const componentDocs = getComponentDocs(docsName);
    docs = componentDocs;
    const relevantNames = componentDocs.subComponents
      ? [docsName, ...componentDocs.subComponents]
      : [docsName];

    history = getHistory(...relevantNames);
  }

  const tocSections = useTocSections(docs, docsType);
  const isDetailsPage = Boolean(useMatch({ path: docsPath, end: true }));

  const updateCount = Array.from(
    new Set(
      history.filter(({ isRecent }) => isRecent).map(({ version }) => version),
    ),
  ).length;

  return (
    <>
      {isDetailsPage && tocSections.length > 0 ? (
        <Box>
          <SkipLink href={`#${sidebarTocId}`} showOn="wide" inline>
            Skip to table of contents
          </SkipLink>
          <SkipLink
            href={`#${floatingTocMinimapId}`}
            showOn="narrow"
            inline
            onClick={(event) => {
              event.preventDefault();
              document.getElementById(floatingTocMinimapId)?.click();
            }}
          >
            Skip to table of contents
          </SkipLink>
        </Box>
      ) : null}
      <Stack space={['xlarge', 'xxlarge']}>
        <Stack space={['large', 'xlarge']}>
          <Inline space="small" alignY="center">
            {iconBrowseSearch !== undefined ? (
              <ButtonIcon
                variant="transparent"
                size="large"
                label="Back to browse"
                icon={<IconChevron direction="left" />}
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/foundations/iconography/browse', {
                    state: { iconBrowseSearch },
                  });
                }}
              />
            ) : null}
            <Heading level="1">{docsTitle}</Heading>
          </Inline>
          {isPatternDocs || isFoundationPage ? null : (
            <DocNavigationBar title="Subnavigation">
              <DocNavigationItem href={docsPath}>Details</DocNavigationItem>
              {showComponentProps ? (
                <DocNavigationItem
                  href={`${docsPath}/${docsName.startsWith('use') ? 'api' : 'props'}`}
                >
                  {docsName.startsWith('use') ? 'API' : 'Props'}
                </DocNavigationItem>
              ) : null}
              <DocNavigationItem
                href={`${docsPath}/releases`}
                badge={
                  updateCount > 0 ? (
                    <Badge
                      tone="promote"
                      weight="strong"
                      title={`${updateCount} release${
                        updateCount === 1 ? '' : 's'
                      } in the last two months`}
                    >
                      {String(updateCount)}
                    </Badge>
                  ) : undefined
                }
              >
                Releases
              </DocNavigationItem>
              {snippets.length > 0 ? (
                <DocNavigationItem href={`${docsPath}/snippets`}>
                  Snippets
                </DocNavigationItem>
              ) : null}
            </DocNavigationBar>
          )}
          {docs && 'deprecationWarning' in docs && docs.deprecationWarning ? (
            <Alert tone="caution">{docs.deprecationWarning}</Alert>
          ) : null}
          {docs && 'banner' in docs ? docs.banner : null}
        </Stack>
        <DocsContext.Provider
          value={{
            docsName,
            docsType,
            docsTitle,
            docs,
            history,
            snippets,
            tocSections,
          }}
        >
          <Outlet />
        </DocsContext.Provider>
      </Stack>
    </>
  );
};
