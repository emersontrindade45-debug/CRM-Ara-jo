# CRM Araújo — Briefing para Claude Code

PRD completo em [`docs/PRD.md`](docs/PRD.md).

## Visão do Produto

CRM interno do Mercado Araújo para centralizar leads vindos de WhatsApp, Instagram e landing pages. Kanban visual com pipeline configurável, histórico unificado por lead, follow-ups automáticos e dashboards de conversão. Dois perfis: **Funcionário** (operacional) e **Admin** (estratégico).

## Stack

| Camada | Tecnologia |
|---|---|
| Frontend | Next.js 14 (App Router) + React |
| Componentes | shadcn/ui + Tailwind CSS |
| Backend API | tRPC (type-safe, sem REST boilerplate) |
| ORM | Prisma |
| Banco | PostgreSQL via Supabase |
| Auth | Supabase Auth (roles: admin / funcionário) |
| Automação | n8n (webhooks de entrada, follow-ups) |
| Storage | Supabase Storage (upload de arquivos) |

## Estrutura de Pastas

```
crm-araujo/
├── docs/
│   └── PRD.md
├── prisma/
│   └── schema.prisma
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/             # login, register
│   │   ├── (dashboard)/        # área autenticada
│   │   │   ├── kanban/
│   │   │   ├── leads/[id]/
│   │   │   ├── relatorios/
│   │   │   └── admin/
│   │   └── api/
│   │       └── trpc/[trpc]/
│   ├── components/
│   │   ├── ui/                 # shadcn gerados
│   │   ├── kanban/
│   │   ├── leads/
│   │   └── dashboard/
│   ├── lib/
│   │   ├── trpc/               # client + server setup
│   │   ├── supabase/           # client, server, middleware
│   │   └── utils.ts
│   ├── server/
│   │   ├── routers/            # tRPC routers (leads, pipeline, tasks…)
│   │   └── trpc.ts
│   └── types/
│       └── index.ts
├── public/
├── .env.local
├── CLAUDE.md
└── package.json
```

## Convenções de Código

- **Linguagem:** TypeScript estrito (`strict: true`), sem `any`.
- **Componentes:** Server Components por padrão; `"use client"` só quando necessário (interatividade, hooks).
- **Estilo:** Tailwind CSS com classes do shadcn/ui; sem CSS-in-JS.
- **API:** Apenas tRPC — não criar rotas REST manualmente salvo webhooks do n8n.
- **Validação:** Zod em todos os inputs de tRPC e formulários.
- **Formatação:** Prettier + ESLint (Next.js preset); sem comentários óbvios no código.
- **Commits:** `feat:`, `fix:`, `chore:` em português ou inglês, mensagem curta.

## Identidade Visual

Referências de produto: HubSpot/Tally (Kanban limpo), Pipedrive (pipeline), Notion (histórico), Linear (tarefas).

| Token | Valor |
|---|---|
| Primária | Azul profissional — `#1E40AF` (blue-800) |
| Secundária | Cinza neutro — `#64748B` (slate-500) |
| Sucesso / Concluído | `#16A34A` (green-600) |
| Alerta / Follow-up | `#D97706` (amber-600) |
| Fundo | `#F8FAFC` (slate-50) |
| Tipografia | Inter (sans-serif do sistema) |
| Bordas | `rounded-lg`, sombras suaves `shadow-sm` |

UI deve parecer uma ferramenta B2B séria — sem gradientes excessivos, sem dark mode na v1. Kanban com colunas bem definidas, cards compactos com avatar do atendente + tag de origem do canal.

## Pipeline Padrão

```
Novo Lead → Qualificado → Proposta Enviada → Pedido → Concluído
                                                     → Perdido
```

Estágios são configuráveis pelo Admin no banco (`pipeline_stages`).

## Papéis e Permissões

| Ação | Funcionário | Admin |
|---|---|---|
| Mover lead no Kanban | Sim | Sim |
| Ver histórico do lead | Sim | Sim |
| Exportar relatórios | Não | Sim |
| Configurar pipeline/etiquetas | Não | Sim |
| Gerenciar usuários | Não | Sim |

## Milestones de Desenvolvimento

1. **Auth + scaffold** — Supabase Auth, layout base, middleware de roles
2. **Kanban core** — CRUD de leads, drag-and-drop entre colunas, persistência
3. **Histórico de lead** — timeline de interações, origem do canal, notas/tags
4. **Follow-ups e tarefas** — agendamento, lembretes, integração n8n
5. **Dashboards** — conversão por canal/atendente, ticket médio, tempo de resposta
6. **Upload de arquivos** — Supabase Storage, anexos por lead
7. **Relatórios exportáveis** — CSV/PDF, filtros por período e atendente
