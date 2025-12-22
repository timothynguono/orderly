export function generateId(prefix = 'prod') {
  return `${prefix}_${Date.now().toString(36)}`;
}
