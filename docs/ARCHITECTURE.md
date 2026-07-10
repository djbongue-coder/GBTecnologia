# Arquitetura do GB-Gestão Escolar S.A. Enterprise

## 🏗️ Visão Geral

O sistema **GB-Gestão Escolar S.A. Enterprise** é construído com uma arquitetura **modular**, **escalável** e **multi-plataforma**, utilizando as melhores práticas de desenvolvimento de software moderno.

## 📊 Diagrama de Arquitetura

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CLIENTES                                    │
├─────────────────┬─────────────────┬─────────────────┬─────────────────────┤
│  Web (Next.js)   │  Mobile (Flutter)│ Desktop (Electron)│   API Externa       │
└────────┬────────┴────────┬────────┴────────┬────────┴────────────────────┘
         │                 │                 │                         │
         └─────────────────┼─────────────────┘                         │
                           │                                           │
                           ▼                                           │
┌─────────────────────────────────────────────────────────────────────────────┐
│                         CLOUDFLARE CDN                                 │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────┐    │
│  │   Cache (KV)    │  │  R2 Storage      │  │   Workers (API)      │    │
│  └─────────────────┘  └─────────────────┘  └─────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                         SUPABASE PLATFORM                               │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────────┐    │
│  │ PostgreSQL DB   │  │   Auth           │  │  Realtime            │    │
│  └─────────────────┘  └─────────────────┘  └─────────────────────┘    │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 📦 Estrutura do Monorepo

Utilizamos um **monorepo** gerenciado pelo **pnpm** com **Turborepo** para otimização de builds. Esta abordagem permite:

- **Compartilhamento de código** entre diferentes partes do sistema
- **Dependências otimizadas** (evita duplicação)
- **Builds incrementais** (apenas o que mudou é recompilado)
- **Consistência de versões** entre todos os pacotes

### Estrutura de Diretórios

```
gb-gestao-escolar/
├── apps/                    # Aplicações
│   ├── web/                 # Aplicação Web (Next.js)
│   │   ├── public/          # Arquivos estáticos
│   │   ├── src/
│   │   │   ├── app/         # Rotas (App Router)
│   │   │   ├── components/  # Componentes React
│   │   │   ├── lib/         # Utilitários
│   │   │   ├── styles/      # Estilos (Tailwind CSS)
│   │   │   └── types/       # Tipos TypeScript
│   │   ├── next.config.js
│   │   └── package.json
│   │
│   ├── api/                 # Backend (Cloudflare Workers)
│   │   ├── src/
│   │   │   ├── routes/      # Rotas da API
│   │   │   ├── handlers/    # Handlers de requisição
│   │   │   ├── middleware/  # Middlewares
│   │   │   ├── types/       # Tipos
│   │   │   └── index.ts     # Entry point
│   │   ├── wrangler.toml    # Configuração Cloudflare
│   │   └── package.json
│   │
│   ├── mobile/              # Aplicação Mobile (Flutter)
│   │   ├── lib/             # Código Dart
│   │   ├── android/         # Configurações Android
│   │   ├── ios/             # Configurações iOS
│   │   ├── web/             # Build Web (opcional)
│   │   └── pubspec.yaml
│   │
│   └── desktop/             # Aplicação Desktop (Electron)
│       ├── src/
│       │   ├── main/        # Processo principal
│       │   ├── renderer/    # Processo de renderização
│       │   └── shared/      # Código compartilhado
│       ├── vite.config.ts
│       └── package.json
│
├── packages/                # Pacotes compartilhados
│   ├── core/                # Tipos e utilitários base
│   │   └── src/
│   │       ├── types/       # Tipos TypeScript
│   │       ├── utils/       # Funções utilitárias
│   │       └── index.ts
│   │
│   ├── ui/                  # Componentes de UI
│   │   └── src/
│   │       ├── components/  # Componentes reutilizáveis
│   │       ├── hooks/       # Hooks personalizados
│   │       ├── styles/      # Estilos
│   │       └── index.ts
│   │
│   ├── db/                  # Banco de dados
│   │   └── src/
│   │       ├── schema/      # Schema do banco (Drizzle ORM)
│   │       ├── migrations/  # Migrações
│   │       ├── seed/        # Dados iniciais
│   │       └── index.ts
│   │
│   ├── auth/                # Autenticação e autorização
│   │   └── src/
│   │       ├── providers/   # Provedores (Supabase, JWT)
│   │       ├── strategies/  # Estratégias de autenticação
│   │       ├── guards/      # Guards de rota
│   │       └── index.ts
│   │
│   ├── licensing/           # Sistema de licenciamento
│   │   └── src/
│   │       ├── generators/  # Geradores de licenças
│   │       ├── validators/  # Validadores de licenças
│   │       ├── types/       # Tipos de licença
│   │       └── index.ts
│   │
│   └── shared/              # Lógica compartilhada
│       └── src/
│           ├── constants/   # Constantes
│           ├── helpers/     # Funções helper
│           ├── enums/       # Enums
│           └── index.ts
│
├── docs/                    # Documentação
│   ├── ARCHITECTURE.md      # Este arquivo
│   ├── ROADMAP.md           # Roadmap de desenvolvimento
│   ├── API.md               # Documentação da API
│   ├── SETUP.md             # Guia de configuração
│   ├── DEPLOYMENT.md        # Guia de implantação
│   └── LICENSE.md           # Licença
│
├── scripts/                 # Scripts de automação
│   ├── setup.sh             # Setup inicial
│   ├── deploy.sh            # Script de deploy
│   └── backup.sh            # Script de backup
│
├── package.json             # Configuração do monorepo
├── pnpm-workspace.yaml      # Workspace do pnpm
├── turbo.json               # Configuração do TurboRepo
├── tsconfig.base.json       # Configuração base do TypeScript
├── .eslintrc.base.json      # Configuração base do ESLint
├── .prettierrc              # Configuração do Prettier
└── .gitignore               # Ignore do Git
```

