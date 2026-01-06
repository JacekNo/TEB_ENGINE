import type { Preset } from '@/types/preset';
import type { Brand } from '@/types/recipe';
import { brandBase, eventBase } from './palettes';

export function resolveBackgroundColors(args: {
  preset: Preset;
  brand: Brand;
  seed: number;
  eventType?: keyof typeof eventBase;
}) {
  const { preset, brand, eventType } = args;

  if (preset.background.palette === 'event') {
    const ev = eventBase[eventType ?? 'generic'];
    return { a: ev.a, b: ev.b };
  }

  const br = brandBase[brand];
  return { a: br.a, b: br.b };
}
