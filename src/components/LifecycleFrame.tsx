import { useLifecycleFrameStore } from "@/hooks/useLifecycleFrameStore";
import { useLifecycleLogger } from "@/hooks/useLifecycleLogger";
import { Frame, type FrameProps } from "./Frame";

interface LifecycleFrameProps extends Omit<FrameProps, "title"> {
  namespace: string;
}

export function LifecycleFrame({
  children,
  namespace,
  style,
}: LifecycleFrameProps) {
  const renders = useLifecycleLogger(namespace);
  const { isEnabled } = useLifecycleFrameStore();

  return (
    <Frame
      title={`Renders: ${renders}`}
      style={{
        borderWidth: isEnabled ? "1px" : "0px",
        padding: isEnabled ? "10px" : "0px",
        borderStyle: "dashed",
        ...style,
      }}
      titleStyle={isEnabled ? undefined : { display: "none" }}
    >
      {children}
    </Frame>
  );
}
