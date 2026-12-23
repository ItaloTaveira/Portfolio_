Ítalo Taveira — Portfólio
Portfólio pessoal de Ítalo Taveira, desenvolvedor Full Stack Júnior de Franca/SP e estudante de Ciência da Computação na Uni-FACEF (2024–2027).
Site estático em React, com versões em português, inglês e espanhol, pronto para deploy na Vercel.
Projetos em destaque
RecepciontAI — SaaS de recepcionista por WhatsApp com IA, em produção com clientes reais. Sou cofundador e desenvolvedor full-stack do produto: GPT-4.1, Whisper, n8n, WhatsApp Cloud API, React/Vite/Tailwind e Supabase Realtime, com transferência da IA para atendimento humano.
Kurio — NFT Marketplace — frontend de marketplace NFT no ar, feito para o desafio da Jungle Gaming. React 19, TypeScript, Vite, Tailwind, shadcn/ui, TanStack Router/Query, Socket.IO, Zod e Playwright. Pagamentos e autenticação são simulados.
Ao vivo: https://kurio-nft-marketplace-gold.vercel.app
Código: https://github.com/ItaloTaveira/kurio-nft-marketplace
Data-Driven Business Analytics Dashboard — dashboard de analytics com React, Recharts, Node.js e Express (jun/2025).
Nola — God Level — aplicativo publicado no Railway, com foco em performance: https://nola-god-level-deploy-production.up.railway.app
Stack
Frontend: JavaScript, TypeScript, React, Vue.js/Vuetify, HTML/CSS, Tailwind CSS, Vite
Backend: Node.js, Express, APIs REST, PostgreSQL/Supabase, SQL Server, Oracle, n8n e automação com IA (OpenAI, Whisper)
DevOps: Docker, Git/GitHub, Linux, Nginx, Oracle Cloud
Como rodar
Pré-requisito: Node.js 18 ou superior.
cd client
npm install
npm run dev
A aplicação fica disponível em http://localhost:5173.
Build de produção
cd client
npm run build
npm run preview
Deploy na Vercel
Importe este repositório no painel da Vercel. O vercel.json na raiz já configura o build a partir de client/ e publica o conteúdo de client/dist, com rewrite de SPA para index.html — não é preciso configurar Docker nem backend.
Estrutura
.
├── client/          # aplicação React (Vite + Tailwind)
│   └── src/
│       ├── assets/      # foto e imagens
│       ├── components/  # componentes reutilizáveis
│       ├── data/        # projetos e skills exibidos no site
│       ├── pages/       # Home, About, Skills e Projects
│       └── i18n.jsx     # textos em PT / EN / ES
└── vercel.json      # configuração de build e rotas na Vercel
Para atualizar o conteúdo do site, edite client/src/data/projects.js, client/src/data/skills.js e os textos em client/src/i18n.jsx.
Contato
GitHub: https://github.com/ItaloTaveira
LinkedIn: https://www.linkedin.com/in/%C3%ADtalo-taveira-205212173/
Busco uma oportunidade como desenvolvedor júnior remoto.
