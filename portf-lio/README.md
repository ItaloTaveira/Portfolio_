# Portfólio — Ítalo Taveira

Portfólio pessoal em React + Vite + Tailwind CSS, com PT/EN/ES. Site estático, pronto para deploy na Vercel.

Projetos em destaque: RecepciontAI (SaaS de recepcionista por WhatsApp com IA, em produção), Kurio (marketplace NFT em React + TypeScript, no ar) e dashboard de analytics.

## Desenvolvimento

```bash
cd client
npm install
npm run dev
```

## Build

```bash
cd client
npm run build
npm run preview
```

## Deploy na Vercel

Importe o repositório na Vercel — o `vercel.json` da raiz já configura build a partir de `client/` e publica `client/dist`, com rewrite de SPA para `index.html`.
