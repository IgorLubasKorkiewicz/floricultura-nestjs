# Sistema de Floricultura

> Sistema de Floricultura desenvolvido para a disciplina de Backend do IFRS - Campus Rio Grande.
> A aplicacao permite gerenciar produtos (flores, plantas, vasos e arranjos), pedidos, perfis e usuarios utilizando NestJS, Prisma ORM 7 e PostgreSQL (Neon).

## Tecnologias utilizadas
- Node.js, NestJS, Prisma ORM 7.10.0, PostgreSQL (Neon)
- JWT (@nestjs/jwt), Bcrypt, class-validator

## Pre-requisitos
Node.js 20+, npm, Git e conta no Neon.

## Instalacao
    git clone https://github.com
    cd SEU_REPOSITORIO
    npm install

## Variaveis de ambiente
Crie um arquivo .env na raiz do projeto (baseado no .env.example):

    DATABASE_URL="postgresql://usuario:senha@host/database?sslmode=require"
    JWT_SECRET="uma_chave_super_secreta"
    PORT=3000

## Migracoes
    npx prisma migrate dev
    npx prisma generate

## Executando
    npm run start:dev

A API fica disponivel em http://localhost:3000.

## Estrutura do projeto
    src/
    ├── auth/        (module, controller, service, guard, decorator, dto)
    ├── common/      (prisma-errors)
    ├── prisma/      (module, service)
    ├── usuarios/    (module, controller, service, dto)
    ├── perfis/      (module, controller, service, dto)
    ├── produtos/    (module, controller, service, dto)
    ├── pedidos/     (module, controller, service, dto)
    ├── relatorios/  (module, controller, service)
    ├── app.module.ts
    └── main.ts
    prisma/
    ├── schema.prisma
    └── migrations/
    prisma7.config.ts

## Autenticacao
Fluxo: registrar (POST /auth/register) -> logar (POST /auth/login) -> receber o token -> enviar Authorization: Bearer SEU_TOKEN.

## Rotas da API

| Metodo | Rota | Descricao | Publica? |
|---|---|---|---|
| POST | /auth/register | Cadastro de usuario | Sim |
| POST | /auth/login | Login (retorna JWT) | Sim |
| GET | /usuarios | Lista usuarios | Nao |
| POST | /perfis | Cria perfil (1:1 com usuario) | Nao |
| GET | /produtos | Lista produtos (aceita ?nome=) | Nao |
| GET | /produtos/:id | Busca produto | Nao |
| POST | /produtos | Cria produto | Nao |
| PATCH | /produtos/:id | Atualiza produto | Nao |
| DELETE | /produtos/:id | Remove produto | Nao |
| GET | /pedidos | Lista pedidos | Nao |
| GET | /pedidos/:id | Busca pedido | Nao |
| POST | /pedidos | Cria pedido (valida e desconta estoque) | Nao |
| PATCH | /pedidos/:id/entregar | Registra entrega do pedido | Nao |
| DELETE | /pedidos/:id | Cancela/remove pedido (devolve estoque se pendente) | Nao |
| GET | /relatorios/pedidos-detalhados | Consulta avancada unindo 4 tabelas (pedidos, usuarios, perfis, produtos) | Nao |
| GET | /relatorios/dashboard | Totais gerais da floricultura | Nao |

## Testando a API
Testes realizados via terminal com curl (ou Insomnia / Postman / Thunder Client).

## Integrantes
- Igor (complete com seu nome completo e o da dupla, se houver)

## Licenca
Projeto desenvolvido exclusivamente para fins academicos na disciplina de Backend do IFRS.
