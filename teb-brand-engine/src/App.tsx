import { Stage } from '@/engine/render/Stage';
import { ControlPanel } from '@/ui/panel/ControlPanel';

export default function App() {
  return (
    <div className="h-screen w-screen overflow-hidden bg-neutral-950 text-white">
      <div className="absolute inset-0">
        <Stage />
      </div>

      <div className="absolute right-0 top-0">
        <ControlPanel />
      </div>
    </div>
  );
}
