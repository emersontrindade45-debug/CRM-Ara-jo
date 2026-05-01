# CRM Araújo

CRM interno do Mercado Araújo para centralizar leads vindos de WhatsApp, Instagram e landing pages.

## Stack

- **Frontend:** Next.js 16 (App Router) + React 19
- **Componentes:** shadcn/ui + Tailwind CSS v4
- **API:** tRPC (type-safe)
- **ORM:** Prisma
- **Banco:** PostgreSQL via Supabase
- **Auth:** Supabase Auth
- **Automação:** n8n

## Configuração

### Pré-requisitos

- Node.js 18+
- npm
- Conta no [Supabase](https://supabase.com)

### Instalação

```bash
npm install
```

### Variáveis de Ambiente

Crie o arquivo `.env.local` na raiz do projeto:

| Variável | Descrição |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL do projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Chave anônima do Supabase |
| `DATABASE_URL` | URL de conexão do banco (pooler — para Prisma em runtime) |
| `DIRECT_URL` | URL direta do banco (para migrações Prisma) |

### Banco de dados

```bash
# Gerar cliente Prisma
npx prisma generate

# Rodar migrações (a partir do M2)
npx prisma migrate dev
```

### Desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000).

## Estrutura de Pastas

```
src/
├── app/
│   ├── (auth)/          # Login e registro
│   ├── (dashboard)/     # Área autenticada
│   │   ├── kanban/
│   │   ├── leads/[id]/
│   │   ├── relatorios/
│   │   └── admin/
│   └── api/trpc/[trpc]/ # Handler tRPC
├── components/
│   ├── ui/              # Componentes shadcn
│   ├── kanban/
│   ├── leads/
│   └── dashboard/
├── lib/
│   ├── trpc/            # Setup cliente tRPC
│   ├── supabase/        # Clientes Supabase
│   └── utils.ts
├── server/
│   ├── routers/         # Routers tRPC
│   └── trpc.ts
└── types/
    └── index.ts         # Tipos base
```

## Pipeline

```
Novo Lead → Qualificado → Proposta Enviada → Pedido → Concluído
                                                     → Perdido
```

## Perfis

| Ação | Funcionário | Admin |
|---|---|---|
| Mover lead no Kanban | ✓ | ✓ |
| Ver histórico do lead | ✓ | ✓ |
| Exportar relatórios | — | ✓ |
| Configurar pipeline | — | ✓ |
| Gerenciar usuários | — | ✓ |
