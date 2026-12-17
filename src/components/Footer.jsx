
import Link from "next/link";
import { Icon } from "@iconify/react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <Link href="/" className="footer-logo">
            MOOVY<span>.</span>
          </Link>
          <p>
            Seu universo cinematográfico,
            organizado do seu jeito.
          </p>
        </div>

        <div className="footer-links">
          <span className="footer-label">NAVEGAÇÃO</span>
          <Link href="/descobrir">Descobrir</Link>
          <Link href="/filmes">Meus Filmes</Link>
        </div>

        <div className="footer-social">
          <span className="footer-label">SOBRE O MOOVY</span>
          <p>
            Feito para quem ama filmes,
            histórias e boas descobertas.
          </p>
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-tmdb"
          >
            <Icon icon="lucide:clapperboard" width={16} />
            Dados fornecidos pelo TMDB
            <Icon icon="lucide:external-link" width={13} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Moovy. Todos os direitos reservados.
        </span>
        <span className="footer-made">
          Feito com <Icon icon="lucide:heart" width={13} /> para cinéfilos.
        </span>
      </div>
    </footer>
  );
}
