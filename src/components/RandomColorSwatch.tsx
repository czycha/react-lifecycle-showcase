import { randomColor } from "@/lib/randomColor";
import { Swatch } from "./Swatch";

export function RandomColorSwatch() {
  return <Swatch color={randomColor()} />;
}
