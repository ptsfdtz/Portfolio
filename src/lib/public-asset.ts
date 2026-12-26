// Next applies basePath to its bundles, but not to files in public/.
export function publicAsset(path: string) {
  return path.startsWith("/") && !path.startsWith("//")
    ? (process.env.NEXT_PUBLIC_BASE_PATH || "") + path
    : path;
}
