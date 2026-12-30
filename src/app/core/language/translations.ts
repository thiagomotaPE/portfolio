import pt from '../../../database/lang/pt.json';
import en from '../../../database/lang/en.json';

export type Language = 'pt-br' | 'en-us';

type Labels = Record<string, string>;

export type Texts = typeof pt & {
  skills: { categories: Labels; skillNames: Partial<Labels> };
  experience: { roles: Labels; skills: Labels };
};

export const translations: Record<Language, Texts> = {
  'pt-br': pt,
  'en-us': en,
};
