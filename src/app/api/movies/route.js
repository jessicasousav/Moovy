import { CATS } from "@/lib/categories";
// Route Handler: roda no servidor, então TMDB_API_KEY e OMDB_API_KEY nunca chegam ao navegador.
const TMDB = "https://api.themoviedb.org/3";
const tmdb = async (path, q = {}) => {
  const r = await fetch(`${TMDB}${path}?` + new URLSearchParams({ api_key: process.env.TMDB_API_KEY, language: "pt-BR", ...q }), { next: { revalidate: 3600 } });
  if (!r.ok) throw new Error("TMDB");
  return r.json();
};
const map = (m) => ({
  tmdbId: m.id, title: m.title, year: (m.release_date || "").slice(0, 4), overview: m.overview || "",
  poster: m.poster_path ? `https://image.tmdb.org/t/p/w342${m.poster_path}` : "",
});
async function details(id) {
  const d = await tmdb(`/movie/${id}`);
  const out = { ...map(d), runtime: d.runtime || 0, imdb: "" };
  if (d.imdb_id && process.env.OMDB_API_KEY) {
    try {
      const o = await (await fetch(`https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${d.imdb_id}`)).json();
      if (o.imdbRating && o.imdbRating !== "N/A") out.imdb = o.imdbRating;
    } catch {}
  }
  return out;
}
export async function GET(req) {
  const sp = req.nextUrl.searchParams, a = sp.get("action");
  if (!process.env.TMDB_API_KEY) return Response.json({ error: "Configure TMDB_API_KEY no .env.local." }, { status: 500 });
  try {
    if (a === "search") return Response.json((await tmdb("/search/movie", { query: sp.get("q") || "" })).results.slice(0, 18).map(map));
    if (a === "popular") return Response.json((await tmdb("/movie/popular")).results.slice(0, 18).map(map));
    if (a === "recs") {
      const lists = await Promise.all((sp.get("ids") || "").split(",").slice(0, 3).map((id) => tmdb(`/movie/${id}/recommendations`)));
      const seen = new Map();
      lists.flatMap((l) => l.results).forEach((m) => seen.set(m.id, m));
      return Response.json([...seen.values()].slice(0, 12).map(map));
    }
    if (a === "details") return Response.json(await details(sp.get("id")));
    if (a === "lookup") {
      const first = (await tmdb("/search/movie", { query: sp.get("q") || "" })).results[0];
      if (!first) return Response.json({ error: "Filme não encontrado." }, { status: 404 });
      return Response.json(await details(first.id));
    }
    if (a === "category") {
      const c = CATS.find((x) => x.slug === sp.get("slug"));
      if (!c) return Response.json({ error: "Categoria inválida." }, { status: 400 });
      if (c.popular) return Response.json((await tmdb("/movie/popular")).results.slice(0, 20).map(map));
      const q = { sort_by: "popularity.desc", "vote_count.gte": "50" };
      if (c.genres) q.with_genres = c.genres;
      if (c.company) q.with_companies = (await tmdb("/search/company", { query: c.company })).results[0]?.id;
      if (c.keywords) {
        const ids = await Promise.all(c.keywords.map((k) => tmdb("/search/keyword", { query: k }).then((r) => r.results[0]?.id)));
        q.with_keywords = ids.filter(Boolean).join("|");
      }
      return Response.json((await tmdb("/discover/movie", q)).results.slice(0, 20).map(map));
    }
    if (a === "trailer") {
      let id = sp.get("id");
      if (!id) {
        const q = { query: sp.get("q") || "" };
        if (sp.get("year")) q.year = sp.get("year");
        id = (await tmdb("/search/movie", q)).results[0]?.id;
      }
      let key = null;
      for (const language of id ? ["pt-BR", "en-US"] : []) {
        const t = ((await tmdb(`/movie/${id}/videos`, { language })).results || []).filter((v) => v.site === "YouTube" && v.type === "Trailer");
        const pick = t.find((v) => v.official) || t[0];
        if (pick) { key = pick.key; break; }
      }
      return Response.json({ key });
    }
    return Response.json({ error: "Ação inválida." }, { status: 400 });
  } catch {
    return Response.json({ error: "Falha ao consultar a API." }, { status: 502 });
  }
}
