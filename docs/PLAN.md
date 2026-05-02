# CRM Araújo — Plano de Execução

> Estratégia: **UI-first**. Cada milestone entrega telas funcionais com dados mockados antes de conectar o backend real. Assim o fluxo visual é validado antes da lógica de dados.

---

## M0 — Setup & Scaffold

**Branch:** `main` (base)
**Objetivo:** Projeto inicializado, dependências instaladas, estrutura de pastas criada, variáveis de ambiente configuradas e CI pronto para receber código.

### Entregas

- [x] `npx create-next-app@latest` com TypeScript, Tailwind e App Router
- [x] Instalar e configurar shadcn/ui (`npx shadcn-ui@latest init`) + componentes base (button, input, label, form, card, avatar, badge, separator, dropdown-menu)
- [x] Instalar dependências: `@trpc/server`, `@trpc/client`, `@trpc/next`, `@tanstack/react-query`, `prisma`, `@prisma/client`, `zod`, `@supabase/supabase-js`, `@supabase/ssr`, `react-hook-form`, `@hookform/resolvers`
- [x] Criar estrutura de pastas conforme `CLAUDE.md` (`app/`, `components/`, `lib/`, `server/`, `types/`)
- [x] Configurar tokens de cor do design system via `@theme` em `globals.css` (Tailwind v4 — sem `tailwind.config.ts`)
- [x] Configurar fonte Inter em `layout.tsx`
- [x] Criar `.env.local` com variáveis: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `DATABASE_URL`, `DIRECT_URL` + `.env.local.example` documentado
- [x] Configurar ESLint + Prettier
- [x] Criar `src/types/index.ts` com tipos base (`Lead`, `PipelineStage`, `User`, `Interaction`)
- [x] README básico com instruções de setup

**Commit final:** `chore: scaffold inicial do projeto CRM Araújo`

---

## M1 — Auth + Layout Base

**Branch:** `feat/auth`
**Objetivo:** Fluxo completo de login/logout funcionando com Supabase Auth, middleware protegendo rotas e layout shell do dashboard com sidebar e header.

### Entregas — UI (mock primeiro)

- [ ] Página `/login` com formulário (email + senha) estilizado com shadcn/ui
- [ ] Layout shell do dashboard: sidebar com navegação (Kanban, Leads, Relatórios, Admin), header com avatar do usuário
- [ ] Sidebar colapsável em mobile
- [ ] Página `/admin` visualmente bloqueada para perfil Funcionário (badge "Sem acesso")

### Entregas — Backend

- [ ] Configurar Supabase Auth no projeto (client em `lib/supabase/client.ts`, server em `lib/supabase/server.ts`)
- [ ] Middleware Next.js em `middleware.ts`: redireciona `/dashboard` para `/login` se sem sessão
- [ ] Lógica de roles via `user_metadata.role` no Supabase (`admin` | `funcionario`)
- [ ] Hook `useUser()` retornando sessão e role atual
- [ ] Proteção de rotas `/admin/*` por role no middleware
- [ ] Logout funcional no header

**Commit final:** `feat: autenticação com Supabase Auth e layout base do dashboard`

---

## M2 — Kanban Core

**Branch:** `feat/kanban`
**Objetivo:** Kanban interativo com drag-and-drop funcionando, cards de lead com informações essenciais e persistência real no banco.

### Entregas — UI (mock primeiro)

- [ ] Componente `KanbanBoard` com colunas: Novo Lead, Qualificado, Proposta Enviada, Pedido, Concluído, Perdido
- [ ] Componente `KanbanColumn` com contador de cards por coluna
- [ ] Componente `LeadCard` com: nome, canal de origem (badge colorido), atendente (avatar), data de entrada, tag de etiqueta
- [ ] Badges de canal: `WhatsApp` (verde), `Instagram` (roxo), `Landing Page` (azul)
- [ ] Drag-and-drop entre colunas com `@dnd-kit/core`
- [ ] Estado otimista ao mover card (move visualmente antes de confirmar no backend)
- [ ] Modal de criação rápida de lead (nome, telefone, canal)
- [ ] Skeleton loader no carregamento inicial

### Entregas — Backend

- [ ] Schema Prisma: tabelas `leads`, `pipeline_stages`, `users`
- [ ] `prisma migrate dev` gerando tabelas no Supabase
- [ ] tRPC setup: `src/lib/trpc/`, `src/server/trpc.ts`, `app/api/trpc/[trpc]/route.ts`
- [ ] Router `leads`: `list`, `create`, `updateStage`, `delete`
- [ ] Router `pipeline`: `listStages` (configurável por admin)
- [ ] Substituir mocks do Kanban pelos dados reais via tRPC

