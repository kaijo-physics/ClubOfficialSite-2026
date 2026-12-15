import path from "node:path";

const IMAGE_TYPES = new Map([
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".gif", "image/gif"],
  [".avif", "image/avif"],
]);

export function getImageType(fileName) {
  return IMAGE_TYPES.get(path.extname(fileName).toLowerCase());
}
