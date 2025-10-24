import type { PropsWithChildren } from "react";
import type { PropsWithStyle } from "@/lib/types";

export type FrameProps = PropsWithStyle<
  PropsWithChildren<{
    title: string;
    titleStyle?: React.CSSProperties;
  }>
>;

export function Frame({ children, title, style, titleStyle }: FrameProps) {
  return (
    <div>
      <div
        className="text-left p-4 bg-primary text-primary-foreground"
        style={titleStyle}
      >
        {title}
      </div>
      <div className="p-4 border border-primary" style={style}>
        {children}
      </div>
    </div>
  );
}
