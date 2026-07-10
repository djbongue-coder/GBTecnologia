# Arquitetura do Sistema - GB Tecnologia

## 📐 Visão Geral

O sistema **GB Tecnologia** é uma plataforma **SaaS multi-escola** com arquitetura modular, projetada para escalabilidade, segurança e funcionamento **online/offline**. A arquitetura é baseada em:

- **Backend**: Microsserviços (NestJS) + API REST/GraphQL.
- **Frontend**: Aplicações independentes (Web, Mobile, Desktop) com código compartilhado.
- **Banco de Dados**: PostgreSQL (principal) + SQLite (offline).
- **Autenticação**: JWT + RBAC (Role-Based Access Control).
- **Licenciamento**: Sistema de chaves de licença com validação online/offline.

---

## 🏗️ Diagrama da Arquitetura

```mermaid
graph TD
    A[Clientes] -->|HTTP/HTTPS| B[Load Balancer]
    B --> C[API Gateway]
    C --> D[Backend - NestJS]
    D --> E[PostgreSQL]
    D --> F[Redis - Cache]
    D --> G[S3 - Storage]
    
    H[Desktop/Mobile] -->|Offline| I[SQLite Local]
    I -->|Sync| D
    
    J[Admin Panel] --> D
    K[Escolas] --> D
```

---

## 📦 Estrutura do Monorepo

```
/GB Tecnologia
├── apps/
│   ├── api/               # Backend (NestJS)
│   │   ├── src/
│   │   │   ├── modules/   # Módulos (escolas, usuários, financeiro, etc.)
│   │   │   ├── common/    # Utilitários, interceptors, guards
│   │   │   └── main.ts    # Entry point
│   │   └── Dockerfile
│   │
│   ├── web/               # Frontend Web (React + Vite)
│   │   ├── src/
│   │   │   ├── pages/     # Páginas
│   │   │   ├── components/# Componentes reutilizáveis
│   │   │   ├── hooks/     # Custom hooks
│   │   │   └── App.tsx    # Entry point
│   │   └── Dockerfile
│   │
│   ├── mobile/            # Mobile (React Native + Expo)
│   │   ├── src/
│   │   │   ├── screens/   # Telas
│   │   │   ├── components/# Componentes
│   │   │   └── App.tsx    # Entry point
│   │   └── app.json       # Configuração Expo
│   │
│   └── desktop/           # Desktop (Electron + React)
│       ├── src/
│       │   ├── main/      # Processo principal (Electron)
│       │   ├── renderer/  # Frontend (React)
│       │   └── preload/   # Scripts de pré-carregamento
│       └── Dockerfile
│
├── packages/
│   ├── shared/            # Código compartilhado
│   │   ├── src/
│   │   │   ├── types/     # Tipos TypeScript
│   │   │   ├── utils/     # Funções utilitárias
│   │   │   ├── hooks/     # Hooks compartilhados
│   │   │   └── constants/ # Constantes globais
│   │   └── package.json
│   │
│   ├── db/                # Schema do banco (Prisma)
│   │   ├── schema.prisma  # Schema principal
│   │   ├── migrations/    # Migrações
│   │   └── seeders/       # Dados iniciais
│   │
│   ├── auth/              # Sistema de autenticação
│   │   ├── src/
│   │   │   ├── strategies/# Estratégias (JWT, Local)
│   │   │   ├── guards/    # Guards (RBAC)
│   │   │   └── decorators/# Decorators (Roles, Permissions)
│   │   └── package.json
│   │
│   └── licensing/         # Sistema de licenciamento
│       ├── src/
│       │   ├── validators/# Validadores de licença
│       │   ├── generators/ # Geradores de chaves
│       │   └── models/    # Modelos de licença
│       └── package.json
│
├── docker/
│   ├── docker-compose.yml # Configuração Docker
│   ├── Dockerfile.api     # Dockerfile para API
│   ├── Dockerfile.web     # Dockerfile para Web
│   └── nginx/
│       └── nginx.conf     # Configuração Nginx
│
├── docs/                  # Documentação
│   ├── ARCHITECTURE.md    # Este arquivo
│   ├── SETUP.md           # Guia de configuração
│   └── LICENSING.md       # Sistema de licenças
│
└── .github/workflows/     # GitHub Actions
    ├── ci.yml             # Integração contínua
    ├── cd.yml             # Entrega contínua
    └── test.yml           # Testes automatizados
```

---

## 🔌 Backend (NestJS)

