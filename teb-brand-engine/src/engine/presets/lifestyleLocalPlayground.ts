import type { Preset } from '@/types/preset';
import { presetSchema } from './preset.schema';

export const LIFESTYLE_LOCAL_PLAYGROUND: Omit<Preset, 'brand' | 'format' | 'archetype'> = {
  id: 'LIFESTYLE_LOCAL_PLAYGROUND',

  mode: 'local',
  character: 'lifestyle',

  background: {
    type: 'gradient',
    palette: 'event',
    motion: 'ambientFlow',
    contrast: 'low',
    overlay: { grid: false, dots: false, noise: 0.18, dithering: 0.35 },
  },

  midground: {
    enabled: true,
    bubbles: {
      countMin: 3,
      countMax: 12,
      motion: 'flowField',
      speed: 'medium',
      deformation: 'subtle',
      colorMode: 'auto',
      depth: 'high',
      presence: 'high',
    },
  },

  foreground: {
    typography: { mode: 'relaxed', align: 'center', safeArea: 'dynamic' },
    modules: ['badge', 'hook', 'title', 'meta', 'list', 'steps', 'cta', 'logo'],
  },

  constraints: {
    allowEventPalette: true,
    allowPhotoBackground: true,
    allowSequenceContinuity: true,
  },
};

presetSchema.partial({ brand: true, format: true, archetype: true }).parse(LIFESTYLE_LOCAL_PLAYGROUND);
