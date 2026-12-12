// Cliente das APIs: chama /api/movies (servidor), que guarda as chaves TMDB/OMDb.
async function get(params) {
  if (process.env.NEXT_PUBLIC_GITHUB_PAGES === "true") {
    throw new Error("A busca de filmes não está disponível nesta prévia do GitHub Pages.");
  }
  const r = await fetch("/api/movies?" + new URLSearchParams(params));
  const d = await r.json();
  if (!r.ok) throw new Error(d.error || "Falha ao consultar a API.");
  return d;
}
export const searchMovies = (q) => get({ action: "search", q });
export const popular = () => get({ action: "popular" });
export const recommend = (ids) => get({ action: "recs", ids: ids.join(",") });
export const details = (id) => get({ action: "details", id });
export const lookup = (q) => get({ action: "lookup", q });
export const trailer = (m) => get({ action: "trailer", ...(m.tmdbId ? { id: m.tmdbId } : { q: m.title, year: m.year || "" }) });
export const category = (slug) => get({ action: "category", slug });
