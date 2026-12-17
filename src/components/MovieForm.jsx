
"use client";
import { useState } from "react";
import { Stars } from "./ui";
import { lookup } from "@/lib/api";

export default function MovieForm({ movie, defaultStatus, onSave, onDelete, onClose }) {
  const [m, setM] = useState(movie || {
    title: "",
    year: "",
    runtime: 0,
    rating: 0,
    notes: "",
    poster: "",
    imdb: "",
    status: defaultStatus || "watched"
  });

  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setM({ ...m, [k]: e.target.value });

  const find = async () => {
    if (!m.title.trim()) return setMsg("Digite o título.");

    setBusy(true);
    setMsg("");

    try {
      const r = await lookup(m.title);

      setM({
        ...m,
        tmdbId: r.tmdbId,
        title: r.title,
        year: r.year,
        poster: r.poster,
        runtime: r.runtime,
        imdb: r.imdb
      });

      setMsg("Dados carregados ✔");
    } catch (e) {
      setMsg(e.message);
    }

    setBusy(false);
  };

  return (
    <div className="ov" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3 style={{ marginTop: 0 }}>
          {movie ? "Editar filme" : "Novo filme"}
        </h3>

        <label>Título</label>

        <div className="row">
          <input
            value={m.title}
            onChange={set("title")}
            style={{ flex: 3 }}
          />

          <button
            className="btn sm"
            disabled={busy}
            onClick={find}
            style={{ flex: 1 }}
          >
            {busy ? "Buscando..." : "Buscar"}
          </button>
        </div>

        {msg && (
          <small style={{ color: "var(--acc)" }}>{msg}</small>
        )}

        {/* Prévia do pôster */}
        {m.poster && (
          <div className="movie-preview">
            <img
              src={m.poster}
              alt={`Pôster de ${m.title}`}
              className="movie-preview-poster"
            />

            <div className="movie-preview-info">
              <strong>{m.title}</strong>
              {m.year && <span>{m.year}</span>}
              <small>Prévia do filme</small>
            </div>
          </div>
        )}

        <div className="row">
          <div>
            <label>Ano</label>
            <input value={m.year} onChange={set("year")} />
          </div>

          <div>
            <label>Duração (min)</label>
            <input
              type="number"
              value={m.runtime || ""}
              onChange={(e) =>
                setM({ ...m, runtime: +e.target.value })
              }
            />
          </div>
        </div>

        <label>URL do pôster</label>
        <input value={m.poster} onChange={set("poster")} />

        <label>Lista</label>

        <div className="seg">
          {[["watched", "Já assisti"], ["want", "Quero assistir"]].map(([k, t]) => (
            <button
              key={k}
              type="button"
              className={(m.status || "watched") === k ? "on" : ""}
              onClick={() => setM({ ...m, status: k })}
            >
              {t}
            </button>
          ))}
        </div>

        {(m.status || "watched") === "watched" && (
          <>
            <label>Sua nota</label>
            <Stars
              value={m.rating}
              onChange={(r) => setM({ ...m, rating: r })}
            />
          </>
        )}

        <label>Notas sobre o filme</label>
        <textarea
          rows="5"
          value={m.notes}
          onChange={set("notes")}
        />

        <div className="row" style={{ marginTop: 16 }}>
          <button
            className="btn"
            onClick={() =>
              m.title.trim() &&
              onSave({
                ...m,
                id: m.id || crypto.randomUUID(),
                createdAt: m.createdAt || Date.now()
              })
            }
          >
            Salvar
          </button>

          {movie && (
            <button className="btn ghost" onClick={() => onDelete(m.id)}>
              Excluir
            </button>
          )}

          <button className="btn ghost" onClick={onClose}>
            Cancelar
          </button>
        </div>
      </div>
    </div>
  );
}
