# 🛡️ BetGuard

## Responsible Betting Management Platform

**Uma plataforma para gestão, monitoramento e análise de atividades de apostas.**

O BetGuard reúne ferramentas para acompanhar depósitos e apostas, visualizar indicadores, gerenciar usuários e API Keys e registrar informações relacionadas à avaliação de risco. O objetivo é oferecer uma visão organizada e transparente dos dados, apoiando acompanhamento e prevenção.

> **Aviso:** o BetGuard é uma ferramenta de gestão e informação. Seus indicadores não representam diagnóstico clínico, não garantem resultados e não substituem orientação profissional.

[![CI](https://github.com/eu-waliston/BetGuard/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/eu-waliston/BetGuard/actions/workflows/ci.yml)

---

## ✨ Funcionalidades

- **Autenticação e autorização:** login com JWT e controle de acesso por perfil.
- **Gestão de usuários:** criação, edição e administração de contas.
- **Depósitos e apostas:** registro e consulta de movimentações por usuário.
- **Apostas integradas:** processamento transacional para consumir saldo e registrar a operação.
- **Monitoramento de risco:** avaliação de informações e geração de indicadores.
- **Alertas e questionários:** recursos de acompanhamento e registro de respostas.
- **Relatórios:** geração de relatórios e visualização de dados em dashboards.
- **API Keys:** solicitação, consulta e gerenciamento de chaves de acesso.
- **Proteções da API:** CORS configurável, Helmet, rate limiting e verificação de disponibilidade do banco.

## 🧱 Arquitetura

O projeto está organizado em duas aplicações principais:

| Camada | Diretório | Tecnologias |
|---|---|---|
| Frontend | `jogo-seguro-front/` | React, Vite, Axios, React Router |
| Backend | `jogo-seguro-back/` | Node.js, Express, Prisma |
| Persistência | `jogo-seguro-back/prisma/` | MySQL |

### Fluxo simplificado

```mermaid
flowchart LR
    U[Pessoa usuária] --> FE[Frontend React]
    FE -->|HTTP + JWT| API[API Express]
    API --> AUTH[Autenticação e autorização]
    AUTH --> SVC[Controllers e serviços]
    SVC --> ORM[Prisma Client]
    ORM --> DB[(MySQL)]
```

## 🛠️ Stack

**Frontend**
- React 19
- Vite
- React Router
- Axios
- Recharts
- Sass

**Backend**
- Node.js
- Express 5
- Prisma ORM
- MySQL
- JWT
- bcrypt
- Helmet
- express-rate-limit
- Jest e Supertest

## 🚀 Começando

### Pré-requisitos

- Node.js 22 ou compatível com as dependências do projeto.
- npm.
- MySQL.
- Git.

### 1. Clone o repositório

```bash
git clone https://github.com/eu-waliston/BetGuard.git
cd BetGuard
```

### 2. Configure o backend

```bash
cd jogo-seguro-back
cp .env.example .env
npm ci
npx prisma generate
npx prisma migrate deploy
npm run dev
```

Configure o arquivo `.env`:

| Variável | Finalidade |
|---|---|
| `PORT` | Porta da API. Padrão: `1330`. |
| `NODE_ENV` | Ambiente de execução. |
| `DATABASE_URL` | String de conexão MySQL usada pelo Prisma. |
| `JWT_SECRET` | Segredo forte e exclusivo para assinatura dos tokens. |
| `JWT_EXPIRES_IN` | Tempo de validade do token. |
| `CORS_ORIGINS` | Lista de origens permitidas, separadas por vírgula. |
| `ADMIN_EMAIL` | E-mail usado no envio de solicitações de API Key. |
| `ADMIN_PASS` | Senha de aplicativo SMTP/Gmail. |
| `ADMIN_DEST_EMAIL` | Destinatário das solicitações; opcional. |

As três últimas variáveis são necessárias apenas quando o fluxo de solicitação de API Key por e-mail for utilizado. Nunca compartilhe ou versione credenciais reais.

A API disponibiliza:
- `GET /health`: verificação de vida da aplicação.
- `GET /ready`: verificação de disponibilidade, incluindo conexão com o banco.
- `/api/docs`: documentação Swagger, quando habilitada pela configuração.

### 3. Configure o frontend

Em outro terminal:

```bash
cd jogo-seguro-front
cp .env.example .env
npm ci
npm run dev
```

A variável `VITE_API_URL` define a URL base da API. O valor local padrão é:

```env
VITE_API_URL=http://localhost:1330
```

## 🧪 Testes e validações

Backend:

```bash
cd jogo-seguro-back
npm test -- --runInBand
```

Frontend:

```bash
cd jogo-seguro-front
npm run lint
npm run build
```

O workflow de CI executa instalação limpa, geração do Prisma Client, testes do backend, lint e build do frontend.

## 🔐 Segurança

- As rotas privadas utilizam autenticação JWT.
- A autorização considera o perfil e a propriedade dos registros.
- As operações sensíveis devem utilizar a identidade obtida do token, não um identificador confiado ao cliente.
- As origens CORS devem ser configuradas explicitamente.
- Segredos e arquivos `.env` não devem ser enviados ao Git.
- Em produção, utilize HTTPS, segredos fortes e armazenamento seguro de credenciais.
- O endpoint `/ready` permite que a infraestrutura verifique a disponibilidade do banco.

## 🗺️ Próximas melhorias

O projeto está em modernização contínua. Entre os pontos que ainda exigem evolução e validação estão:

- Testes manuais completos com banco de dados real.
- Padronização dos identificadores e relacionamentos de usuários, após auditoria dos dados existentes.
- Migração segura de valores monetários de `Float` para `Decimal`.
- Auditoria e atualização controlada das dependências.
- Testes adicionais de carga, concorrência e recuperação.

Essas etapas dependem de validação e migrações cuidadosas para preservar a integridade dos dados.

## 📁 Estrutura do repositório

```text
BetGuard/
├── jogo-seguro-back/
│   ├── prisma/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   └── services/
│   ├── test/
│   └── package.json
├── jogo-seguro-front/
│   ├── public/
│   ├── src/
│   └── package.json
└── README.md
```

## 📄 Licença

Consulte o arquivo de licença do repositório para informações sobre uso, distribuição e contribuições.
