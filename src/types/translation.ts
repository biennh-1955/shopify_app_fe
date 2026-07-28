export interface TranslateContent {
  placeholder_text: string;
  button_text: string;
}

export interface Translation {
  locale: string;
  language_name: string;
  is_default?: boolean;
  translate: TranslateContent;
}