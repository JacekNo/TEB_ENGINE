import type { Archetype, Brand, Character, ContentMode, OutputFormat } from './recipe';

export type BackgroundType = 'brandGradient' | 'neutralSolid' | 'gradient' | 'gradientLight' | 'photo' | 'hybrid';
export type PaletteType = 'brand' | 'event';

export type MotionProfile = 'none' | 'microDrift' | 'ambientFlow';

export type Preset = {
  id: string;

  // kontekst
  brand: Brand;
  mode: ContentMode;
  character: Character;
  archetype: Archetype;
  format: OutputFormat;

  background: {
    type: BackgroundType;
    palette: PaletteType;
    motion: MotionProfile;
    contrast: 'low' | 'medium';
    overlay: {
      grid: boolean;
      dots: boolean;
      noise: number; // 0..1
      dithering: number; // 0..1
    };
  };

  midground: {
    enabled: boolean;
    bubbles: {
      countMin: number;
      countMax: number;
      motion: 'orbital' | 'flowField';
      speed: 'veryLow' | 'low' | 'medium';
      deformation: 'minimal' | 'subtle';
      colorMode: 'neutralAuto' | 'auto';
      depth: 'low' | 'medium' | 'high';
      presence: 'low' | 'medium' | 'high';
    };
  };

  foreground: {
    typography: {
      mode: 'strict' | 'relaxed';
      align: 'left' | 'center';
      safeArea: 'fixed' | 'dynamic';
    };
    modules: Array<'badge' | 'hook' | 'title' | 'subtitle' | 'meta' | 'list' | 'steps' | 'cta' | 'logo'>;
  };

  constraints: {
    allowEventPalette: boolean;
    allowPhotoBackground: boolean;
    allowSequenceContinuity: boolean;
  };
};
