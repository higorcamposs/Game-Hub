export type GameSlug = "flappy-flight" | "maze-muncher" | "snake-odyssey";

export interface GameEntry {
  slug: GameSlug;
  path: `/play/${GameSlug}`;
  title: string;
  label: string;
  genre: string;
  controls: string;
  description: string;
  accent: string;
  mood: string;
}

export const games: GameEntry[] = [
  {
    slug: "flappy-flight",
    path: "/play/flappy-flight",
    title: "Flappy Flight",
    label: "Arcade Runner",
    genre: "Reflexo instantaneo",
    controls: "Espaco ou clique",
    description:
      "Um voo direto, rapido e cruel. Entre no ritmo e sobreviva aos canos pelo maior tempo possivel.",
    accent: "#ffb703",
    mood: "Ceo aberto, impulso curto e decisao em milisegundos.",
  },
  {
    slug: "maze-muncher",
    path: "/play/maze-muncher",
    title: "Maze Muncher",
    label: "Arcade Labirinto",
    genre: "Leitura de mapa",
    controls: "Setas ou WASD",
    description:
      "Colete todos os pontos, leia a movimentacao dos fantasmas e transforme pressao em rota segura.",
    accent: "#ffd166",
    mood: "Neon classico, corners apertados e risco constante.",
  },
  {
    slug: "snake-odyssey",
    path: "/play/snake-odyssey",
    title: "Snake Odyssey",
    label: "Arcade 3D",
    genre: "Escala e precisao",
    controls: "Setas, WASD e Space",
    description:
      "Uma arena tridimensional com camera dinamica, velocidade crescente e erro punido sem demora.",
    accent: "#00e5a8",
    mood: "Volume, profundidade e controle fino sob pressao.",
  },
];

export function getGameBySlug(slug: string) {
  return games.find((game) => game.slug === slug);
}
