"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth, friendly } from "@/context/AuthContext";
import { GoogleLogo } from "@/components/ui";

export default function AuthForm({ reg }) {
  const { user, register, login, google } = useAuth(), r = useRouter();
  const [f, setF] = useState({ name: "", email: "", pw: "", pw2: "" }), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  useEffect(() => { if (user) r.replace("/descobrir"); }, [user, r]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const run = async (fn) => { setErr(""); setBusy(true); try { await fn(); } catch (e) { setErr(friendly(e)); } setBusy(false); };
  const submit = (e) => {
    e.preventDefault();
    if (reg) { if (!f.name.trim()) return setErr("Informe seu nome."); if (f.pw !== f.pw2) return setErr("As senhas não conferem."); }
    run(() => (reg ? register(f.name.trim(), f.email, f.pw) : login(f.email, f.pw)));
  };
  return (
    <main className="center">
      <div className="hero center" style={{ padding: "20px 0" }}><h1 className="logo">MOOVY</h1></div>
      <form className="panel" onSubmit={submit}>
        {reg && <><label>Nome</label><input value={f.name} onChange={set("name")} /></>}
        <label>Email</label><input type="email" value={f.email} onChange={set("email")} required />
        <label>{reg ? "Digite a Senha" : "Senha"}</label><input type="password" value={f.pw} onChange={set("pw")} required />
        {reg && <><label>Digite a Senha novamente</label><input type="password" value={f.pw2} onChange={set("pw2")} required /></>}
        {err && <div className="err">{err}</div>}
        <button className="btn dark" style={{ marginTop: 18 }} disabled={busy}>{reg ? "Cadastrar Conta" : "Entrar"}</button>
        <button type="button" className="btn gbtn" style={{ marginTop: 10 }} disabled={busy} onClick={() => run(google)}><GoogleLogo />Continuar com o Google</button>
        {reg ? <Link href="/login" className="lnk">Já tem uma conta? Entrar</Link> : <Link href="/register" className="lnk">Não tem uma conta? Criar Conta</Link>}
      </form>
    </main>
  );
}
