import { lazy, Suspense } from "react";
import { ArrowLeft, Gamepad2 } from "lucide-react";

import { getGameBySlug, type GameSlug } from "@/data/games";
import { navigate } from "@/lib/navigation";

const FlappyBirdFrame = lazy(() => import("@/integrations/FlappyBirdFrame"));
const MazeMuncherGame = lazy(() => import("@/integrations/MazeMuncherGame"));
const SnakeOdysseyGame = lazy(() => import("@/integrations/SnakeOdysseyGame"));

function LoadingGame() {
  return (
    <div className="hub-loader">
      <div className="flex flex-col items-center gap-5 text-center">
        <div className="hub-loader-ring" />
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/48">
            Inicializando
          </p>
          <h2 className="mt-2 text-2xl font-black uppercase tracking-[0.18em] text-white">
            Preparando o jogo
          </h2>
        </div>
      </div>
    </div>
  );
}

function GameViewport({ slug }: { slug: GameSlug }) {
  if (slug === "flappy-flight") {
    return <FlappyBirdFrame />;
  }

  if (slug === "maze-muncher") {
    return <MazeMuncherGame />;
  }

  return <SnakeOdysseyGame />;
}

export function PlayPage({ slug }: { slug: GameSlug }) {
  const game = getGameBySlug(slug);

  if (!game) {
    return (
      <main className="grid min-h-screen place-items-center px-6">
        <div className="hub-panel max-w-xl rounded-[2rem] p-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-white/45">
            Rota invalida
          </p>
          <h1 className="mt-3 text-4xl font-black uppercase tracking-[0.14em] text-white">
            Jogo nao encontrado
          </h1>
          <p className="mt-4 text-base leading-7 text-[var(--hub-muted)]">
            O caminho solicitado nao corresponde a nenhum jogo publicado no hub.
          </p>
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold uppercase tracking-[0.24em] text-slate-950"
          >
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0">
        <Suspense fallback={<LoadingGame />}>
          <div className="h-screen w-screen">
            <GameViewport slug={slug} />
          </div>
        </Suspense>
      </div>

      <div className="pointer-events-none fixed inset-x-0 top-0 z-20 flex items-start justify-between gap-4 px-4 py-4 md:px-6">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="pointer-events-auto hub-panel inline-flex items-center gap-3 rounded-full px-4 py-3 text-sm font-bold uppercase tracking-[0.2em] text-white transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao hub
        </button>

        <div className="pointer-events-auto hub-panel flex items-center gap-3 rounded-full px-4 py-3">
          <div
            className="rounded-full p-2"
            style={{ backgroundColor: `${game.accent}22`, color: game.accent }}
          >
            <Gamepad2 className="h-4 w-4" />
          </div>
          <div className="hidden text-right md:block">
            <div className="text-[0.64rem] font-semibold uppercase tracking-[0.32em] text-white/48">
              Em execucao
            </div>
            <div className="text-sm font-black uppercase tracking-[0.18em] text-white">
              {game.title}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
