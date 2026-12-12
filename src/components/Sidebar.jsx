"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATS } from "@/lib/categories";

export default function Sidebar({ open, onClose }) {
  const p = usePathname();
  const nav = [["🎬", "Descobrir", "/descobrir"], ["📽️", "Meus Filmes", "/filmes"]];
  return (
    <aside className={"side" + (open ? " open" : "")}>
      <nav>
        {nav.map(([i, t, h]) => <Link key={h} href={h} onClick={onClose} className={p === h ? "on" : ""}><span>{i}</span>{t}</Link>)}
        <div className="side-h">Categorias</div>
        {CATS.map((c) => <Link key={c.slug} href={`/descobrir#${c.slug}`} onClick={onClose}><span>{c.icon}</span>{c.title}</Link>)}
      </nav>
    </aside>
  );
}
