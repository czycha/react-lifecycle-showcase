import { createFileRoute } from "@tanstack/react-router";
import { Minus, Plus, Rainbow } from "lucide-react";
import { useState } from "react";
import { LifecycleFrame } from "@/components/LifecycleFrame";
import { RandomColorSwatch } from "@/components/RandomColorSwatch";
import { Title } from "@/components/Title";
import { ToggleLifecycleFrame } from "@/components/ToggleLifecycleFrame";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { repeat } from "@/lib/repeat";

export const Route = createFileRoute("/3")({
  component: Part3,
});

function Part3() {
  const [colorCount, setColorCount] = useState(1);
  const addColor = () => {
    setColorCount(colorCount + 1);
  };
  const addManyColors = () => {
    for (let i = 0; i < 10; i++) {
      addColor();
    }
  };
  const removeColor = () => {
    setColorCount(colorCount - 1);
  };

  return (
    <LifecycleFrame
      namespace="parent"
      style={{ display: "flex", flexDirection: "column", gap: "10px" }}
    >
      <Title>Create a random color palette</Title>
      <ButtonGroup>
        <Button type="button" onClick={addColor} size="icon" variant="outline">
          <Plus />
        </Button>
        <Button
          type="button"
          onClick={addManyColors}
          size="icon"
          variant="outline"
          className="hidden"
        >
          <Rainbow />
        </Button>
        <Button
          type="button"
          onClick={removeColor}
          disabled={colorCount <= 1}
          size="icon"
          variant="outline"
        >
          <Minus />
        </Button>
      </ButtonGroup>
      <div style={{ display: "flex", gap: "5px", flexWrap: "wrap" }}>
        {repeat(colorCount, (index) => (
          <LifecycleFrame namespace={`color.${index}`}>
            <RandomColorSwatch />
          </LifecycleFrame>
        ))}
      </div>

      <ToggleLifecycleFrame />
    </LifecycleFrame>
  );
}
