# Jogo Seguro AI

Plataforma para acompanhamento de atividades relacionadas a apostas, depósitos, alertas e indicadores de comportamento de risco. É uma ferramenta de informação e prevenção, não um diagnóstico clínico.

## Estrutura
- `jogo-seguro-front/`: aplicação React + Vite.
- `jogo-seguro-back/`: API Node.js + Express.
- `jogo-seguro-back/prisma/`: schema e migrations do MySQL.

## Requisitos
Node.js 20+, npm e MySQL compatível com o schema Prisma.

## Backend
```bash
cd jogo-seguro-back
cp .env.example .env
npm install
npx prisma generate
npx prisma migrate deploy
npm run dev
```
Configure `DATABASE_URL` e um `JWT_SECRET` forte e exclusivo no `.env`. A API usa `PORT` (1330 por padrão). Health check: `GET /health`. Swagger: `/api/docs`.

## Frontend
```bash
cd jogo-seguro-front
cp .env.example .env
npm install
npm run dev
```
Configure `VITE_API_URL` quando a API não estiver em `http://localhost:1330`.

## Verificações
Backend: `npm test`
Frontend: `npm run lint && npm run build`

## Segurança
- Nunca versione segredos ou credenciais.
- Configure `CORS_ORIGINS` com as origens exatas da aplicação.
- Use HTTPS em produção.
- Valide autorização por usuário e perfil em todas as rotas que acessam dados privados.
- Indicadores de risco não substituem avaliação profissional.

O Prisma Client é gerado localmente e não deve ser versionado. Schema e migrations permanecem no repositório.
