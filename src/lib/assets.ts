/**
 * Resolve caminhos locais ("/images/...") considerando o base path do deploy
 * (ex.: GitHub Pages em /casa-moscou/). URLs https:// passam direto.
 */
export function assetUrl(path: string): string
export function assetUrl(path: string | null): string | null
export function assetUrl(path: string | null): string | null {
  if (!path) return null
  if (/^https:\/\//.test(path)) return path
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}