### **Módulos Principais**
| Módulo          | Descrição                                                                 |
|-----------------|---------------------------------------------------------------------------|
| **Auth**        | Autenticação (JWT, Local), RBAC, gerenciamento de sessões.               |
| **Users**       | Gerenciamento de usuários (CRUD, perfis, permissões).                   |
| **Schools**     | Gerenciamento de escolas (multi-tenancy).                                |
| **Licensing**   | Validação de licenças, geração de chaves, limites de uso.                |
| **Finance**     | Gestão financeira (contas a pagar/receber, boletos, relatórios).         |
| **HR**          | Gestão de RH (funcionários, folha de pagamento, benefícios).             |
| **Academic**    | Gestão acadêmica (turmas, disciplinas, notas, frequência).               |
| **Sync**        | Sincronização offline/online (SQLite → PostgreSQL).                      |

### **Tecnologias**
- **Framework**: NestJS (TypeScript)
- **Banco de Dados**: PostgreSQL (TypeORM ou Prisma)
- **Cache**: Redis
- **Storage**: AWS S3 ou MinIO
- **Autenticação**: Passport.js + JWT
- **Validação**: class-validator + class-transformer
- **Testes**: Jest + Supertest

---

## 🖥️ Frontend (React)

### **Aplicações**
| Aplicação   | Tecnologia               | Descrição                                  |
|-------------|--------------------------|--------------------------------------------|
| **Web**     | React + Vite + Tailwind  | Painel administrativo e módulos.          |
| **Mobile**  | React Native + Expo      | App para gestão móvel (offline-first).    |
| **Desktop** | Electron + React         | App desktop com atualizações automáticas. |

### **Estrutura Compartilhada**
- **Types**: Tipos TypeScript compartilhados (ex: `User`, `School`, `License`).
- **Hooks**: Hooks reutilizáveis (ex: `useAuth`, `useSync`, `useLicense`).
- **Utils**: Funções utilitárias (ex: `formatCurrency`, `validateCPF`).
- **Components**: Componentes UI compartilhados (ex: `Button`, `Modal`, `Table`).

### **Tecnologias**
- **UI**: TailwindCSS ou Material-UI
- **Estado Global**: Zustand ou Redux Toolkit
- **Navegação**: React Router (Web) / React Navigation (Mobile)
- **Formulários**: React Hook Form + Zod
- **Testes**: Vitest + React Testing Library

---

## 📱 Funcionamento Offline

### **Estratégia**
1. **Web (PWA)**: Service Worker + Cache API + IndexedDB.
2. **Mobile/Desktop**: SQLite local + sincronização em segundo plano.

### **Fluxo de Sincronização**
```mermaid
sequenceDiagram
    participant Client as Cliente (Offline)
    participant LocalDB as SQLite/IndexedDB
    participant Server as Servidor (PostgreSQL)
    
    Client->>LocalDB: Salva dados localmente
    Client->>Server: Verifica conexão
    alt Online
        Client->>Server: Envia dados pendentes
        Server->>Client: Confirma sincronização
        Client->>LocalDB: Limpa dados sincronizados
    else Offline
        Client->>LocalDB: Continua usando dados locais
    end
```

### **Tecnologias**
- **Web**: Workbox (PWA)
- **Mobile/Desktop**: SQLite + `expo-sqlite` (React Native) / `better-sqlite3` (Electron)
- **Sync**: Biblioteca customizada (ou `rxdb` para sincronização reativa).

---

## 🔐 Sistema de Autenticação

### **Fluxo**
1. **Login**: Usuário envia credenciais (email/senha).
2. **Validação**: Backend valida credenciais e gera token JWT.
3. **Token**: Frontend armazena token (localStorage ou AsyncStorage).
4. **RBAC**: Backend valida permissões via `roles` e `permissions`.

### **Estrutura do Token JWT**
```json
{
  "sub": "user_id",
  "email": "user@example.com",
  "schoolId": "school_id",
  "roles": ["admin", "teacher"],
  "permissions": ["read:users", "write:grades"],
  "iat": 1700000000,
  "exp": 1700003600
}
```

### **RBAC (Role-Based Access Control)**
| Role          | Permissões                                                                 |
|---------------|-----------------------------------------------------------------------------|
| **Super Admin** | Acesso total (todas as escolas, todos os módulos).                        |
| **Admin**      | Gerenciamento de usuários, configurações da escola.                       |
| **Teacher**    | Lançamento de notas, frequência, turmas.                                  |
| **Student**    | Visualização de notas, horários, materiais.                              |
| **Parent**     | Visualização de notas e frequência do filho.                              |
| **Finance**    | Acesso ao módulo financeiro (contas, boletos).                            |
| **HR**         | Acesso ao módulo de RH (funcionários, folha).                             |

