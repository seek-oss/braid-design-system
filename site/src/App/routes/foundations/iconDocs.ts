export const iconographyPath = '/foundations/iconography';

export const isIconDocsName = (name: string) =>
  name.startsWith('Icon') && name !== 'Icon';

export const iconDocsPath = (
  iconName: string,
  page?: 'props' | 'releases' | 'snippets',
) => `${iconographyPath}/${iconName}${page ? `/${page}` : ''}`;

export const legacyIconographyHashMap: Record<string, string> = {
  '#accessibility': '#accessibility',
  '#sizes': '#inline-sizing',
  '#size-inline': '#inline-sizing',
  '#size-block': '#block-sizing',
  '#size-fill': '#fill-sizing',
  '#tones': '#tones',
  '#vertical-alignment': '#vertical-alignment',
  '#using-custom-icons': '#using-custom-icons',
  '#custom-icons-size': '#using-custom-icons',
  '#custom-icons-colour': '#custom-icon-colour',
  '#custom-icons-accessibility': '#accessibility',
};
