# Pokedex GO

A Pokemon Go reference app — browse all Pokemon, search by name/type/number, and view full evolution chains with conditions (candies, items, lures, walking distance).

## Stack

- **React 18** with TypeScript 5
- **Vite 5** (build tool)
- **styled-components 6** (CSS-in-JS)
- All Pokemon data is local JSON (`src/data/`) — no external API calls

## Project structure

```
src/
├── assets/
│   ├── icons/         # UI icons (close, arrows, candy)
│   ├── items/         # Evolution item images (by item ID)
│   ├── lures/         # Evolution lure images (by lure ID)
│   ├── pokemon/       # Pokemon sprites (001.png → 718.png)
│   └── types/         # Type badge images (1.png → 18.png)
├── components/
│   ├── Alert/         # Toast notification for no-evolution Pokemon
│   ├── Content/       # Root layout: search bar + Pokemon grid
│   ├── EvolutionItem/ # Single evolution step with conditions
│   ├── ModalDetails/  # Full-screen evolution chain overlay
│   ├── PokemonCard/   # Grid card (click to open modal)
│   └── PokemonDetails/# Pokemon sprite, name (EN/FR), types
├── data/
│   ├── pokemon.json   # All Pokemon with evolutions & conditions
│   ├── types.json     # Type IDs with names (EN/FR) and strengths
│   ├── items.json     # Item IDs and names
│   └── lures.json     # Lure IDs and names
├── types/index.ts     # Shared TypeScript interfaces
└── utils/             # filterSearch, getAllEvolutions, getTypeName, etc.
```

## Data model

Pokemon have **nested evolutions**: each evolution entry carries the target Pokemon ID plus `conditions` (candies count, item ID, lure ID, or walk distance in km). `getAllEvolutions` recursively resolves the full chain from the flat JSON list.

Pokemon names, type names, item names, and lure names are bilingual (`en` / `fr`). The search bar matches against both languages plus the Pokemon number.

## Scripts

```bash
npm start      # dev server (http://localhost:5173)
npm run build  # production build → dist/
npm run preview # preview production build locally
```

## Assets

Pokemon sprites and type badges are loaded via Vite's `import.meta.glob` at build time — all assets are bundled and hashed. No CDN dependency.
