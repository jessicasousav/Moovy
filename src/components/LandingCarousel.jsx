"use client";
import { useEffect, useState } from "react";
import { Poster, Stars } from "./ui";
import { category } from "@/lib/api";

// Exemplos mostrados se a API não estiver configurada ou não responder.
const FALLBACK = ["Interestelar", "Parasita", "Matrix", "O Poderoso Chefão", "Pulp Fiction", "Cidade de Deus", "Amélie Poulain", "Clube da Luta"]
  .map((title, i) => ({ tmdbId: "f" + i, title, year: "", poster: "" }));
const RATES = [5, 4, 5, 3, 4, 5, 4];

// Carrossel automático e infinito, só com cards, que some suavemente nas pontas (fade).
export default function LandingCarousel() {
  const [items, setItems] = useState(null);
  useEffect(() => {
    let on = true;
    category("em-alta").then((r) => on && setItems(r.length ? r.slice(0, 14) : FALLBACK)).catch(() => on && setItems(FALLBACK));
    return () => { on = false; };
  }, []);
  if (!items) return <div className="mq" style={{ minHeight: 300 }} aria-hidden="true" />;
  const half = (k) => (
    <div className="mq-half" key={k} aria-hidden={k === "b"}>
      {items.map((m, i) => (
        <div className="mq-card" key={m.tmdbId + k}>
          <Poster m={m} />
          <div className="bar"><Stars value={RATES[i % RATES.length]} /></div>
          <b>{m.title}</b>{m.year && <small>{m.year}</small>}
        </div>
      ))}
    </div>
  );
  return (
    <div className="mq" aria-label="Exemplos de filmes na plataforma">
      <div className="mq-track" style={{ "--d": items.length * 4 + "s" }}>{half("a")}{half("b")}</div>
    </div>
  );
}
