"use client";
import { useRef } from "react";
import { Icon } from "@iconify/react";

// Uma fileira estilo Netflix: arrasta com mouse/toque, tem setas e volta ao início/fim ao chegar na ponta.
export default function Carousel({ id, title, icon, items, render, action }) {
  const ref = useRef(null), d = useRef({ down: false, x: 0, left: 0, moved: false });
  const go = (dir) => {
    const el = ref.current, max = el.scrollWidth - el.clientWidth;
    if (dir > 0 && el.scrollLeft >= max - 4) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir < 0 && el.scrollLeft <= 4) el.scrollTo({ left: max, behavior: "smooth" });
    else el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };
  const down = (e) => { d.current = { down: true, x: e.pageX, left: ref.current.scrollLeft, moved: false }; };
  const move = (e) => {
    const s = d.current; if (!s.down) return;
    const dx = e.pageX - s.x;
    if (Math.abs(dx) > 5) { s.moved = true; ref.current.classList.add("drag"); }
    ref.current.scrollLeft = s.left - dx;
  };
  const end = () => { d.current.down = false; ref.current?.classList.remove("drag"); };
  const click = (e) => { if (d.current.moved) { e.preventDefault(); e.stopPropagation(); d.current.moved = false; } };
  return (
    <section id={id} className="rowsec">
      <div className="rowhead">
        <h2 className="rowtitle">
          {icon && (
            typeof icon === "string"
              ? <Icon icon={icon} width={20} height={20} />
              : icon
          )}
          {title}
        </h2>
        {action}
      </div>
      <div className="car">
        {items?.length > 0 && <button className="arr l" onClick={() => go(-1)} aria-label="Anterior">‹</button>}
        <div className="track" ref={ref} onMouseDown={down} onMouseMove={move} onMouseUp={end} onMouseLeave={end} onClickCapture={click}>
          {items === null && Array.from({ length: 8 }, (_, i) => <div className="slide" key={i}><div className="poster skel solo" /></div>)}
          {items?.map((m, i) => <div className="slide" key={(m.tmdbId || m.id) + "-" + i}>{render(m)}</div>)}
          {items?.length === 0 && <div className="empty" style={{ padding: 20 }}>Nada por aqui ainda.</div>}
        </div>
        {items?.length > 0 && <button className="arr r" onClick={() => go(1)} aria-label="Próximo">›</button>}
      </div>
    </section>
  );
}
