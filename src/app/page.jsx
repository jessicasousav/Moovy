import Link from "next/link";
import LandingCarousel from "@/components/LandingCarousel";

export default function Landing() {
  return (
    <main className="center landing">
      <div className="hero center"><h1 className="logo">MOOVY</h1><p>Ranqueie os seus filmes assistidos</p></div>
      <h2>Tenha o controle de todos os seus filmes já assistidos</h2>
      <LandingCarousel />
      <div className="feat" style={{ width: "100%" }}>
        <div><h3>⭐ Dê suas notas</h3><p>Classifique de 1 a 5 estrelas cada filme que você viu.</p></div>
        <div><h3>✍️ Escreva sua opinião</h3><p>Guarde notas e impressões sobre qualquer filme.</p></div>
        <div><h3>🎞️ Nota do IMDb</h3><p>Busque dados e a nota do IMDb automaticamente.</p></div>
      </div>
      <h2>E nunca mais se esqueça do que achou deles!</h2>
      <div className="stack">
        <Link href="/register" className="btn">CADASTRAR-SE AGORA</Link>
        <small style={{ color: "var(--mut)" }}>Já tem uma conta?</small>
        <Link href="/login" className="btn ghost">Fazer Login</Link>
      </div>
    </main>
  );
}
