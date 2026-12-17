"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useRequireAuth } from "@/context/AuthContext";
import { useMovies } from "@/hooks/useMovies";
import { MovieCard } from "@/components/ui";
import Carousel from "@/components/Carousel";
import TrailerModal from "@/components/Trailer";
import { CATS } from "@/lib/categories";
import { searchMovies, recommend, details, category } from "@/lib/api";

import { Icon } from "@iconify/react";

// Fileira de categoria: só busca os filmes quando chega perto da tela (carregamento sob demanda).
function CatRow({ cat, render }) {
  const [items, setItems] = useState(null), ref = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { io.disconnect(); category(cat.slug).then(setItems).catch(() => setItems([])); }
    }, { rootMargin: "500px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [cat.slug]);
  return <div ref={ref}><Carousel id={cat.slug} title={cat.title} icon={cat.icon} items={items} render={render} /></div>;
}

export default function Descobrir() {
  const { user } = useRequireAuth(), { movies, save } = useMovies(user), r = useRouter();
  const [q, setQ] = useState(""), [res, setRes] = useState(null), [term, setTerm] = useState(""), [recs, setRecs] = useState([]);
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(null), [done, setDone] = useState(null), [tr, setTr] = useState(null);
  const owned = new Set(movies.map((m) => m.tmdbId).filter(Boolean));
  const seeds = movies.filter((m) => m.tmdbId && (m.status || "watched") === "watched" && m.rating >= 4).slice(0, 3).map((m) => m.tmdbId).join(",");
  useEffect(() => { if (seeds) recommend(seeds.split(",")).then(setRecs).catch(() => {}); }, [seeds]);
  const search = async (e) => {
    e.preventDefault(); if (!q.trim()) return; setMsg("");
    try { setRes(await searchMovies(q)); setTerm(q.trim()); } catch (x) { setMsg(x.message); }
  };
  const add = async (m, status) => {
    setBusy(m.tmdbId); setMsg("");
    try {
      const d = await details(m.tmdbId);
      await save({ ...d, id: crypto.randomUUID(), status, rating: 0, notes: "", createdAt: Date.now() });
      setDone({ title: d.title, status });
    } catch (x) { setMsg(x.message); }
    setBusy(null);
  };
  const goList = () => { try { sessionStorage.setItem("moovy:aba", done.status); } catch {} r.push("/filmes"); };
  const card = (m) => (
    <MovieCard m={m} hideStars>
      {owned.has(m.tmdbId)
        ? <button className="btn sm" style={{ width: "100%", marginTop: 8 }} disabled>✔ Na sua lista</button>
        : <div className="two">
            <button className="btn sm" disabled={busy === m.tmdbId} onClick={() => add(m, "want")}>{busy === m.tmdbId ? "..." : "＋ Quero ver"}</button>
            <button className="btn sm ghost" disabled={busy === m.tmdbId} onClick={() => add(m, "watched")}>✔ Já vi</button>
          </div>}
      <button className="btn sm ghost" style={{ width: "100%", marginTop: 6 }} onClick={() => setTr(m)}>▶ Trailer</button>
    </MovieCard>
  );
  if (!user) return <main className="empty">Carregando...</main>;
  return (
    <main>
      <form className="tool" onSubmit={search}><div className="search-input">
        <Icon icon="lucide:search" width={19} height={19} />
          <input
            placeholder="Buscar filmes..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
      </div>
  <button className="btn sm">Buscar</button></form>
      {msg && <div className="err" style={{ color: "var(--acc)" }}>{msg}</div>}
      {res && <Carousel id="resultados" title={`Resultados para “${term}”`} icon={<Icon icon="lucide:search" width={20} height={20} />} items={res} render={card}
        action={<button className="btn sm ghost" onClick={() => { setRes(null); setQ(""); }}>Limpar busca</button>} />}
      {recs.filter((m) => !owned.has(m.tmdbId)).length > 0 && <Carousel id="recomendados" title="Recomendados para você" icon={<Icon icon="lucide:star" width={20} height={20} />} items={recs.filter((m) => !owned.has(m.tmdbId))} render={card} />}
      {CATS.map((c) => <CatRow key={c.slug} cat={c} render={card} />)}
      {tr && <TrailerModal movie={tr} onClose={() => setTr(null)} />}
      {done && (
        <div className="ov" onClick={() => setDone(null)}>
          <div className="modal pop" onClick={(e) => e.stopPropagation()}>
            <div className="okic">✓</div>
            <h3>Filme adicionado com sucesso!</h3>
            <p>“{done.title}” foi para <b>{done.status === "want" ? "Quero assistir" : "Já assisti"}</b>.</p>
            <button className="btn" onClick={goList}>Ver minha lista</button>
            <button className="btn ghost" style={{ marginTop: 10 }} onClick={() => setDone(null)}>Continuar navegando</button>
          </div>
        </div>
      )}
    </main>
  );
}