## 🔧 Tecnologias por Camada

### Frontend Web (Next.js)

- **Framework**: Next.js 14 (App Router)
- **UI**: React 18 + TypeScript
- **Estilos**: Tailwind CSS + Radix UI
- **State Management**: Zustand ou React Context
- **Formulários**: React Hook Form + Zod
- **Internacionalização**: i18next

### Backend (Cloudflare Workers)

- **Runtime**: Cloudflare Workers
- **Framework**: Hono (micro-framework)
- **Validação**: Zod
- **Autenticação**: JWT + Supabase Auth
- **Cache**: Cloudflare KV
- **Armazenamento**: Cloudflare R2

### Banco de Dados (Supabase)

- **Database**: PostgreSQL
- **ORM**: Drizzle ORM
- **Autenticação**: Supabase Auth
- **Realtime**: Supabase Realtime
- **Storage**: Supabase Storage

### Mobile (Flutter)

- **Framework**: Flutter 3.19+
- **State Management**: Riverpod
- **Local Storage**: Hive
- **HTTP Client**: Dio
- **Autenticação**: Flutter AppAuth

### Desktop (Electron)

- **Framework**: Electron 28+
- **Bundler**: Vite
- **UI**: React 18 + TypeScript
- **IPC**: Electron IPC
- **Auto-update**: electron-updater

## 🔄 Fluxo de Dados

### 1. Autenticação

```
Client (Web/Mobile/Desktop) 
  → POST /api/auth/login (Cloudflare Worker)
    → Supabase Auth (JWT Token)
  ← Return Token
  → Store Token (Local Storage / Secure Storage)
  → Use Token for API Requests
```

### 2. Requisições à API

```
Client 
  → Request with Auth Token (Cloudflare Worker)
    → Validate Token (JWT)
    → Check License (Cloudflare KV)
    → Process Request
    → Query Supabase (if needed)
  ← Return Response
```

### 3. Sincronização em Tempo Real

