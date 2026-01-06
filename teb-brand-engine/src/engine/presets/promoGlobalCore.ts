import type { Preset } from '@/types/preset';
import { presetSchema } from './preset.schema';

export const PROMO_GLOBAL_CORE: Omit<Preset, 'brand' | 'format' | 'archetype'> = {
  id: 'PROMO_GLOBAL_CORE',

  mode: 'global',
  character: 'promotional',

  background: {
    type: 'brandGradient',
    palette: 'brand',
    motion: 'microDrift',
    contrast: 'medium',
    overlay: { grid: false, dots: false, noise: 0.12, dithering: 0.2 },
  },

  midground: {
    enabled: true,
    bubbles: {
      countMin: 1,
      countMax: 5,
      motion: 'orbital',
      speed: 'veryLow',
      deformation: 'minimal',
      colorMode: 'neutralAuto',
      depth: 'low',
      presence: 'low',
    },
  },

  foreground: {
    typography: { mode: 'strict', align: 'left', safeArea: 'fixed' },
    modules: ['badge', 'title', 'subtitle', 'meta', 'cta', 'logo'],
  },

  constraints: {
    allowEventPalette: false,
    allowPhotoBackground: false,
    allowSequenceContinuity: false,
  },
};

// runtime assert
presetSchema.partial({ brand: true, format: true, archetype: true }).parse(PROMO_GLOBAL_CORE);
