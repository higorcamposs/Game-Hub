import { useEffect } from "react";

import { getGameBySlug, type GameSlug } from "@/data/games";
import { usePathname } from "@/lib/navigation";
import { HomePage } from "@/pages/HomePage";
import { PlayPage } from "@/pages/PlayPage";

function getSlugFromPathname(pathname: string): GameSlug | null {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  const match = normalized.match(/^\/play\/([^/]+)$/);

  if (!match) {
    return null;
  }

  const candidate = match[1];
  const game = getGameBySlug(candidate);

  return game?.slug ?? null;
}

function NotFoundPage() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="hub-panel max-w-2xl rounded-[2rem] p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.38em] text-white/48">
          Caminho indisponivel
        </p>
        <h1 className="mt-3 text-4xl font-black uppercase tracking-[0.14em] text-white md:text-5xl">
          Esta rota nao faz parte do hub
        </h1>
        <p className="mt-4 text-base leading-7 text-[var(--hub-muted)]">
          Use a tela inicial do Game Hub para escolher um dos jogos disponiveis e
          seguir pela rota correta.
        </p>
        <a
          href="/"
          className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-bold uppercase tracking-[0.24em] text-slate-950"
        >
          Ir para o hub
        </a>
      </div>
    </main>
  );
}

export default function App() {
  const pathname = usePathname();
  const slug = getSlugFromPathname(pathname);

  useEffect(() => {
    if (slug) {
      const currentGame = getGameBySlug(slug);
      document.title = currentGame ? `${currentGame.title} | Game Hub` : "Game Hub";
      return;
    }

    document.title = pathname === "/" ? "Game Hub" : "Game Hub | Rota nao encontrada";
  }, [pathname, slug]);

  if (slug) {
    return <PlayPage slug={slug} />;
  }

  if (pathname !== "/") {
    return <NotFoundPage />;
  }

  return <HomePage />;
}
