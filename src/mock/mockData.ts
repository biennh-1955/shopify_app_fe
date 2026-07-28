import type { CustomizationState } from '../types/customization';
import type { Translation } from '../types/translation';

export const defaultCustomization: CustomizationState = {
  input_width: '250',
  input_height: '40',
  input_border: 'dotted',
  input_border_radius: '1',
  input_background_color: '#ffffff',
  button_variant: 'plain',
  border_width: '1',
  border_color: '#121212',
  button_width: '100',
  button_height: '40',
  button_border: 'dotted',
  button_background_color: '#121212',
  button_text_color: '#ffffff',
  direction: 'horizontal',
  css: '',
};

export const defaultTranslations: Translation[] = [
  {
    locale: 'en',
    language_name: 'English',
    is_default: true,
    translate: { placeholder_text: 'Discount code', button_text: 'Apply' },
  },
  {
    locale: 'zh',
    language_name: 'Chinese',
    translate: { placeholder_text: 'Chinese placeholder_text', button_text: 'Chinese button_text' },
  },
];

export const AVAILABLE_LOCALES = [
  { code: 'vi', name: 'Vietnamese' },
  { code: 'fr', name: 'French' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'es', name: 'Spanish' },
  { code: 'de', name: 'German' },
];