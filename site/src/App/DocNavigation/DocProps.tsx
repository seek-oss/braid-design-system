import { TitleLink } from '@braid-design-system/docs-ui';
import type {
  NormalisedPropType,
  ExportDoc,
  NormalisedInterface,
} from '@braid-design-system/generate-component-docs/src/generate';
import {
  Box,
  Text,
  Stack,
  Inline,
  Badge,
  TooltipRenderer,
  TextLink,
  IconInfo,
  Heading,
} from 'braid-design-system';
import partition from 'lodash.partition';
import { Fragment, useContext, useMemo } from 'react';

import componentDocs from '../../../componentDocs.json';
import { useConfig } from '../ConfigContext';
import { DocsContext } from '../DocNavigation/DocsContext';
import { PageTitle } from '../Seo/PageTitle';

type ComponentName = keyof typeof componentDocs;

// @ts-expect-error casting json import
const docsData = componentDocs as Record<ComponentName, ExportDoc>;

const isValidComponentName = (
  componentName: string,
): componentName is ComponentName =>
  componentDocs.hasOwnProperty(componentName);

const PropType = ({ type }: { type: NormalisedPropType }) => {
  if (typeof type === 'string') {
    // Display child component type (e.g. Column | Column[])
    const matches = type.match(/^ReactElement<([A-Z]{1}[a-zA-Z]+)Props/);
    if (matches && matches.length >= 2) {
      return (
        <Fragment>
          {matches[1]}
          {/* Support arrays: */ /\[\]$/.test(type) ? '[]' : ''}
        </Fragment>
      );
    }

    return <Fragment>{type}</Fragment>;
  }

  if (type.type === 'alias') {
    return (
      <Fragment>
        {type.alias}
        {'<'}
        {type.params.map((paramType, index) => (
          <PropType key={index} type={paramType} />
        ))}
        {'>'}
      </Fragment>
    );
  }

  if (type.type === 'function') {
    return (
      <Fragment>
        {type.signatures.map(({ typeParams, params, returnType }, index) => (
          <Fragment key={index}>
            {index > 0 && '; '}
            {typeParams.length > 0 && `<${typeParams.join(', ')}>`}
            {'('}
            {params.map(
              ({ name, optional, rest, type: paramType }, paramIndex) => (
                <Fragment key={paramIndex}>
                  {paramIndex > 0 && ', '}
                  {rest && '...'}
                  {name}
                  {optional ? '?: ' : ': '}
                  <PropType type={paramType} />
                </Fragment>
              ),
            )}
            {') => '}
            <PropType type={returnType} />
          </Fragment>
        ))}
      </Fragment>
    );
  }

  if (type.type === 'interface') {
    return (
      <Fragment>
        {'{'}
        {Object.values(type.props).map(
          ({ propName, required, type: propType }) => (
            <Box key={propName} paddingLeft="small">
              {propName}
              {required ? ': ' : '?: '}
              <PropType type={propType} />;
            </Box>
          ),
        )}
        {'}'}
      </Fragment>
    );
  }

  return (
    <Fragment>
      {type.types.map((unionType, index) => (
        <Fragment key={index}>
          {index > 0 && ' | '}
          <PropType type={unionType} />
        </Fragment>
      ))}
    </Fragment>
  );
};

