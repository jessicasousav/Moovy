"use client";
import { useState } from "react";
import { Stars, Poster, fmt } from "./ui";
import TrailerModal from "./Trailer";

export default function MovieModal({ movie: c, onClose, onEdit, onRate }) {
  const [tr, setTr] = useState(false);
  return (
    <>
      <div className="ov" onClick={onClose}>
        <div className="modal" style={{ width: "min(100%,760px)" }} onClick={(e) => e.stopPropagation()}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
            <h2 style={{ margin: 0 }}>{c.title} {c.year && <small style={{ color: "var(--mut)", fontWeight: 400 }}>({c.year})</small>}</h2>
            <button className="btn sm" onClick={onClose}>✕</button>
          </div>
          <div className="detail" style={{ marginTop: 16 }}>
            <div style={{ maxWidth: 260, width: "100%", margin: "auto" }}>
              <Poster m={c} />
              {c.status === "want" ? <div className="pend" style={{ marginTop: 10 }}>🕒 Ainda não assisti</div> : <div className="bar"><Stars value={c.rating} onChange={onRate} /></div>}
              <small style={{ display: "block", textAlign: "center", color: "var(--mut)", marginTop: 4 }}>{fmt(c.runtime)}</small>
            </div>
            <div>
              <p style={{ marginTop: 0 }}>{c.imdb ? <>Nota IMDb: <b style={{ color: "#f5c518" }}>{c.imdb}/10</b></> : "Sem nota do IMDb."}</p>
              <h3>Notas sobre o filme</h3>
              <div className="notes">{c.notes || "Você ainda não escreveu sua opinião."}</div>
              <div className="row" style={{ marginTop: 16, justifyContent: "flex-start" }}>
                <button className="btn sm" style={{ flex: "none" }} onClick={() => setTr(true)}>▶ Trailer</button>
                <button className="btn sm ghost" style={{ flex: "none" }} onClick={onEdit}>✎ Editar</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {tr && <TrailerModal movie={c} onClose={() => setTr(false)} />}
    </>
  );
}
