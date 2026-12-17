"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function Header({ onMenu, showMenu = true }) {
  const { user, logout } = useAuth(), r = useRouter(), [ask, setAsk] = useState(false);
  const out = async () => { setAsk(false); await logout(); r.push("/"); };
  return (
    <>
      <div className="top">
        {showMenu && user && (
      <button className="burger" onClick={onMenu} aria-label="Menu">
        ☰
      </button>
    )}
        <Link href={user ? "/descobrir" : "/"} className="logo">MOOVY</Link>
        <span className="sp" />
        <nav className="acts">
          {user ? <><Link href="/conta">Conta</Link><a className="out" onClick={() => setAsk(true)}>Sair</a></>
                : <><Link href="/login">Entrar</Link><Link href="/register">Cadastrar</Link></>}
        </nav>
      </div>
      {ask && (
        <div className="ov" onClick={() => setAsk(false)}>
          <div className="modal pop" onClick={(e) => e.stopPropagation()}>
            <h3>Deseja realmente sair?</h3>
            <p>Você precisará entrar novamente para ver seus filmes.</p>
            <button className="btn danger" onClick={out}>Sim, sair</button>
            <button className="btn ghost" style={{ marginTop: 10 }} onClick={() => setAsk(false)}>Cancelar</button>
          </div>
        </div>
      )}
    </>
  );
}
