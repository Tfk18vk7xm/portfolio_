/** Prefix a public asset or absolute app path with Vite BASE_URL. */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  const normalized = path.startsWith('/') ? path.slice(1) : path
  return `${base}${normalized}`
}
