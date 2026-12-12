"use client";
import { useEffect, useState } from "react";
import { trailer } from "@/lib/api";

export default function TrailerModal({ movie, onClose }) {
  const [s, setS] = useState({ loading: true, key: null });
  useEffect(() => {
    let on = true;
    trailer(movie).then((d) => on && setS({ loading: false, key: d.key })).catch(() => on && setS({ loading: false, key: null }));
    return () => { on = false; };
  }, [movie.tmdbId, movie.title]);
  const yt = "https://www.youtube.com/results?search_query=" + encodeURIComponent(`${movie.title} ${movie.year || ""} trailer oficial`);
  return (
    <div className="ov" style={{ zIndex: 30 }} onClick={onClose}>
      <div className="modal" style={{ width: "min(100%,820px)" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <h3 style={{ margin: 0 }}>Trailer: {movie.title}</h3><button className="btn sm" onClick={onClose}>✕</button>
        </div>
        {s.loading && <div className="empty">Carregando trailer...</div>}
        {!s.loading && s.key && <>
          <div className="video"><iframe src={`https://www.youtube-nocookie.com/embed/${s.key}?autoplay=1`} title="Trailer" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen /></div>
          <a className="lnk" style={{ color: "var(--acc)" }} href={`https://www.youtube.com/watch?v=${s.key}`} target="_blank" rel="noopener noreferrer">Abrir no YouTube</a>
        </>}
        {!s.loading && !s.key && (
          <div className="empty">🎞️ Trailer indisponível no momento.<br /><br />
            <a className="btn sm" href={yt} target="_blank" rel="noopener noreferrer">Procurar no YouTube</a></div>
        )}
      </div>
    </div>
  );
}
