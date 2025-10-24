useEffect(() => {
  if (!targetRef.current) return;
  const observer = new ResizeObserver((entries) => {
    entries.forEach((entry) => {
      const next = getSize(targetRef);
      setSize((current) => {
        if (current?.width === next.width && current?.height === next.height) {
          return current;
        }
        return next;
      });
    });
  });
  observer.observe(targetRef.current);
  return () => observer.disconnect();
}, []);
