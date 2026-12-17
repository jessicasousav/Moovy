
"use client";
import { useRef, useState } from "react";
import { Icon } from "@iconify/react";

export const fmt = (m) =>
  m
    ? `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}min`
    : "0h00min";

// Estrelas
export function Stars({ value = 0, onChange, big }) {
  const [hov, setHov] = useState(null),
    [go, setGo] = useState(0),
    ref = useRef(null);

  const at = (e) => {
    const r = ref.current.getBoundingClientRect();
    return Math.min(5, Math.max(1, Math.ceil(((e.clientX - r.left) / r.width) * 5)));
  };

  const shown = hov ?? value;

  return (
    <span
      ref={ref}
      className={"stars" + (big ? " big" : "") + (onChange ? "" : " ro")}
      onMouseMove={onChange ? (e) => setHov(at(e)) : undefined}
      onMouseLeave={onChange ? () => setHov(null) : undefined}
      onClick={
        onChange
          ? (e) => {
              e.stopPropagation();
              const n = at(e);
              onChange(n === value ? 0 : n);
              setHov(null);
              setGo((g) => g + 1);
            }
          : undefined
      }
    >
      <span className="st-base">★★★★★</span>
      <span className="st-fill" style={{ width: shown * 20 + "%" }}>
        <i key={go} className={go ? "go" : ""}>★★★★★</i>
      </span>
    </span>
  );
}

// Poster
export const Poster = ({ m, solo }) => (
  <div
    className={"poster" + (solo ? " solo" : "")}
    style={m.poster ? { backgroundImage: `url(${m.poster})` } : {}}
  >
    {!m.poster && (
      <Icon icon="lucide:clapperboard" width={38} height={38} />
    )}
  </div>
);

// Logo Google
export const GoogleLogo = () => (
  <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

// Card de filme
export function MovieCard({
  m,
  onClick,
  onEdit,
  onRate,
  onWatched,
  hideStars,
  children,
}) {
  const want = m.status === "want";

  return (
    <div className="card" onClick={onClick}>
      <Poster m={m} solo={hideStars || want} />

      {m.imdb && <span className="imdb">IMDb {m.imdb}</span>}

      {onEdit && (
        <button
          className="edit"
          aria-label="Editar filme"
          onClick={(e) => {
            e.stopPropagation();
            onEdit();
          }}
        >
          <Icon icon="lucide:pencil" width={16} />
        </button>
      )}

      {!hideStars &&
        (want ? (
          <>
            <div className="pend">
              <Icon icon="lucide:clock-3" width={15} />
              Ainda não assisti
            </div>

            <button
              className="btn sm mv"
              onClick={(e) => {
                e.stopPropagation();
                onWatched?.();
              }}
            >
              <Icon icon="lucide:arrow-right" width={16} />
              Mover para “Já assisti”
            </button>
          </>
        ) : (
          <div className="bar">
            <Stars value={m.rating} onChange={onRate} />
          </div>
        ))}

      <b>{m.title}</b>
      <small>{hideStars ? m.year : fmt(m.runtime)}</small>

      {children}
    </div>
  );
}