```
Supabase Realtime
  → WebSocket Connection
  → Listen to Database Changes
  → Broadcast to Connected Clients
  → Update UI in Real-time
```

### 4. Sincronização Offline (Mobile/Desktop)

```
Client (Offline)
  → Store Data Locally (IndexedDB / Hive)
  → Queue Pending Requests
  → When Online
    → Sync with Server
    → Apply Changes
    → Resolve Conflicts
```

## 🏢 Arquitetura de Software

### Clean Architecture / Domain-Driven Design

```
┌─────────────────────────────────────────────────────────────┐
│                    APRESENTAÇÃO (UI)                          │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   Pages     │  │  Components  │  │      Hooks           │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    APLICAÇÃO (Use Cases)                      │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   Services  │  │   Repositories │  │     Validators      │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    DOMÍNIO (Core Business Logic)               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   Entities  │  │  Value Objects │  │     Aggregates       │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                    INFRAESTRUTURA                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │   API       │  │  Database    │  │     External Services │  │
│  │  (Hono)     │  │ (Supabase)   │  │ (Payment, Email, etc) │  │
│  └─────────────┘  └─────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 🔐 Sistema de Autenticação

### Fluxo de Autenticação

1. **Login**:
   - Usuário envia credenciais (email/senha)
   - Supabase Auth valida credenciais
   - Retorna JWT token
   - Token é armazenado no cliente

2. **Verificação de Token**:
   - Todas as requisições à API incluem o token no header
   - Cloudflare Worker valida o token
   - Verifica se o token não expirou
   - Verifica permissões do usuário

3. **Renovação de Token**:
   - Token de refresh é usado para obter novo access token
   - Processo transparente para o usuário

### Níveis de Permissão

```typescript
// packages/auth/src/types/permissions.ts
export enum PermissionLevel {
  STUDENT = 'student',
  TEACHER = 'teacher',
  PARENT = 'parent',
  SCHOOL_ADMIN = 'school_admin',
  COMPANY_ADMIN = 'company_admin',
  GB_ADMIN = 'gb_admin',
  SUPER_ADMIN = 'super_admin'
}

export type UserRole = keyof typeof PermissionLevel;
```

## 💳 Sistema de Licenciamento

### Tipos de Licença

| Tipo | Descrição | Limites |
|------|-----------|---------|
| **Free** | Versão gratuita | 1 escola, 50 alunos |
| **Basic** | Plano básico | 1 escola, 500 alunos |
| **Pro** | Plano profissional | 5 escolas, 5000 alunos |
| **Enterprise** | Plano empresarial | Ilimitado |
| **Custom** | Plano personalizado | Sob consulta |

### Validação de Licença

```
Client 
  → Request to API with License Key
    → Cloudflare Worker validates signature
    → Checks in Cloudflare KV for license status
    → Verifies expiration date
    → Checks feature flags
  ← Return validation result
```

### Assinatura de Licença

```typescript
// packages/licensing/src/types/license.ts
export interface License {
  id: string;
  type: LicenseType;
  customerId: string;
  schoolId?: string;
  maxSchools: number;
  maxStudents: number;
  maxUsers: number;
  features: FeatureFlags;
  expiresAt: Date;
  createdAt: Date;
  signature: string; // JWT signature
}

