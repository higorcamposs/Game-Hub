# Game Hub

Colecao de jogos reunida em um unico repositorio, com um launcher web na raiz para selecionar e abrir cada experiencia.

## Visao Geral

O `Game-Hub` e o repositorio principal. Os jogos vivem como modulos internos e a interface da raiz funciona como porta de entrada unica.

Hoje o hub inclui:

- `Flappy-Flight/`: Flappy Bird.
- `Maze-Muncher/`: jogo estilo Pac-Man.
- `Snake-Odyssey/`: Snake 3D.

## Estrutura

- `src/`, `index.html`, `vite.config.ts`: interface web principal do hub.
- `scripts/`: automacoes de instalacao, inicializacao e build.
- `instalar-hub.bat`: instala o hub com duplo clique no Windows.
- `abrir-hub.bat`: instala se necessario e abre o hub no navegador.
- `gerar-build-hub.bat`: gera a build de producao.

Cada pasta de jogo faz parte do mesmo repositorio `Game-Hub`. Nao existem mais repositorios Git aninhados.

## Instalacao Facil

### Requisitos

Antes de tudo, tenha instalado:

- `Node.js` LTS 20 ou superior
- `Corepack` disponivel no terminal

Para validar:

```powershell
node -v
corepack --version
```

### Opcao 1: instalacao com duplo clique no Windows

1. Abra a pasta raiz `Game-Hub`.
2. Execute `instalar-hub.bat`.
3. Aguarde a instalacao das dependencias e a verificacao do projeto.
4. Depois execute `abrir-hub.bat`.
5. O navegador sera aberto automaticamente com o Game Hub.

### Opcao 2: instalacao pelo terminal

1. Entre na raiz do projeto:

```powershell
cd c:\caminho\para\Game-Hub
```

2. Instale o hub:

```powershell
corepack pnpm install:hub
```

3. Inicie o launcher:

```powershell
corepack pnpm start
```

4. O Vite abrira o navegador automaticamente. Se isso nao acontecer, use a URL mostrada no terminal.
Em geral sera algo como `http://localhost:5173/`.

## Passo a Passo de Uso

1. Instale o hub uma vez com `instalar-hub.bat` ou `corepack pnpm install:hub`.
2. Abra o hub com `abrir-hub.bat` ou `corepack pnpm start`.
3. Aguarde o launcher carregar no navegador.
4. Escolha um dos jogos disponiveis.
5. O hub redireciona o usuario para a tela do jogo selecionado.
6. Para voltar, use o botao de retorno do proprio launcher.

## Build de Producao

### Windows

- Execute `gerar-build-hub.bat`

### Terminal

```powershell
corepack pnpm build:hub
```

Os arquivos finais ficam em `dist/`.

## Escalabilidade do Hub

O fluxo foi estruturado para o hub crescer sem mudar o processo de instalacao.

- O launcher principal fica isolado na raiz.
- Cada jogo continua dentro da sua propria pasta.
- A instalacao do hub acontece pela raiz, sem depender de entrar manualmente em cada jogo.
- Novos jogos podem ser adicionados sem alterar o fluxo de setup do usuario final.

### Como adicionar um novo jogo no futuro

1. Crie a pasta do novo jogo dentro do repositorio.
2. Adicione os metadados do jogo em `src/data/games.ts`.
3. Crie a integracao correspondente em `src/integrations/`.
4. Ligue a nova tela em `src/pages/PlayPage.tsx`.
5. Rode:

```powershell
corepack pnpm typecheck
corepack pnpm build
```

Assim o hub continua centralizado, mesmo com mais jogos sendo incorporados.

## Como trabalhar nos jogos

Cada jogo ainda mantem sua propria estrutura interna com `package.json`, `pnpm-workspace.yaml` e `pnpm-lock.yaml`.

Exemplos:

```powershell
cd Flappy-Flight
corepack pnpm install
corepack pnpm build
```

```powershell
cd Maze-Muncher
corepack pnpm install
corepack pnpm build
```

```powershell
cd Snake-Odyssey
corepack pnpm install
corepack pnpm build
```

## Observacoes

- O repositorio raiz e o unico repositorio Git do projeto.
- Dependencias instaladas localmente e arquivos temporarios sao ignorados pelo `.gitignore` da raiz.
- O launcher usa Vite + React + Tailwind.
- A consolidacao preserva os codigos dos jogos sem misturar a logica entre eles.
