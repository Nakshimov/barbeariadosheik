# Barbearia do Sheik

Site oficial da Barbearia do Sheik (Unaí/MG), com agendamento online e painel administrativo.

## Páginas

- `/` — Home
- `/agendamento.html` — Agendamento online
- `/admin/` — Painel da equipe (senha do dono)
- `/cancelar.html` — Cancelamento de agendamento

## Tecnologia

- TypeScript + Vite (build estático)
- CSS com design tokens
- PWA (manifest + service worker)
- Store plugável: demo (localStorage), Firebase ou Google Sheets

## Deploy

O site é publicado automaticamente pelo GitHub Pages a partir da branch `main`.
O conteúdo publicado é o build estático gerado por `npm run build` com `GITHUB_PAGES=true`.

Para atualizar:

```bash
npm install
npx cross-env GITHUB_PAGES=true npm run build
# publique o conteúdo de dist/ na branch main
```

## Admin

A senha do painel vem de `VITE_ADMIN_PASSWORD` no build (fallback local: `sheik2026`).
Em produção, defina a variável antes de buildar. Observação: por ser um site estático,
a checagem de senha é apenas uma barreira de interface; para segurança real use
Cloudflare Access ou autenticação no backend.

## Dados

No modo demo os agendamentos ficam no `localStorage` do navegador. Para dados
compartilhados entre dispositivos, configure Firebase ou Google Sheets em
`public/store-config.json`.
