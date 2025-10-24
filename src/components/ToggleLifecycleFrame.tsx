import { useLifecycleFrameStore } from "@/hooks/useLifecycleFrameStore";
import { Label } from "./ui/label";
import { Switch } from "./ui/switch";

export function ToggleLifecycleFrame() {
  const { toggle, isEnabled } = useLifecycleFrameStore();
  return (
    <div className="fixed bottom-4 right-4">
      <div className="flex items-center space-x-2">
        <Switch
          id="airplane-mode"
          checked={isEnabled}
          onCheckedChange={toggle}
        />
        <Label htmlFor="airplane-mode">Lifecycle Frames</Label>
      </div>
    </div>
  );
}
