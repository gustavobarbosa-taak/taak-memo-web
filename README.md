# Taak Memo Web

Versão web do Taak Memo (apontamento de horas, reembolsos e horas extras). Por enquanto as telas usam
dados mockados (`src/mocks`), só para visualização.

## Rodar

```bash
npm install
npm run dev
```

Abre em http://localhost:3000 (redireciona para `/login`).

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- styled-components com os componentes do design system
  [`labs-web-components`](https://github.com/grupo-taak/labs-web-components), instalado do GitHub e
  fixado num commit da branch `dev` (`package.json`)
- Tema: `src/theme` aplica a paleta e a fonte (General Sans) do Memo sobre o tema do design system

## Estrutura

```
src/
  app/         rotas (cada page.tsx só renderiza uma tela)
  screens/     telas (index.tsx + styles.ts)
  components/  componentes do app (AppShell, AddMenu, PageHeader…)
  mocks/       dados falsos
  theme/       paleta e tema
docs/fluxos.md mapa dos fluxos do app mobile e das rotas web
```

## Design system

O `next.config.ts` repete os aliases do `labs-web-components` (`@global`, `@components`, `@icons`,
`@assets`) e transforma SVG em componente (`@svgr/webpack`). No kit, o botão `primary` é neutro; a cor
da marca do Memo (azul) é a variante `accent`.

Para atualizar o design system, troque o commit em `package.json` e rode `npm install`.
