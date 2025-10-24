export function randomColor() {
  return `#${Math.floor(Math.random() * (256 ** 3 - 1))
    .toString(16)
    .padStart(6, "0")}`;
}
