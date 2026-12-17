
"use client";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@iconify/react";
import { useRequireAuth } from "@/context/AuthContext";
import { useMovies } from "@/hooks/useMovies";
import { MovieCard, Stars } from "@/components/ui";
import MovieForm from "@/components/MovieForm";
import MovieModal from "@/components/MovieModal";

const st = (m) => m.status || "watched";

const SORTS = {
  recent: ["Adicionados recentemente", (a, b) => (b.createdAt || 0) - (a.createdAt || 0)],
  oldest: ["Adicionados há mais tempo", (a, b) => (a.createdAt || 0) - (b.createdAt || 0)],
  az: ["Nome (A → Z)", (a, b) => a.title.localeCompare(b.title, "pt-BR")],
  za: ["Nome (Z → A)", (a, b) => b.title.localeCompare(a.title, "pt-BR")],
  rateHi: ["Nota (maior → menor)", (a, b) => (b.rating || 0) - (a.rating || 0)],
  rateLo: ["Nota (menor → maior)", (a, b) => (a.rating || 0) - (b.rating || 0)],
  durHi: ["Duração (mais longos)", (a, b) => (b.runtime || 0) - (a.runtime || 0)],
  durLo: ["Duração (mais curtos)", (a, b) => (a.runtime || 0) - (b.runtime || 0)],
  yearNew: ["Lançamento (mais novos)", (a, b) => (+b.year || 0) - (+a.year || 0)],
  yearOld: ["Lançamento (mais antigos)", (a, b) => (+a.year || 0) - (+b.year || 0)],
};

export default function MeusFilmes() {
  const { user } = useRequireAuth();
  const { movies, save, remove } = useMovies(user);

  const [aba, setAba] = useState("watched");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("recent");
  const [form, setForm] = useState(null);
  const [sel, setSel] = useState(null);
  const [moving, setMoving] = useState(null);
  const [mr, setMr] = useState(0);

  useEffect(() => {
    try {
      const a = sessionStorage.getItem("moovy:aba");
      if (a) {
        setAba(a);
        sessionStorage.removeItem("moovy:aba");
      }
    } catch {}
  }, []);

  const cur = movies.find((m) => m.id === sel);
  const count = (s) => movies.filter((m) => st(m) === s).length;

  const list = useMemo(
    () =>
      movies
        .filter(
          (m) =>
            st(m) === aba &&
            m.title.toLowerCase().includes(q.toLowerCase())
        )
        .sort(SORTS[sort][1]),
    [movies, aba, q, sort]
  );

  const confirmMove = () => {
    save({ ...moving, status: "watched", rating: mr });
    setMoving(null);
  };

  if (!user) return <main className="empty">Carregando...</main>;

  return (
    <main>
      <div className="tool">
        <div className="search-input">
          <Icon icon="lucide:search" width={19} height={19} />
          <input
            placeholder="Buscar filme..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>

        <div className="sort-control">
          <Icon icon="lucide:arrow-down-wide-narrow" width={18} />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Ordenar filmes"
          >
            {Object.entries(SORTS).map(([k, [t]]) => (
              <option key={k} value={k}>{t}</option>
            ))}
          </select>
        </div>

        <button className="btn sm" onClick={() => setForm({})}>
          <Icon icon="lucide:plus" width={17} />
          Novo
        </button>
      </div>

      <h2 className="center">Meus Filmes</h2>

      <div className="center">
        <div className="seg">
          <button
            className={aba === "watched" ? "on" : ""}
            onClick={() => setAba("watched")}
          >
            <Icon icon="lucide:circle-check" width={16} />
            Já assisti ({count("watched")})
          </button>

          <button
            className={aba === "want" ? "on" : ""}
            onClick={() => setAba("want")}
          >
            <Icon icon="lucide:bookmark" width={16} />
            Quero assistir ({count("want")})
          </button>
        </div>
      </div>

      <div style={{ height: 20 }} />

      {list.length ? (
        <div className="grid">
          {list.map((m) => (
            <MovieCard
              key={m.id}
              m={{ ...m, status: st(m) }}
              onClick={() => setSel(m.id)}
              onEdit={() => setForm(m)}
              onRate={(r) => save({ ...m, rating: r })}
              onWatched={() => {
                setMoving(m);
                setMr(0);
              }}
            />
          ))}
        </div>
      ) : (
        <div className="empty">
          {q
            ? "Nenhum filme encontrado."
            : movies.length
              ? aba === "want"
                ? "Nada na lista “Quero assistir” ainda."
                : "Você ainda não marcou nenhum filme como assistido."
              : "Você ainda não cadastrou filmes. Use “Novo” ou a aba Descobrir."}
        </div>
      )}

      {cur && !form && (
        <MovieModal
          movie={{ ...cur, status: st(cur) }}
          onClose={() => setSel(null)}
          onEdit={() => setForm(cur)}
          onRate={(r) => save({ ...cur, rating: r })}
        />
      )}

      {form && (
        <MovieForm
          movie={form.id ? form : null}
          defaultStatus={aba}
          onClose={() => setForm(null)}
          onSave={(m) => {
            save(m);
            setForm(null);
          }}
          onDelete={(id) => {
            remove(id);
            setForm(null);
          }}
        />
      )}

      {moving && (
        <div className="ov" onClick={() => setMoving(null)}>
          <div className="modal pop" onClick={(e) => e.stopPropagation()}>
            <div className="move-icon">
              <Icon icon="lucide:clapperboard" width={30} />
            </div>

            <h3>Adicionar nota</h3>

            <p>
              Como foi assistir “{moving.title}”?
              <br />
              <small>(a nota é opcional)</small>
            </p>

            <div style={{ margin: "0 0 20px" }}>
              <Stars big value={mr} onChange={setMr} />
            </div>

            <button className="btn" onClick={confirmMove}>
              <Icon icon="lucide:check" width={17} />
              Mover para “Já assisti”
            </button>

            <button
              className="btn ghost"
              style={{ marginTop: 10 }}
              onClick={() => setMoving(null)}
            >
              <Icon icon="lucide:x" width={17} />
              Cancelar
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
