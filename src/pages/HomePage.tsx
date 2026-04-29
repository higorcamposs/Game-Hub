import type { CSSProperties } from "react";
import { ArrowRight, Ghost, Play, Trophy } from "lucide-react";

import { games, type GameEntry } from "@/data/games";
import { navigate } from "@/lib/navigation";

function GameCard({ game }: { game: GameEntry }) {
  return (
    <article
      className="hub-card hub-marquee rounded-[2rem] p-6 md:p-7"
      style={{ "--game-accent": game.accent } as CSSProperties}
    >
      <div className="hub-card-accent" />

      <div className="relative z-10 flex h-full flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-white/55">
              {game.label}
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase tracking-[0.14em] text-white md:text-4xl">
              {game.title}
            </h2>
          </div>

          <span
            className="rounded-full border px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.3em]"
            style={{ borderColor: game.accent, color: game.accent }}
          >
            {game.genre}
          </span>
        </div>

        <p className="max-w-lg text-sm leading-7 text-[var(--hub-muted)] md:text-[0.96rem]">
          {game.description}
        </p>

        <div className="rounded-3xl border border-white/8 bg-black/20 p-4">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-white/45">
            Clima
          </p>
          <p className="mt-2 text-sm leading-6 text-white/82">{game.mood}</p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4">
          <div className="text-sm text-white/68">
            <span className="font-semibold text-white/88">Controles:</span> {game.controls}
          </div>

          <button
            type="button"
            onClick={() => navigate(game.path)}
            className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold uppercase tracking-[0.24em] text-slate-950 transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98]"
            style={{ backgroundColor: game.accent }}
          >
            Jogar
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function HomePage() {
  return (
    <main className="relative min-h-screen">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 md:px-8 lg:px-12">
        <header className="grid gap-6 pb-8 pt-3 md:grid-cols-[minmax(0,1fr)_20rem] md:items-end">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.45em] text-cyan-200/75">
              Arcade Gateway
            </p>
            <h1 className="hub-title max-w-4xl text-5xl uppercase text-white md:text-7xl lg:text-[5.7rem]">
              Escolha o jogo e entre direto na arena.
            </h1>
            <p className="max-w-2xl text-base leading-8 text-[var(--hub-muted)] md:text-lg">
              Um launcher unico para acessar Flappy Flight, Maze Muncher e Snake Odyssey
              com uma camada web consistente, clara e pronta para redirecionar o jogador.
            </p>
          </div>

          <aside className="hub-panel rounded-[1.8rem] p-5">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-white/48">
              Hub Status
            </p>
            <div className="mt-5 grid gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-cyan-400/12 p-3 text-cyan-300">
                  <Play className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-black text-white">{games.length}</div>
                  <div className="text-sm text-white/58">jogos disponiveis</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-amber-300/12 p-3 text-amber-300">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-black text-white">1</div>
                  <div className="text-sm text-white/58">hub centralizado</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-emerald-300/12 p-3 text-emerald-300">
                  <Ghost className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xl font-black text-white">3</div>
                  <div className="text-sm text-white/58">estilos de gameplay</div>
                </div>
              </div>
            </div>
          </aside>
        </header>

        <section className="grid gap-6 pb-8 md:grid-cols-3">
          {games.map((game) => (
            <GameCard key={game.slug} game={game} />
          ))}
        </section>

        <footer className="mt-auto flex flex-col gap-3 border-t border-white/10 pt-5 text-sm text-white/48 md:flex-row md:items-center md:justify-between">
          <p>Game Hub centraliza a selecao, mas preserva a identidade de cada jogo.</p>
          <p>Navegue, escolha e entre direto na experiencia desejada.</p>
        </footer>
      </div>
    </main>
  );
}
