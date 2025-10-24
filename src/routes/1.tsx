import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Frame } from "@/components/Frame";
import { SwatchSelect } from "@/components/SwatchSelect";
import { Title } from "@/components/Title";
import { useLifecycleLogger } from "@/hooks/useLifecycleLogger";
import { randomColor } from "@/lib/randomColor";

export const Route = createFileRoute("/1")({
  component: Part1,
});

function Part1() {
  const [value, setValue] = useState(() => randomColor());
  const renders = useLifecycleLogger("part-1");

  return (
    <Frame
      title={`Renders: ${renders}`}
      style={{ display: "flex", flexDirection: "column", gap: "10px" }}
    >
      <Title>Select a color</Title>
      <SwatchSelect value={value} onChange={setValue} />
    </Frame>
  );
}
