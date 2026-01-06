import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/state/store';
import { resolvePreset } from '@/engine/resolve/resolvePreset';

export function ControlPanel() {
  const recipe = useAppStore((s) => s.recipe);
  const setRecipe = useAppStore((s) => s.setRecipe);

  const preset = resolvePreset(recipe);

  return (
    <div className="w-[320px] p-4">
      <Card>
        <CardContent className="space-y-3 p-4">
          <div className="text-sm font-medium">Debug Panel</div>

          <div className="text-xs opacity-70">
            Preset: <b>{preset.id}</b>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={() =>
                setRecipe({
                  mode: recipe.mode === 'global' ? 'local' : 'global',
                })
              }
            >
              {recipe.mode}
            </Button>

            <Button
              variant="outline"
              onClick={() =>
                setRecipe({
                  character:
                    recipe.character === 'promotional'
                      ? 'lifestyle'
                      : 'promotional',
                })
              }
            >
              {recipe.character}
            </Button>
            <Button variant="outline" onClick={() => setRecipe({ brand: recipe.brand === 'TM' ? 'LO' : 'TM' })}>
            {recipe.brand}
            </Button>

          </div>
        </CardContent>
      </Card>
    </div>
  );
}
