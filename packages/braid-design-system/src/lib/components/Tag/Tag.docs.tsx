import source from '@braid-design-system/source.macro';
import type { ComponentDocs } from 'site/types';

import {
  Inline,
  Tag,
  Strong,
  Text,
  TextLink,
  Stack,
  IconLanguage,
  IconTag,
  Heading,
  Box,
  Autosuggest,
  filterSuggestions,
  List,
} from '../';
import { dataAttributeDocs } from '../private/dataAttribute.docs';

const docs: ComponentDocs = {
  category: 'Content',
  description: (
    <>
      <Text>
        A text based element for displaying user-provided data or selections.
      </Text>
    </>
  ),
  Example: () =>
    source(
      <Inline space="small">
        <Tag>One</Tag>
        <Tag>Two</Tag>
        <Tag>Three</Tag>
      </Inline>,
    ),
  accessibility: (
    <>
      <Text>
        When made actionable via <Strong>onAdd</Strong>,{' '}
        <Strong>onClear</Strong>, or <Strong>onToggle</Strong>, the entire tag
        renders as a semantic button following the{' '}
        <TextLink href="https://www.w3.org/WAI/ARIA/apg/patterns/button/">
          WAI-ARIA Button Pattern
        </TextLink>
        .
      </Text>
      <Text>
        The required <Strong>addLabel</Strong>, <Strong>clearLabel</Strong>, or{' '}
        <Strong>toggleLabel</Strong> prop sets the button&rsquo;s{' '}
        <Strong>aria-label</Strong> for screen readers and is presented visually
        using a{' '}
        <TextLink href="/components/TooltipRenderer">TooltipRenderer</TextLink>.
      </Text>
      <Text>
        For toggleable tags, the <Strong>toggled</Strong> prop is communicated
        to assistive technologies via <Strong>aria-pressed</Strong>.
      </Text>
    </>
  ),
  alternatives: [
    {
      name: 'Badge',
      description: 'For communicating the status of an object.',
    },
  ],
  additional: [
    {
      label: 'Size',
      description: (
        <>
          <Text>
            You can tailor the size of the tag via the <Strong>size</Strong>{' '}
            prop, which accepts either <Strong>standard</Strong> or{' '}
            <Strong>small</Strong>.
          </Text>
        </>
      ),
      Example: () =>
        source(
          <Stack space="large">
            <Stack space="small">
              <Text size="xsmall" tone="secondary">
                STANDARD
              </Text>
              <Inline space="small" alignY="center">
                <Tag>One</Tag>
                <Tag>Two</Tag>
                <Tag>Three</Tag>
              </Inline>
            </Stack>
            <Stack space="small">
              <Text size="xsmall" tone="secondary">
                SMALL
              </Text>
              <Inline space="xsmall" alignY="center">
                <Tag size="small">One</Tag>
                <Tag size="small">Two</Tag>
                <Tag size="small">Three</Tag>
              </Inline>
            </Stack>
          </Stack>,
        ),
    },
    {
      label: 'Icons',
      description: (
        <>
          <Text>
            For differentiation or to help communicate the meaning of the tag,
            an <Strong>icon</Strong> can be provided. This will be placed to the
            left of the text.
          </Text>
        </>
      ),
      Example: () =>
        source(
          <Inline space="small">
            <Tag icon={<IconTag />}>One</Tag>
            <Tag icon={<IconTag />}>Two</Tag>
            <Tag icon={<IconTag />}>Three</Tag>
          </Inline>,
        ),
    },
    {
      label: 'Actionable tags',
      description: (
        <>
          <Text>
            Tags can be made actionable to support being “added”, “cleared”, or
            “toggled”. When actionable, the entire tag acts as a button.
          </Text>

          <Text>
            By providing an <Strong>onClear</Strong> handler and a{' '}
            <Strong>clearLabel</Strong>, a clear icon is displayed to the right
            of the tag label.
          </Text>

          <Text>
            Providing an <Strong>onAdd</Strong> handler and an{' '}
            <Strong>addLabel</Strong> displays an add icon to the right of the
            tag label.
          </Text>

          <Text>
            Providing an <Strong>onToggle</Strong> handler,{' '}
            <Strong>toggleLabel</Strong>, and <Strong>toggled</Strong> boolean
            turns the tag into a toggle button that switches between an outlined
            and solid filled appearance.
          </Text>

          <Text tone="promote" id="translations">
            <IconLanguage title="Translation hint" titleId="translations" /> The{' '}
            <Strong>aria-label</Strong> and tooltip for the button are
            customised by providing the relevant <Strong>clearLabel</Strong>,{' '}
            <Strong>addLabel</Strong>, or <Strong>toggleLabel</Strong> prop.
          </Text>
        </>
      ),
      Example: ({ setDefaultState, getState, setState }) => {
        const { code, value } = source(
          <>
            {setDefaultState('selected', ['One', 'Two', 'Three'])}
            {setDefaultState('toggled', ['One', 'Three'])}

            <Stack space="large">
              <Stack space="small">
                <Text size="xsmall" tone="secondary">
                  ADDABLE
                </Text>
                <Inline space="small" alignY="center">
                  {['One', 'Two', 'Three', 'Four', 'Five']
                    .filter((tag) => !getState('selected').includes(tag))
                    .map((tag) => (
                      <Tag
                        key={tag}
                        onAdd={() =>
                          setState('selected', [...getState('selected'), tag])
                        }
                        addLabel={`Add "${tag}"`}
                      >
                        {tag}
                      </Tag>
                    ))}
                </Inline>
              </Stack>
              <Stack space="small">
                <Text size="xsmall" tone="secondary">
                  CLEARABLE
                </Text>
                <Inline space="small" alignY="center">
                  {getState('selected').map((selectedTag: string) => (
                    <Tag
                      key={selectedTag}
                      onClear={() => {
                        setState(
                          'selected',
                          getState('selected').filter(
                            (tag: string) => tag !== selectedTag,
                          ),
                        );
                      }}
                      clearLabel={`Clear "${selectedTag}"`}
                    >
                      {selectedTag}
                    </Tag>
                  ))}
                </Inline>
              </Stack>
              <Stack space="small">
                <Text size="xsmall" tone="secondary">
                  TOGGLEABLE
                </Text>
                <Inline space="small" alignY="center">
                  {['One', 'Two', 'Three', 'Four', 'Five'].map((tag) => {
                    const isToggled = getState('toggled').includes(tag);

                    return (
                      <Tag
                        key={tag}
                        toggled={isToggled}
                        onToggle={() =>
                          setState(
                            'toggled',
                            isToggled
                              ? getState('toggled').filter(
                                  (item: string) => item !== tag,
                                )
                              : [...getState('toggled'), tag],
                          )
                        }
                        toggleLabel={`${
                          isToggled ? 'Deselect' : 'Select'
                        } "${tag}"`}
                      >
                        {tag}
                      </Tag>
                    );
                  })}
                </Inline>
              </Stack>
            </Stack>
          </>,
        );

        return {
          code: code.replaceAll(': string', ''),
          value,
        };
      },
    },
    {
      label: 'Interaction patterns',
      description: (
        <Text>
          Use actionable tags to allow users to input data, make selections,
          define search criteria or filter content. Common patterns include
          toggling filters, selecting from a list, or entering text in a form
          field. Below are examples of each.
        </Text>
      ),
    },
    {
      description: (
        <Stack space="large">
          <Heading level="4">Filtering content</Heading>
          <Text>
            Allows users to toggle one or more filter options on and off in
            place.
          </Text>
        </Stack>
      ),
      Example: ({ setDefaultState, getState, setState }) => {
        const { code, value } = source(
          <>
            {setDefaultState('activeFilters', ['Full time', 'Remote'])}

            <Stack space="medium">
              <Inline space="xsmall" alignY="center">
                {[
                  'Full time',
                  'Part time',
                  'Contract/Temp',
                  'Casual/Vacation',
                  'Remote',
                  'Hybrid',
                ].map((filter) => {
                  const isToggled = getState('activeFilters').includes(filter);

                  return (
                    <Tag
                      key={filter}
                      toggled={isToggled}
                      onToggle={() =>
                        setState(
                          'activeFilters',
                          isToggled
                            ? getState('activeFilters').filter(
                                (active: string) => active !== filter,
                              )
                            : [...getState('activeFilters'), filter],
                        )
                      }
                      toggleLabel={`${
                        isToggled ? 'Remove' : 'Apply'
                      } "${filter}" filter`}
                    >
                      {filter}
                    </Tag>
                  );
                })}
              </Inline>
              <Text size="small" tone="secondary">
                {getState('activeFilters').length > 0
                  ? `Active filters: ${getState('activeFilters').join(', ')}`
                  : 'No active filters'}
              </Text>
            </Stack>
          </>,
        );

        return {
          code: code.replaceAll(': string', ''),
          value,
        };
      },
    },
    {
      description: (
        <Stack space="large">
          <Heading level="4">Selecting from a list</Heading>
          <Text>Allows users to select items from a predefined list.</Text>
        </Stack>
      ),
      Example: ({ setDefaultState, getState, setState }) =>
        source(
          <>
            {setDefaultState('selected', [
              'Arabic',
              'English',
              'French',
              'Mandarin',
            ])}
            {setDefaultState('available', [
              'Cantonese',
              'German',
              'Hindi',
              'Indonesian Bahasa',
              'Korean',
              'Maori',
              'Spanish',
              'Urdu',
            ])}
            {/* Create queue of tags to animate */}
            {setDefaultState('newlyAdded', [])}
            {setDefaultState('newlyCleared', [])}
            {/* Define animation CSS */}
            <style>
              {`
@keyframes scaleBounce {
50% { transform: scale(1.1) }
}
.bounce {
animation: 350ms ease-in-out scaleBounce;
}
`}
            </style>

            <Stack space="xlarge">
              <Stack space="small">
                <Text>Available languages</Text>
                {getState('available').length === 0 ? (
                  <Text tone="secondary">No available languages.</Text>
                ) : (
                  <Inline space="xsmall" alignY="center">
                    {getState('available').map((availableTag: string) => (
                      <Box
                        key={availableTag}
                        className={
                          // Add animation class to tag if in the queue
                          getState('newlyCleared').includes(availableTag)
                            ? 'bounce'
                            : undefined
                        }
                      >
                        <Tag
                          key={availableTag}
                          onAdd={() => {
                            setState(
                              'available',
                              getState('available').filter(
                                (tag: string) => tag !== availableTag,
                              ),
                            );

                            setState('selected', [
                              availableTag,
                              ...getState('selected'),
                            ]);

                            // Add tag to animation queue
                            setState('newlyAdded', [
                              availableTag,
                              ...getState('newlyAdded'),
                            ]);
                            // After 400ms (animation is 350ms), remove the tag from the queue
                            setTimeout(() => {
                              setState(
                                'newlyAdded',
                                getState('newlyAdded').filter(
                                  (addedTag: string) =>
                                    addedTag !== availableTag,
                                ),
                              );
                            }, 400);
                          }}
                          addLabel={`Add "${availableTag}"`}
                          id={`add-${availableTag}`}
                        >
                          {availableTag}
                        </Tag>
                      </Box>
                    ))}
                  </Inline>
                )}
              </Stack>

              <Stack space="small">
                <Text>Selected languages</Text>
                {getState('selected').length === 0 ? (
                  <Text tone="secondary">No selected languages.</Text>
                ) : (
                  <Inline space="xsmall" alignY="center">
                    {getState('selected').map((selectedTag: string) => (
                      <Box
                        key={selectedTag}
                        className={
                          // Add animation class to tag if in the queue
                          getState('newlyAdded').includes(selectedTag)
                            ? 'bounce'
                            : undefined
                        }
                      >
                        <Tag
                          onClear={() => {
                            setState(
                              'selected',
                              getState('selected').filter(
                                (tag: string) => tag !== selectedTag,
                              ),
                            );

                            setState('available', [
                              ...getState('available'),
                              selectedTag,
                            ]);

                            // Add tag to animation queue
                            setState('newlyCleared', [
                              selectedTag,
                              ...getState('newlyCleared'),
                            ]);
                            // After 400ms (animation is 350ms), remove the tag from the queue
                            setTimeout(() => {
                              setState(
                                'newlyCleared',
                                getState('newlyCleared').filter(
                                  (clearedTag: string) =>
                                    clearedTag !== selectedTag,
                                ),
                              );
                            }, 400);
                          }}
                          clearLabel={`Clear "${selectedTag}"`}
                          id={`clear-${selectedTag}`}
                        >
                          {selectedTag}
                        </Tag>
                      </Box>
                    ))}
                  </Inline>
                )}
              </Stack>
            </Stack>
          </>,
        ),
    },
    {
      description: (
        <Stack space="large">
          <Heading level="4">Form field input</Heading>
          <Text>
            Allows users to select items from a predefined list, enter their own
            items, or a combination of both. The example below uses{' '}
            <TextLink href="/components/Autosuggest">Autosuggest</TextLink> to
            surface a predefined list, however additional approaches can be
            created using{' '}
            <TextLink href="/components/Dropdown">Dropdown</TextLink> or{' '}
            <TextLink href="/components/TextField">TextField</TextLink>.
          </Text>
        </Stack>
      ),
      Example: ({ setDefaultState, getState, setState, resetState }) =>
        source(
          <>
            {setDefaultState('selected', ['English', 'Indonesian Bahasa'])}
            {setDefaultState(
              'languages',
              [
                'Arabic',
                'Cantonese',
                'English',
                'German',
                'Hindi',
                'Indonesian Bahasa',
                'Korean',
                'Maori',
                'Spanish',
              ].filter((tag) => !getState('selected').includes(tag)),
            )}
            {setDefaultState('language', { text: '' })}

            {/* Create queue of tags to animate */}
            {setDefaultState('newlyAdded', [])}
            {/* Define animation CSS */}
            <style>
              {`
@keyframes scaleBounce {
50% { transform: scale(1.1) }
}
.bounce {
animation: 350ms ease-in-out scaleBounce;
}
`}
            </style>

            <Stack space="small">
              <Autosuggest
                noSuggestionsMessage={
                  getState('selected').length === 9
                    ? 'All languages selected'
                    : 'No matching languages'
                }
                id="Language"
                label="Languages"
                aria-label="Language"
                icon={<IconLanguage />}
                placeholder="Enter a language"
                suggestions={filterSuggestions(
                  getState('languages').map((language: string) => ({
                    text: language,
                    value: language,
                  })),
                )}
                value={getState('language')}
                onChange={(newValue) => {
                  if (getState('languages').includes(newValue.value)) {
                    resetState('language');
                    setState('selected', [
                      ...getState('selected'),
                      newValue.value,
                    ]);

                    // Add tag to animation queue
                    setState('newlyAdded', [
                      newValue.text,
                      ...getState('newlyAdded'),
                    ]);
                    // After 400ms (animation is 350ms), remove the tag from the queue
                    setTimeout(() => {
                      setState(
                        'newlyAdded',
                        getState('newlyAdded').filter(
                          (addedTag: string) => addedTag !== newValue.text,
                        ),
                      );
                    }, 400);
                  } else {
                    setState('language', newValue);
                  }
                }}
              />

              {getState('selected').length === 0 ? (
                <Text tone="secondary">No languages selected.</Text>
              ) : (
                <Inline space="xsmall" alignY="center">
                  {getState('selected').map((selectedTag: string) => (
                    <Box
                      key={selectedTag}
                      className={
                        // Add animation class to tag if in the queue
                        getState('newlyAdded').includes(selectedTag)
                          ? 'bounce'
                          : undefined
                      }
                    >
                      <Tag
                        onClear={() => {
                          setState(
                            'selected',
                            getState('selected').filter(
                              (tag: string) => tag !== selectedTag,
                            ),
                          );
                        }}
                        clearLabel={`Clear "${selectedTag}"`}
                        id={`clear-${selectedTag}`}
                      >
                        {selectedTag}
                      </Tag>
                    </Box>
                  ))}
                </Inline>
              )}
            </Stack>
          </>,
        ),
    },
    {
      label: 'When to use',
      description: (
        <Stack space="xlarge">
          <Stack space="large">
            <Text>Use a Tag:</Text>
            <List space="large">
              <Text>To display discrete pieces of user-provided data</Text>
              <Text>
                To allow users to make selections, define search criteria or
                filter content.
              </Text>
            </List>
          </Stack>
          <Stack space="large">
            <Text>Don&rsquo;t use a Tag:</Text>
            <List space="large">
              <Text>
                To display the status of an object (use a{' '}
                <TextLink href="/components/Badge">Badge</TextLink> instead)
              </Text>
              <Text>
                To perform actions other than “add”, “clear”, or “toggle” (use a{' '}
                <TextLink href="/components/Button">Button</TextLink> instead).
              </Text>
            </List>
          </Stack>
        </Stack>
      ),
    },
    dataAttributeDocs({
      code: `
        <Tag
          data={{ testid: 'tag-1' }}
          // => data-testid="tag-1"
        />
      `,
      supportsNativeSyntax: false,
    }),
  ],
};

export default docs;
