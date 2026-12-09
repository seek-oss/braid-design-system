export interface AutosuggestTranslations {
  assistiveDescription: string;
  suggestionInstructions: string;
  suggestionsAvailableAnnouncement: (suggestionCount: number) => string;
  noSuggestionsAvailableAnnouncement: string;
  suggestionAutoSelectedAnnouncement: (suggestion: string) => string;
}

export const autosuggest: AutosuggestTranslations = {
  assistiveDescription: 'Suggestions will appear below the field as you type',
  suggestionInstructions:
    'Use up and down arrow keys to navigate. Press enter to select',
  suggestionsAvailableAnnouncement: (suggestionCount) =>
    `${suggestionCount} suggestion${
      suggestionCount === 1 ? '' : 's'
    } available`,
  noSuggestionsAvailableAnnouncement: 'No suggestions available',
  suggestionAutoSelectedAnnouncement: (suggestion) =>
    `Suggestion ${suggestion} is automatically selected`,
};

export interface ChatMessageListTranslations {
  copy: string;
  copySuccess: string;
  feedbackPositive: string;
  feedbackNegative: string;
  jumpToLatest: string;
}

export const chatMessageList: ChatMessageListTranslations = {
  copy: 'Copy',
  copySuccess: 'Copied',
  feedbackPositive: 'Good response',
  feedbackNegative: 'Bad response',
  jumpToLatest: 'Jump to latest',
};
