export function isPlaceholder(value: string) {
  const normalized = value.trim();
  return normalized.startsWith("[") && normalized.endsWith("]");
}

export function valueOrFallback(value: string, fallback: string) {
  return isPlaceholder(value) ? fallback : value;
}
