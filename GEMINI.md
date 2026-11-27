# Frontend & React Architectuur Richtlijnen

## 1. Altijd Modulair Bouwen (Geen Monolithische Bestanden)
Bij het bouwen, uitbreiden of aanpassen van web- en frontend-applicaties (React, Vue, Vite, etc.) is modulariteit de absolute standaard:
- **Nooit alle pagina's in één bestand**: Plaats nooit meerdere pagina's, formulieren en modals samen in één groot bestand zoals `App.tsx`.
- **Slanke App.tsx**: `App.tsx` fungeert uitsluitend als lichte orchestrator / routing shell (maximaal ~100-150 regels) voor routing, layout wrappers en globale context.

## 2. Standaard Mappenstructuur
Elke frontend-app moet vanaf de start de volgende structuur hanteren:
- `src/pages/`: Eén apart `.tsx` bestand per unieke pagina/route (bijv. `Home.tsx`, `Portfolio.tsx`, `Contact.tsx`).
- `src/components/`: Herbruikbare UI-componenten (bijv. `Header.tsx`, `Footer.tsx`, `Lightbox.tsx`, modals, cards).
- `src/hooks/`: Herbruikbare React hooks en animatielogica (bijv. `useHeroParallax.ts`, `useScrollReveal.ts`).
- `src/types.ts`: Gedeelde TypeScript interfaces en types.
- `src/utils/`: Hulpfuncties en formattering.

## 3. Drempelwaarde voor Uitsplitsen
Zodra een component groter dreigt te worden dan ~200 regels of meerdere verantwoordelijkheden combineert (zoals weergave + data-verwerking + modale dialoog), moet deze direct worden opgesplitst in subcomponenten.