**Commit final:** `feat: kanban interativo com drag-and-drop e persistência via tRPC`

---

## M3 — Perfil do Lead & Histórico

**Branch:** `feat/lead-detail`
**Objetivo:** Página de detalhe do lead com timeline de interações, notas, tags e origem de canal visíveis.

### Entregas — UI (mock primeiro)

- [ ] Página `/dashboard/leads/[id]` com layout de duas colunas: info do lead (esquerda) + timeline (direita)
- [ ] Coluna esquerda: nome, telefone, canal, atendente, etiquetas, estágio atual
- [ ] Timeline de interações com ícone por tipo (mensagem WhatsApp, nota manual, mudança de estágio, follow-up)
- [ ] Componente de adição de nota inline (textarea + botão salvar)
- [ ] Componente de tags: adicionar/remover etiquetas coloridas
- [ ] Breadcrumb de navegação Kanban → Lead

### Entregas — Backend

- [ ] Schema Prisma: tabelas `interactions`, `tags`, `lead_tags`
- [ ] Router `interactions`: `listByLead`, `createNote`
- [ ] Router `tags`: `list`, `create`, `assignToLead`, `removeFromLead`
- [ ] Webhook endpoint `/api/webhooks/n8n` (POST) para receber interações externas (WhatsApp/Instagram) e salvar em `interactions`
- [ ] Substituir mocks da página de detalhe por dados reais

**Commit final:** `feat: página de detalhe do lead com histórico de interações e tags`

---

## M4 — Follow-ups & Tarefas

**Branch:** `feat/followups`
**Objetivo:** Sistema de agendamento de follow-ups por lead, com lembretes visíveis no dashboard e integração com n8n para automação.

### Entregas — UI (mock primeiro)

- [ ] Widget "Follow-ups Pendentes" na sidebar: lista de leads com lembrete vencido ou próximo
- [ ] Componente `FollowUpForm`: data/hora, responsável, mensagem opcional
- [ ] Na página do lead: seção "Próximo Follow-up" com badge de urgência (vencido = vermelho, hoje = âmbar, futuro = cinza)
- [ ] Toast de confirmação ao agendar

### Entregas — Backend

- [ ] Schema Prisma: tabela `follow_ups` (lead_id, assigned_to, scheduled_at, message, status)
- [ ] Router `followUps`: `listPending`, `create`, `markDone`, `listByLead`
- [ ] Webhook de saída para n8n: ao criar follow-up, dispara evento `follow_up.created` com payload do lead
- [ ] Endpoint n8n recebe evento e dispara mensagem agendada no canal correto (WhatsApp/etc.)
- [ ] Substituir mocks pelos dados reais

**Commit final:** `feat: follow-ups agendados com integração n8n para automação`

---

## M5 — Dashboards

**Branch:** `feat/dashboards`
**Objetivo:** Página de dashboards com métricas operacionais e estratégicas em tempo real.

### Entregas — UI (mock primeiro)

- [ ] Layout da página `/dashboard` com grid de cards de métricas
- [ ] Card: Total de leads por estágio (barra horizontal)
- [ ] Card: Leads por canal de origem (pizza/donut) — WhatsApp vs Instagram vs Landing
- [ ] Card: Taxa de conversão (% de Novo → Concluído)
- [ ] Card: Ticket médio (se houver valor de pedido)
- [ ] Card: Tempo médio de resposta por atendente
- [ ] Filtro de período: Hoje / 7 dias / 30 dias / Personalizado
- [ ] Componente de gráficos com `recharts`

### Entregas — Backend

- [ ] Schema Prisma: campo `value` em `leads`, campo `responded_at` em `interactions`
- [ ] Router `analytics`: `conversionByStage`, `leadsByChannel`, `avgResponseTime`, `avgTicket`
- [ ] Queries agregadas no Prisma com `groupBy` e `_avg`
- [ ] Filtro de período aplicado nas queries via Zod (startDate, endDate)
- [ ] Substituir mocks dos gráficos por dados reais

**Commit final:** `feat: dashboards com métricas de conversão, canal e performance`

---

## M6 — Upload de Arquivos

**Branch:** `feat/uploads`
**Objetivo:** Anexos por lead armazenados no Supabase Storage, visíveis na timeline do lead.

### Entregas — UI (mock primeiro)

- [ ] Componente `FileUpload` com drag-and-drop de arquivo + preview de nome/tipo
- [ ] Lista de anexos na página do lead: ícone por tipo (PDF, imagem, doc), nome, data e link de download
- [ ] Upload com barra de progresso

### Entregas — Backend