export interface FeatureFlags {
  multiSchool: boolean;
  multiCompany: boolean;
  payments: boolean;
  certificates: boolean;
  analytics: boolean;
  aiFeatures: boolean;
  offlineMode: boolean;
  customBranding: boolean;
}
```

## 🗃️ Banco de Dados

### Schema Principal

O banco de dados é organizado em **módulos** para facilitar a manutenção:

```
┌─────────────────────────────────────────────────────────────┐
│                    MÓDULO DE AUTENTICAÇÃO                     │
├─────────────────────────────────────────────────────────────┤
│  users, profiles, sessions, refresh_tokens, permissions       │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    MÓDULO ESCOLAR                              │
├─────────────────────────────────────────────────────────────┤
│  schools, school_years, terms, classes, subjects,             │
│  class_subjects, schedules, enrollments, attendance, grades   │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    MÓDULO FINANCEIRO                          │
├─────────────────────────────────────────────────────────────┤
│  invoices, payments, payment_methods, billing_cycles,         │
│  discounts, fees, financial_reports                           │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    MÓDULO DE RH                               │
├─────────────────────────────────────────────────────────────┤
│  employees, departments, positions, salaries, payrolls,      │
│  time_tracking, leaves, benefits                              │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    MÓDULO DE LICENCIAMENTO                    │
├─────────────────────────────────────────────────────────────┤
│  licenses, license_activations, customers, subscriptions      │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│                    MÓDULO DE SISTEMA                          │
├─────────────────────────────────────────────────────────────┤
│  system_settings, audit_logs, notifications, files, backups   │
└─────────────────────────────────────────────────────────────┘
```

### Relacionamentos

```
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│   Company    │       │   School     │       │    User      │
└──────────────┘       └──────────────┘       └──────────────┘
       │                        │                        │
       │ 1:N                   │ 1:N                   │ 1:N
       ▼                        ▼                        ▼
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│  Department  │       │    Class     │       │   Profile    │
└──────────────┘       └──────────────┘       └──────────────┘
       │                        │                        │
       │ 1:N                   │ N:M                   │ 1:1
       ▼                        ▼                        ▼
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│   Employee   │◄──────►│ Enrollment   │◄──────►│   Student    │
└──────────────┘       └──────────────┘       └──────────────┘
       │                        │                        │
       │ N:M                   │ 1:N                   │ N:M
       ▼                        ▼                        ▼
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│   Position   │       │   Subject    │       │  Attendance  │
└──────────────┘       └──────────────┘       └──────────────┘
```

## 🌐 API Design

### RESTful API (Cloudflare Workers)

- **Base URL**: `https://api.gbtecnologia.com/v1`
- **Content-Type**: `application/json`
- **Authentication**: `Bearer <token>`

### Endpoints Principais

```
# Autenticação
POST   /auth/login          - Login
POST   /auth/register       - Registro
POST   /auth/refresh        - Refresh token
POST   /auth/logout         - Logout
GET    /auth/me             - Dados do usuário

# Escolas
GET    /schools             - Listar escolas
POST   /schools             - Criar escola
GET    /schools/:id         - Obter escola
PUT    /schools/:id         - Atualizar escola
DELETE /schools/:id         - Remover escola

# Alunos
GET    /students            - Listar alunos
POST   /students            - Criar aluno
GET    /students/:id        - Obter aluno
PUT    /students/:id        - Atualizar aluno
DELETE /students/:id        - Remover aluno

# Turmas
GET    /classes             - Listar turmas
POST   /classes             - Criar turma
GET    /classes/:id         - Obter turma
PUT    /classes/:id         - Atualizar turma
DELETE /classes/:id         - Remover turma

# Matrículas
GET    /enrollments         - Listar matrículas
POST   /enrollments         - Criar matrícula
GET    /enrollments/:id     - Obter matrícula
PUT    /enrollments/:id     - Atualizar matrícula
DELETE /enrollments/:id     - Remover matrícula

# Financeiro
GET    /invoices            - Listar faturas
POST   /invoices            - Criar fatura
GET    /invoices/:id        - Obter fatura
PUT    /invoices/:id        - Atualizar fatura
POST   /payments            - Registrar pagamento
GET    /payments/:id        - Obter pagamento

# Licenciamento
POST   /license/validate    - Validar licença
POST   /license/activate    - Ativar licença
GET    /license/status      - Status da licença
```

### Response Format

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  },
  "message": "Operação realizada com sucesso"
}
```

### Error Format

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Dados inválidos",
    "details": {
      "email": "Email inválido",
      "password": "Senha deve ter no mínimo 8 caracteres"
    }
  }
}
```

## 🔄 Sincronização em Tempo Real

### WebSocket (Supabase Realtime)

