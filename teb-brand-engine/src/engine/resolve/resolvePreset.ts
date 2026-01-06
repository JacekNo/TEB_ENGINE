import type { Recipe } from '@/types/recipe';
import type { Preset } from '@/types/preset';
import { PROMO_GLOBAL_CORE } from '@/engine/presets/promoGlobalCore';
import { LIFESTYLE_LOCAL_PLAYGROUND } from '@/engine/presets/lifestyleLocalPlayground';

function pickBasePreset(recipe: Recipe) {
  // Promotional Global → core
  if (recipe.mode === 'global' && recipe.character === 'promotional') return PROMO_GLOBAL_CORE;

  // Lifestyle Local → playground
  if (recipe.mode === 'local' && recipe.character === 'lifestyle') return LIFESTYLE_LOCAL_PLAYGROUND;

  // fallback (na razie): core
  return PROMO_GLOBAL_CORE;
}

export function resolvePreset(recipe: Recipe): Preset {
  const base = pickBasePreset(recipe);

  // dopięcie kontekstu
  const preset: Preset = {
    ...base,
    brand: recipe.brand,
    format: recipe.format,
    archetype: recipe.archetype,
  };

  // archetype-specific nudges (na razie minimalnie)
  if (recipe.archetype === 'SEQUENCE') {
    // jeśli preset nie wspiera ciągłości, uspokój motion
    if (!preset.constraints.allowSequenceContinuity) {
      preset.background.motion = 'microDrift';
      preset.midground.bubbles.speed = 'veryLow';
    }
  }

  return preset;
}