- [ ] Configurar bucket `lead-attachments` no Supabase Storage com políticas RLS
- [ ] Router `attachments`: `upload` (gera signed URL), `listByLead`, `delete`
- [ ] Salvar referência do arquivo em tabela `attachments` (lead_id, file_name, storage_path, uploaded_by)
- [ ] Download via URL pública assinada (expiração de 1h)

**Commit final:** `feat: upload de arquivos por lead com Supabase Storage`

---

## M7 — Relatórios Exportáveis

**Branch:** `feat/relatorios`
**Objetivo:** Página de relatórios com filtros e exportação em CSV e PDF para Admin.

### Entregas — UI (mock primeiro)

- [ ] Página `/dashboard/relatorios` (visível só para Admin)
- [ ] Tabela de leads com colunas: nome, canal, atendente, estágio, data entrada, valor, tempo no funil
- [ ] Filtros: período, canal, atendente, estágio
- [ ] Botões "Exportar CSV" e "Exportar PDF"
- [ ] Paginação da tabela

### Entregas — Backend

- [ ] Router `reports`: `listLeads` com filtros compostos via Zod
- [ ] Endpoint `/api/export/csv` gerando CSV com `papaparse`
- [ ] Endpoint `/api/export/pdf` gerando PDF com `@react-pdf/renderer`
- [ ] Proteção de rota por role (`admin` only) no middleware

**Commit final:** `feat: página de relatórios com exportação CSV e PDF`

---

## M8 — Ajustes de Admin

**Branch:** `feat/admin`
**Objetivo:** Painel admin para configurar pipeline, etiquetas e gerenciar usuários.

### Entregas — UI (mock primeiro)

- [ ] Página `/dashboard/admin/pipeline`: lista de estágios com drag para reordenar + botão adicionar/remover
- [ ] Página `/dashboard/admin/etiquetas`: CRUD de tags com picker de cor
- [ ] Página `/dashboard/admin/usuarios`: lista de usuários, botão convidar (email), alterar role

### Entregas — Backend

- [ ] Router `admin.pipeline`: `reorder`, `create`, `delete`
- [ ] Router `admin.tags`: `create`, `update`, `delete`
- [ ] Router `admin.users`: `list`, `invite` (Supabase Auth invite), `updateRole`
- [ ] RLS no Supabase bloqueando mutações de pipeline/tags para role `funcionario`

**Commit final:** `feat: painel admin com configuração de pipeline, etiquetas e usuários`

---

## M9 — Polimento & QA

**Branch:** `feat/polish`
**Objetivo:** Experiência refinada, erros tratados, responsividade validada e performance aceitável.

### Entregas

- [ ] Estados de erro em todos os formulários (mensagens Zod traduzidas)
- [ ] Estados vazios com ilustração (sem leads, sem follow-ups, sem relatórios)
- [ ] Loading skeletons em todas as listas e cards
- [ ] Layout responsivo validado em mobile (375px) e tablet (768px)
- [ ] Acessibilidade: foco visível, aria-labels nos botões de ação
- [ ] Revisão de RLS no Supabase (testar queries com role funcionario)
- [ ] Variáveis de ambiente documentadas no README

**Commit final:** `chore: polish, tratamento de erros e responsividade`

---

## M10 — Deploy

**Branch:** `main` (merge final)
**Objetivo:** Aplicação em produção na Vercel conectada ao Supabase de produção.

### Entregas

- [ ] Criar projeto no Supabase (produção) e rodar `prisma migrate deploy`
- [ ] Criar projeto na Vercel e conectar ao repositório
- [ ] Configurar variáveis de ambiente na Vercel (`NEXT_PUBLIC_SUPABASE_URL`, etc.)
- [ ] Configurar domínio customizado (se houver)
- [ ] Testar fluxo completo em produção: login → criar lead → mover kanban → ver histórico → exportar
- [ ] Configurar n8n apontando para URL de produção dos webhooks
- [ ] Ativar RLS em todas as tabelas do Supabase produção

**Commit final:** `chore: deploy em produção — Vercel + Supabase`

---

## Resumo de Branches

| Branch | Milestone |
|---|---|
| `main` | M0 scaffold + M10 deploy |
| `feat/auth` | M1 — Auth + layout |
| `feat/kanban` | M2 — Kanban core |
| `feat/lead-detail` | M3 — Perfil e histórico |
| `feat/followups` | M4 — Follow-ups |
| `feat/dashboards` | M5 — Dashboards |
| `feat/uploads` | M6 — Upload de arquivos |
| `feat/relatorios` | M7 — Relatórios |
| `feat/admin` | M8 — Painel admin |
| `feat/polish` | M9 — QA e polimento |

> Cada branch é mergeada em `main` via PR ao concluir todos os checkboxes do milestone.
