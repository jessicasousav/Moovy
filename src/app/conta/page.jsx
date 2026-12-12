"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useRequireAuth, friendly } from "@/context/AuthContext";
import { useMovies } from "@/hooks/useMovies";

export default function Conta() {
  const { user, update, remove } = useRequireAuth(), { movies, remove: rm } = useMovies(user), r = useRouter();
  const [name, setName] = useState(null), [pw, setPw] = useState(""), [msg, setMsg] = useState(""), [conf, setConf] = useState(false);
  if (!user) return <main className="empty">Carregando...</main>;
  const act = async (fn, ok) => { setMsg(""); try { await fn(); if (ok) setMsg(ok); } catch (e) { setMsg(friendly(e)); } };
  const del = () => act(async () => { await Promise.all(movies.map((m) => rm(m.id))); await remove(); r.push("/"); });
  return (
    <main className="center">
      <div className="panel">
        <label>Nome</label><input value={name ?? user.displayName ?? ""} onChange={(e) => setName(e.target.value)} />
        <label>Email</label><input value={user.email} disabled />
        <label>Nova Senha</label><input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="Deixe em branco para manter" />
        <button className="btn dark" style={{ marginTop: 18 }} onClick={() => act(() => update(name, pw), "Cadastro atualizado ✔")}>Atualizar Cadastro</button>
        {msg && <div className="err">{msg}</div>}
        <p style={{ marginTop: 20 }}>Deseja excluir sua conta?</p>
        {conf ? <div className="row"><button className="btn" onClick={del}>Confirmar</button><button className="btn light" onClick={() => setConf(false)}>Cancelar</button></div>
          : <button className="btn danger" onClick={() => setConf(true)}>Excluir Conta</button>}
      </div>
    </main>
  );
}