const PropList = ({ props }: { props: NormalisedInterface['props'] }) => {
  const propList = useMemo(() => {
    const [requiredProps, notRequiredProps] = partition(
      props,
      ({ required }) => required,
    );

    const [deprecatedProps, optionalProps] = partition(
      notRequiredProps,
      ({ deprecated }) => deprecated,
    );

    return [...requiredProps, ...optionalProps, ...deprecatedProps];
  }, [props]);

  return (
    <Stack space="xlarge">
      {propList.map(({ propName, type, required, description, tags }) => {
        const [deprecatedMessage] = tags.filter(
          ({ name }) => name === 'deprecated',
        );

        return (
          <Stack space="medium" key={propName}>
            <Stack space="small">
              <Inline space="small" alignY="center">
                <Text weight="strong">{propName}</Text>
                {required ? (
                  <Badge tone="neutral" bleedY>
                    Required
                  </Badge>
                ) : null}
                {deprecatedMessage ? (
                  <Inline space="xxsmall" alignY="center">
                    <Badge tone="caution" bleedY>
                      Deprecated
                    </Badge>
                    {deprecatedMessage.text ? (
                      <TooltipRenderer
                        tooltip={<Text>{deprecatedMessage.text}</Text>}
                      >
                        {({ triggerProps }) => (
                          <Box {...triggerProps}>
                            <Text tone="secondary">
                              <IconInfo />
                            </Text>
                          </Box>
                        )}
                      </TooltipRenderer>
                    ) : null}
                  </Inline>
                ) : null}
              </Inline>
              {description ? <Text size="small">{description}</Text> : null}
            </Stack>
            <Text size="small" tone="secondary">
              <PropType type={type} />
            </Text>
          </Stack>
        );
      })}
    </Stack>
  );
};

const ComponentProps = ({ componentName }: { componentName: string }) => {
  if (!isValidComponentName(componentName)) {
    return null;
  }

  const doc = docsData[componentName];

  if (doc.exportType === 'hook') {
    return (
      <Stack space="xlarge">
        {doc.params.length > 0 ? (
          <Stack space="medium">
            <Heading level="3">
              <TitleLink copyable>Parameters</TitleLink>
            </Heading>
            {doc.params.map((paramType, index) => (
              <Stack space="small" key={index}>
                <Text weight="strong">Parameter {index + 1}</Text>
                <Text size="small" tone="secondary">
                  <PropType type={paramType} />
                </Text>
              </Stack>
            ))}
          </Stack>
        ) : null}
        <Stack space="medium">
          <Heading level="3">
            <TitleLink copyable>Return Type</TitleLink>
          </Heading>
          <Text size="small" tone="secondary">
            <PropType type={doc.returnType} />
          </Text>
        </Stack>
      </Stack>
    );
  }

  return Object.keys(doc.props).length === 0 ? null : (
    <PropList props={doc.props.props} />
  );
};

export const DocProps = () => {
  const { docsName = '', docs } = useContext(DocsContext);
  const { sourceUrlPrefix } = useConfig();

  if (!docs || !isValidComponentName(docsName)) {
    return null;
  }

  const subfolder = /^Icon/.test(docsName) ? 'icons' : undefined;
  const componentFolder =
    docsName === 'Icon'
      ? 'packages/braid-design-system/src/lib/components/icons'
      : `packages/braid-design-system/src/lib/components/${
          subfolder ? `${subfolder}/` : ''
        }${docsName}`;
  const sourceUrl = `${sourceUrlPrefix}/${componentFolder}`;

  const propsToDocument =
    'subComponents' in docs && docs.subComponents
      ? [docsName, ...docs.subComponents]
      : docsName;

  return (
    <>
      <PageTitle
        title={`${docsName} ${docsData[docsName].exportType === 'hook' ? 'API' : 'Props'}`}
      />

      <Stack space="xxlarge">
        {Array.isArray(propsToDocument) ? (
          propsToDocument.map((c) => (
            <Stack space="large" key={c}>
              <Heading level="3">
                <TitleLink copyable>{c}</TitleLink>
              </Heading>

              <ComponentProps componentName={c} />
            </Stack>
          ))
        ) : (
          <ComponentProps componentName={docsName} />
        )}

        <Stack space="large">
          <Heading level="3" component="h4">
            <TitleLink copyable>Further References</TitleLink>
          </Heading>
          <Text>
            <TextLink href={sourceUrl}>View Source</TextLink>
          </Text>
        </Stack>
      </Stack>
    </>
  );
};
