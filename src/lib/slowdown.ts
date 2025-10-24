export function slowdown(ms = 100) {
  const now = performance.now();
  while (performance.now() - now < ms) {
    // Do nothing for a bit...
  }
}
