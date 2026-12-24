export function instagramUrl(handle: string) {
  return `https://instagram.com/${handle.replace(/^@/, "")}`;
}

export function lineUrl(value: string) {
  return value.startsWith("http") ? value : `https://line.me/R/ti/p/${encodeURIComponent(value)}`;
}
