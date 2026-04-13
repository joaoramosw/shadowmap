# ShadowMap

MVP funcional em Next.js para demonstrar um mapa interativo de zonas de calor urbano e pontos de baixa arborização na Grande Salvador, com foco em Salvador, Camaçari, Lauro de Freitas e Simões Filho.

## Stack

- Next.js 16
- TypeScript
- Tailwind CSS 4
- React Leaflet / Leaflet

## Funcionalidades do MVP

- Mapa centralizado na região metropolitana de Salvador
- Zonas de calor renderizadas com intensidades visuais
- Pontos críticos carregados de `JSON` local
- Filtros por cidade, tipo de ocorrência e criticidade
- Visualização de detalhes ao clicar nos pontos
- Cadastro de novo ponto pelo painel lateral, com coordenadas capturadas pelo clique no mapa
- Legenda visual de zonas e marcadores
- Lista resumida dos pontos mais críticos

## Executar localmente

```bash
npm install
npm run dev
```

A aplicação ficará disponível em `http://localhost:3000`.

## Estrutura principal

- `app/page.tsx`
- `components/MapView.tsx`
- `components/HeatZoneLayer.tsx`
- `components/PointMarkers.tsx`
- `components/PointForm.tsx`
- `components/Sidebar.tsx`
- `components/FiltersBar.tsx`
- `components/Legend.tsx`
- `data/points.json`
- `data/heatZones.json`
- `types/index.ts`
- `lib/utils.ts`

## Deploy

O projeto está pronto para deploy na Vercel sem dependências extras além do fluxo padrão de build do Next.js.
