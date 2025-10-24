import { cn } from "@/lib/utils";

export function Swatch({
  color,
  className,
}: {
  color: string;
  className?: string;
}) {
  return (
    <div
      style={{ backgroundColor: color }}
      className={cn(
        "flex items-center justify-center rounded-lg w-[100px] h-[100px]",
        className,
      )}
    >
      <div className="bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">
        {color}
      </div>
    </div>
  );
}
