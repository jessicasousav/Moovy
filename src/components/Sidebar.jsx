"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CATS } from "@/lib/categories";

import { Icon } from "@iconify/react";

export default function Sidebar({ open, onClose }) {
  const p = usePathname();
  const nav = [["lucide:clapperboard", "Descobrir", "/descobrir"], ["lucide:bookmark-check", "Meus Filmes", "/filmes"]];
  return (
    <aside className={"side" + (open ? " open" : "")}>
      <nav>
        {nav.map(([i, t, h]) => <Link key={h} href={h} onClick={onClose} className={p === h ? "on" : ""}><span><Icon icon={i} width={18} height={18} /></span>{t}</Link>)}
        <div className="side-h">Categorias</div>
        {CATS.map((c) => <Link key={c.slug} href={`/descobrir#${c.slug}`} onClick={onClose}><span><Icon icon={c.icon} /></span>{c.title}</Link>)}
      </nav>
    </aside>
  );
}
