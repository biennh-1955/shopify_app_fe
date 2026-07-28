export type BorderStyle =
  | 'dotted' | 'dashed' | 'solid' | 'double' | 'groove'
  | 'ridge' | 'inset' | 'outset' | 'none' | 'hidden';

export type ButtonVariant =
  | 'plain' | 'primary' | 'secondary' | 'tertiary' | 'monochromePlain';

export type Direction = 'vertical' | 'horizontal';

export interface CustomizationState {
  input_width: string;
  input_height: string;
  input_border: BorderStyle;
  input_border_radius: string;
  input_background_color: string;
  button_variant: ButtonVariant;
  border_width: string;
  border_color: string;
  button_width: string;
  button_height: string;
  button_border: BorderStyle;
  button_background_color: string;
  button_text_color: string;
  direction: Direction;
  css: string;
}

export const BORDER_STYLES: BorderStyle[] = [
  'dotted', 'dashed', 'solid', 'double', 'groove',
  'ridge', 'inset', 'outset', 'none', 'hidden',
];

export const BUTTON_VARIANTS: ButtonVariant[] = [
  'plain', 'primary', 'secondary', 'tertiary', 'monochromePlain',
];