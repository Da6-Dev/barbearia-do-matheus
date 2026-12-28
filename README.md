# Barbearia do Matheus

Site estático (React no build, Vite, TypeScript e Tailwind v4). O navegador recebe HTML pronto.

```
npm install
npm run dev      # desenvolvimento
npm run lint     # formatação e regras
npm run build    # gera dist/ e confere links, textos e indexação
npm run preview  # abre o dist/
```

- Textos, preços, horários e links: `src/data/site.ts`
- Fotos: `public/img/` e `src/data/photos.ts`
- Cores e fontes: `design-tokens.json`

Para publicar, defina `SITE_URL` (veja `.env.example`). O site só pode ser indexado pelo Google quando `photosPendingApproval` for `false` em `src/data/photos.ts`.
