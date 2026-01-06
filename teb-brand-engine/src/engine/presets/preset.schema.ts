import { z } from 'zod';

export const presetSchema = z.object({
  id: z.string(),

  brand: z.enum(['TM', 'LO', 'LP', 'ED', 'MIX']),
  mode: z.enum(['global', 'local']),
  character: z.enum(['promotional', 'lifestyle']),
  archetype: z.enum(['HERO', 'INFO', 'SEQUENCE', 'ANNOUNCEMENT']),
  format: z.enum(['1080x1920', '1080x1080', '1200x628']),

  background: z.object({
    type: z.enum(['brandGradient', 'neutralSolid', 'gradient', 'gradientLight', 'photo', 'hybrid']),
    palette: z.enum(['brand', 'event']),
    motion: z.enum(['none', 'microDrift', 'ambientFlow']),
    contrast: z.enum(['low', 'medium']),
    overlay: z.object({
      grid: z.boolean(),
      dots: z.boolean(),
      noise: z.number().min(0).max(1),
      dithering: z.number().min(0).max(1),
    }),
  }),

  midground: z.object({
    enabled: z.boolean(),
    bubbles: z.object({
      countMin: z.number().int().min(0),
      countMax: z.number().int().min(0),
      motion: z.enum(['orbital', 'flowField']),
      speed: z.enum(['veryLow', 'low', 'medium']),
      deformation: z.enum(['minimal', 'subtle']),
      colorMode: z.enum(['neutralAuto', 'auto']),
      depth: z.enum(['low', 'medium', 'high']),
      presence: z.enum(['low', 'medium', 'high']),
    }),
  }),

  foreground: z.object({
    typography: z.object({
      mode: z.enum(['strict', 'relaxed']),
      align: z.enum(['left', 'center']),
      safeArea: z.enum(['fixed', 'dynamic']),
    }),
    modules: z.array(z.enum(['badge', 'hook', 'title', 'subtitle', 'meta', 'list', 'steps', 'cta', 'logo'])),
  }),

  constraints: z.object({
    allowEventPalette: z.boolean(),
    allowPhotoBackground: z.boolean(),
    allowSequenceContinuity: z.boolean(),
  }),
});