---

## 📜 Sistema de Licenciamento

### **Modelo de Licença**
| Tipo          | Descrição                                                                 | Limites                          |
|---------------|---------------------------------------------------------------------------|----------------------------------|
| **Free**      | Versão gratuita (limitada).                                               | 1 escola, 50 usuários.            |
| **Basic**     | Plano básico.                                                             | 5 escolas, 200 usuários.          |
| **Pro**       | Plano profissional.                                                       | 20 escolas, 1000 usuários.        |
| **Enterprise**| Plano empresarial.                                                        | Ilimitado.                       |

### **Validação**
1. **Chave de Licença**: Gerada pelo painel administrativo (ex: `GBTEC-XXXX-XXXX-XXXX`).
2. **Validação Offline**: Chave assinada digitalmente (JWT ou RSA).
3. **Validação Online**: Backend verifica validade e limites.
4. **Expiração**: Licenças podem ter data de expiração.

### **Estrutura da Chave**
```json
{
  "licenseKey": "GBTEC-XXXX-XXXX-XXXX",
  "schoolId": "school_id",
  "type": "Pro",
  "maxSchools": 20,
  "maxUsers": 1000,
  "expiresAt": "2025-12-31",
  "signature": "..."  // Assinatura digital
}
```

---

## 🚀 CI/CD (GitHub Actions)

### **Fluxo de CI/CD**
1. **Pull Request**: Executa lint, testes e build.
2. **Merge na `main`**: Gera imagem Docker e faz deploy para staging.
3. **Release**: Faz deploy para produção (manual ou automático).

### **Ambientes**
| Ambiente   | Descrição                          | URL                          |
|------------|------------------------------------|------------------------------|
| **Dev**    | Desenvolvimento local.             | localhost                    |
| **Staging**| Testes e validação.                | staging.gbtecnologia.com     |
| **Prod**   | Produção.                          | app.gbtecnologia.com         |

---

## 🔧 Configuração de Ambiente

### **Variáveis de Ambiente**
| Variável               | Descrição                                  | Exemplo                          |
|------------------------|--------------------------------------------|----------------------------------|
| `DATABASE_URL`         | URL do PostgreSQL.                         | `postgresql://user:pass@localhost:5432/db` |
| `JWT_SECRET`           | Segredo para assinatura JWT.               | `super_secret_key`               |
| `REDIS_URL`            | URL do Redis.                              | `redis://localhost:6379`         |
| `LICENSE_SECRET`       | Segredo para assinatura de licenças.       | `license_secret_key`            |
| `AWS_S3_BUCKET`        | Bucket S3 para storage.                    | `gbtecnologia-bucket`           |

---

## 📊 Escalabilidade

### **Backend**
- **Horizontal Scaling**: Deploy em múltiplos containers (Docker + Kubernetes).
- **Load Balancer**: Nginx ou AWS ALB.
- **Database**: PostgreSQL com réplicas de leitura.
- **Cache**: Redis para reduzir carga no banco.

### **Frontend**
- **CDN**: Cloudflare ou AWS CloudFront para assets estáticos.
- **PWA**: Cache agressivo para reduzir requisições.

### **Banco de Dados**
- **Partitioning**: Tabelas particionadas por `schoolId` (multi-tenancy).
- **Indexing**: Índices otimizados para consultas frequentes.

---

## 🔒 Segurança

### **Medidas**
1. **Autenticação**: JWT com expiração curta + refresh tokens.
2. **Criptografia**: Dados sensíveis (senhas, CPF) criptografados com `bcrypt` ou `AES`.
3. **CORS**: Restrição de origens permitidas.
4. **Rate Limiting**: Limite de requisições por IP.
5. **Input Validation**: Validação de todos os inputs (SQL Injection, XSS).
6. **HTTPS**: Obligatório em todos os ambientes.
7. **Audit Logs**: Registro de todas as ações críticas (login, exclusão, etc.).

---

## 📅 Próximos Passos

1. **Fase 1**: Fundação do projeto (estrutura, configuração, CI/CD). ✅ **Em andamento**
2. **Fase 2**: Base de dados (schema, migrações, seeders).
3. **Fase 3**: Sistema de autenticação (JWT + RBAC).
4. **Fase 4**: Sistema de licenciamento.
5. **Fase 5**: Painel administrativo (GB Tecnologia).
6. **Fase 6**: Módulos de gestão escolar.
7. **Fase 7**: Módulos financeiro e RH.
8. **Fase 8**: Aplicações Desktop e Mobile.
9. **Fase 9**: Testes, documentação e implantação.
