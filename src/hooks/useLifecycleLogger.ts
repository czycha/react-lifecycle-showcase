import { useEffect, useRef } from "react";

export function useLifecycleLogger(
  namespace: string,
  enableDebugger: boolean = false
) {
  const renders = useRef(0);
  renders.current++;

  useEffect(() => {
    console.log(`[${namespace}]`, `mounted`);
    if (enableDebugger) {
      debugger;
    }
    return () => {
      console.log(`[${namespace}]`, `unmounted`);
      if (enableDebugger) {
        debugger;
      }
    };
  }, []);

  console.log(`[${namespace}]`, `rendered ${renders.current} times`);
  if (enableDebugger) {
    debugger;
  }
  return renders.current;
}
