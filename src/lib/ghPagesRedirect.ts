/**
 * Restores deep links when landing via public/404.html on GitHub Pages.
 * Call once at app startup (main.tsx).
 */
export function restoreGhPagesRedirect() {
  const redirect = sessionStorage.getItem('gh-pages-redirect')
  if (!redirect) return
  sessionStorage.removeItem('gh-pages-redirect')
  if (redirect !== window.location.pathname + window.location.search + window.location.hash) {
    window.history.replaceState(null, '', redirect)
  }
}
