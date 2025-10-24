import { createFileRoute } from "@tanstack/react-router";
import { useLayoutEffect, useRef, useState } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { slowdown } from "@/lib/slowdown";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/4")({
  component: Part4,
});

function getSize(targetRef: React.RefObject<HTMLDivElement>) {
  if (targetRef.current) {
    return {
      width: targetRef.current.getBoundingClientRect().width,
      height: targetRef.current.getBoundingClientRect().height,
    };
  }
  return null;
}

function Part4() {
  const targetRef = useRef<HTMLDivElement>(null!);

  const [size, setSize] = useState<{
    width: number;
    height: number;
  } | null>(null);

  slowdown(1000);

  useLayoutEffect(() => {
    if (targetRef.current) {
      setSize(getSize(targetRef));
    }
  }, []);

  const sizeText = size
    ? `${Math.round(size.width)}x${Math.round(size.height)}`
    : "0x0";
  console.log(sizeText);
  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="max-w-md rounded-lg border md:min-w-[450px]"
    >
      <ResizablePanel defaultSize={50}>
        <div
          className={"flex h-[200px] items-center justify-center p-6"}
          ref={targetRef}
        >
          <span
            className={cn(
              "font-semibold font-mono",
              size == null && "text-red-500",
            )}
          >
            {sizeText}
          </span>
        </div>
      </ResizablePanel>
      <ResizableHandle />
      <ResizablePanel defaultSize={50}>
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel defaultSize={25}>
            <div className="flex h-full items-center justify-center p-6">
              <span className="font-semibold font-mono"></span>
            </div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={75}>
            <div className="flex h-full items-center justify-center p-6">
              <span className="font-semibold font-mono"></span>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
