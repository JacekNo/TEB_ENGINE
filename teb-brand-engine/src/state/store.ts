import { create } from 'zustand';
import type { Recipe } from '@/types/recipe';

type Content = {
  headline?: string;
  title?: string;
  meta?: { date?: string; time?: string; location?: string };
  steps?: Array<{ title?: string; body?: string }>;
  cta?: string;
};

type AppState = {
  recipe: Recipe;
  content: Content;

  setRecipe: (partial: Partial<Recipe>) => void;
  setContent: (partial: Partial<Content>) => void;
  randomizeSeed: () => void;
};

export const useAppStore = create<AppState>((set) => ({
  recipe: {
    brand: 'TM',
    mode: 'local',
    character: 'lifestyle',
    archetype: 'HERO',
    format: '1080x1920',
    seed: 1337,
  },
  content: {
    headline: 'Witaj szkoło!',
  },

  setRecipe: (partial) => set((s) => ({ recipe: { ...s.recipe, ...partial } })),
  setContent: (partial) => set((s) => ({ content: { ...s.content, ...partial } })),
  randomizeSeed: () =>
    set((s) => ({ recipe: { ...s.recipe, seed: Math.floor(Math.random() * 1_000_000_000) } })),
}));
