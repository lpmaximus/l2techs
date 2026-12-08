# l2techs.com

Site institucional da L2techs — Next.js 16 (App Router) + React 19 + Tailwind v4, no mesmo padrão do DataPulse e do Backing Track Store.

## Rodar localmente

```bash
npm install
cp .env.example .env.local   # preencha SMTP_PASSWORD com a senha de aplicativo do Zoho
npm run dev                  # http://localhost:3000
```

## Estrutura

- `app/page.tsx` — página única com todas as seções
- `app/components/` — partes interativas (menu, "Como trabalhamos", portfólio, formulário)
- `app/api/contato/route.ts` — recebe o formulário e envia para contato@l2techs.com via SMTP (Zoho)
- `src/lib/content.ts` — textos, serviços, portfólio e FAQ (edite aqui)
- `public/img/` — imagens do portfólio e da interface do DataPulse

## Deploy (Vercel)

Variáveis de ambiente no projeto da Vercel: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`,
`MAIL_FROM_NAME`, `MAIL_FROM`, `CONTACT_TO` (ver `.env.example`).
O framework detectado deve ser **Next.js** — o `vercel.json` do site estático antigo foi removido.