```javascript
// Assinar mudanças em tempo real
const subscription = supabase
  .channel('school_updates')
  .on(
    'postgres_changes',
    { event: '*', schema: 'public', table: 'schools' },
    (payload) => {
      console.log('Change received!', payload)
      // Atualizar UI
    }
  )
  .subscribe()
```

### Sincronização Offline

1. **Detecção de Conexão**:
   - Monitorar status da conexão
   - Armazenar requisições pendentes

2. **Armazenamento Local**:
   - IndexedDB (Web)
   - Hive (Flutter)
   - SQLite (Desktop)

3. **Sincronização**:
   - Quando a conexão é restabelecida
   - Enviar requisições pendentes
   - Resolver conflitos
   - Atualizar dados locais

## 📊 Performance e Escalabilidade

### Cache (Cloudflare KV)

```typescript
// Cache de dados freqüentemente acessados
const cacheKey = `school:${schoolId}`;
const cachedData = await CACHE.get(cacheKey);

if (cachedData) {
  return JSON.parse(cachedData);
}

// Buscar do banco
const data = await fetchFromDatabase(schoolId);

// Armazenar no cache (TTL: 5 minutos)
await CACHE.put(cacheKey, JSON.stringify(data), { expirationTtl: 300 });
```

### Rate Limiting

```typescript
// Limitar requisições por IP
const ip = request.headers.get('CF-Connecting-IP');
const key = `ratelimit:${ip}`;
const limit = 100; // 100 requisições por minuto
const window = 60;

const count = await RATE_LIMIT.get(key) || 0;

if (count >= limit) {
  return new Response('Too many requests', { status: 429 });
}

await RATE_LIMIT.put(key, count + 1, { expirationTtl: window });
```

## 🛡️ Segurança

### 1. Autenticação e Autorização
- JWT tokens com expiração
- Refresh tokens seguros
- Validação de permissões em todas as requisições

### 2. Proteção de Dados
- Criptografia de dados sensíveis
- HTTPS obrigatório
- CORS configurado
- Proteção contra CSRF

### 3. Validação de Input
- Zod para validação de schemas
- Sanitização de inputs
- Prevenção de SQL Injection (ORM)

### 4. Audit Trail
- Log de todas as operações sensíveis
- Armazenamento seguro de logs
- Monitoramento de atividades suspeitas

## 🚀 Implantação

### Ambientes

| Ambiente | Domínio | Descrição |
|----------|---------|-----------|
| Desenvolvimento | `dev.gbtecnologia.com` | Ambiente de desenvolvimento |
| Staging | `staging.gbtecnologia.com` | Ambiente de testes |
| Produção | `gbtecnologia.com` | Ambiente de produção |

### CI/CD (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy

on:
  push:
    branches: [main, develop]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - run: pnpm install
      - run: pnpm build
      - run: pnpm --filter @gb/api deploy
      - run: pnpm --filter @gb/web deploy
```

## 📈 Monitoramento

### Métricas
- Tempo de resposta da API
- Taxa de erros
- Usuários ativos
- Uso de recursos

### Alertas
- Erros críticos
- Alto tempo de resposta
- Falhas de autenticação
- Problemas de licenciamento

### Logging
- Logs estruturados
- Nível de log configurável
- Rotação de logs
- Armazenamento centralizado

## 🎯 Próximos Passos

1. **Configurar Supabase**: Criar projeto e configurar banco de dados
2. **Configurar Cloudflare**: Criar Workers, KV namespaces, R2 buckets
3. **Desenvolver Schema do Banco**: Definir tabelas e relacionamentos
4. **Implementar Autenticação**: Sistema de login e autorização
5. **Implementar Licenciamento**: Sistema de validação de licenças
6. **Desenvolver API**: Endpoints principais
7. **Desenvolver Frontend**: Interface do usuário
8. **Testes**: Testes unitários, de integração e E2E
9. **Implantação**: Deploy para produção

---

**Versão**: 1.0.0  
**Última Atualização**: Julho 2024  
**Autor**: GB Tecnologia
