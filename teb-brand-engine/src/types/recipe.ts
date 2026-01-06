export type Brand = 'TM' | 'LO' | 'LP' | 'ED' | 'MIX';
export type ContentMode = 'global' | 'local';
export type Character = 'promotional' | 'lifestyle';
export type Archetype = 'HERO' | 'INFO' | 'SEQUENCE' | 'ANNOUNCEMENT';

export type OutputFormat = '1080x1920' | '1080x1080' | '1200x628';

export type Recipe = {
  brand: Brand;
  mode: ContentMode;
  character: Character;
  archetype: Archetype;
  format: OutputFormat;
  seed: number;
};
