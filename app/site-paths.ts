const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function sitePath(path: "/" | "/style-atlas") {
  if (path === "/") return basePath || "/";
  return `${basePath}${path}`;
}
