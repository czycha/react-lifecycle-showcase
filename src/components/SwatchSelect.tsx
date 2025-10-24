import { Swatch } from "./Swatch";

interface SwatchSelectProps {
  value: string;
  onChange: (value: string) => void;
}

export function SwatchSelect({ value, onChange }: SwatchSelectProps) {
  return (
    <div>
      <label className="inline-block relative">
        <Swatch color={value} />
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0"
        />
      </label>
    </div>
  );
}
