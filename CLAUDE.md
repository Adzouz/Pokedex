# CLAUDE.md — Pokedex GO

## Commands

```bash
npm start          # Vite dev server (localhost:5173)
npm run build      # production build to dist/
npx tsc --noEmit   # type-check only (no build)
```

## Stack & versions

- React 18, react-dom 18 — use `createRoot`, not `ReactDOM.render`
- TypeScript 5, `moduleResolution: bundler`
- Vite 5 with `@vitejs/plugin-react` (Babel-based, HMR)
- styled-components 6 — types are built-in, no `@types/styled-components`

## Key conventions

### styled-components v6 prop typing

Always put the generic on the component, not inline in the interpolation:

```ts
// correct
export const Box = styled.div<{ active: boolean }>`
  opacity: ${props => props.active ? 1 : 0};
`;

// wrong (v5 pattern, breaks in v6)
export const Box = styled.div`
  opacity: ${(props: { active: boolean }) => props.active ? 1 : 0};
`;
```

### Dynamic asset imports

`require()` doesn't work in Vite. Use `import.meta.glob` for assets keyed by ID:

```ts
const images = import.meta.glob<{ default: string }>('../assets/pokemon/*.png', { eager: true });
// access: images[`../assets/pokemon/${id}.png`]?.default
```

For single static assets, use a regular import:
```ts
import candyImage from '../assets/icons/candy.png';
```

### Function prop types

Never use `Function` as a prop type. Use explicit signatures:
```ts
// correct
onSelect: (pokemon: IPokemon) => void;
onClose: (pokemon: IPokemon | null) => void;
```

## Data

All data is local JSON in `src/data/` — no API calls, no network dependency.

- `pokemon.json` — flat list of `IPokemon`; evolutions are nested by `id` + `conditions`
- `types.json` — `IType[]` with `strengths` (array of type IDs that this type is strong against)
- `items.json`, `lures.json` — lookup tables for evolution condition names

### Adding Pokemon or evolutions

Edit `src/data/pokemon.json` directly. Follow the existing `IPokemon` shape (`src/types/index.ts`). Pokemon images must exist at `src/assets/pokemon/<zero-padded-3-digit-id>.png`.

### Adding a new language

The `ILangsValues` interface (`src/types/index.ts`) currently has `en` and `fr`. To add a language, extend the interface and update all JSON data files.

## Component overview

| Component | Purpose |
|---|---|
| `Content` | Root: search state, scroll-sticky header, pokemon grid |
| `PokemonCard` | Clickable grid cell; opens evolution modal |
| `PokemonDetails` | Renders sprite + name (EN/FR) + type badges |
| `ModalDetails` | Full-screen overlay with full evolution chain |
| `EvolutionItem` | One step in the chain: level badge + conditions + target Pokemon |
| `Alert` | Fixed toast for "no evolution" feedback |

## Evolution resolution

`getAllEvolutions(pokemon)` in `src/utils/getAllEvolutions.ts` recursively builds a nested `IEvolutionDetailed[]` from the flat pokemon list. It returns `undefined` when there are no evolutions (used to block the modal and show the Alert instead).
