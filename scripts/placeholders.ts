/** Returns the dotted path of every string value that starts with "TODO:". */
export function findPlaceholders(value: unknown, path: string[] = []): string[] {
  if (typeof value === 'string') {
    return value.startsWith('TODO:') ? [path.join('.')] : [];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => findPlaceholders(item, [...path, String(index)]));
  }
  if (typeof value === 'object' && value !== null) {
    return Object.entries(value).flatMap(([key, child]) => findPlaceholders(child, [...path, key]));
  }
  return [];
}
