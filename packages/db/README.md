# @gbtecnologia/db - Pacote de Banco de Dados

> Schema e migrações do banco de dados para o sistema GB Tecnologia.

## 📌 Visão Geral

Este pacote contém:
- **Schema do Prisma**: Definição de todos os modelos do banco de dados
- **Migrações**: Histórico de migrações do banco
- **Seeders**: Dados iniciais para desenvolvimento
- **Cliente Prisma**: Cliente TypeScript para interagir com o banco

## 🏗️ Estrutura

```
packages/db/
├── prisma/
│   ├── schema.prisma    # Schema principal
│   ├── seed.ts          # Script de seed
│   └── migrations/      # Migrações geradas
├── src/
│   └── index.ts         # Exporta o cliente Prisma
├── package.json
├── tsconfig.json
└── README.md
```

## 🚀 Começando

### 1. Instalar dependências

```bash
cd packages/db
pnpm install
```

### 2. Configurar variáveis de ambiente

Crie um arquivo `.env` no diretório `packages/db`:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/gbtecnologia?schema=public"
```

### 3. Gerar o cliente Prisma

```bash
pnpm generate
```

### 4. Executar migrações

#### Desenvolvimento

```bash
pnpm migrate:dev
```

Este comando:
1. Cria uma nova migração
2. Aplica a migração no banco
3. Gera o cliente Prisma

#### Produção

```bash
pnpm migrate:deploy
```

Aplica as migrações pendentes no banco de produção.

### 5. Executar seed (dados iniciais)

```bash
pnpm seed
```

Isso irá:
- Criar a escola **GB Tecnologia** (Super Admin)
- Criar usuários de exemplo (Admin, Professor, Aluno, Pai, Financeiro, RH)
- Criar escolas de exemplo
- Criar categorias financeiras
- Criar turmas e disciplinas

## 📦 Modelos do Banco de Dados

### Modelos Principais

| Modelo | Descrição |
|--------|-----------|
| **User** | Usuários do sistema (com roles e permissões) |
| **School** | Escolas (multi-tenancy) |
| **LicenseAuditLog** | Log de auditoria de licenças |
| **Session** | Sessões de autenticação |
| **PasswordResetToken** | Tokens para recuperação de senha |

### Módulo Acadêmico

| Modelo | Descrição |
|--------|-----------|
| **Class** | Turmas |
| **ClassStudent** | Alunos em turmas |
| **Subject** | Disciplinas |
| **ClassSubject** | Disciplinas em turmas |
| **ClassSchedule** | Horários das turmas |
| **Grade** | Notas |
| **Attendance** | Frequência |

### Módulo Financeiro

| Modelo | Descrição |
|--------|-----------|
| **Account** | Contas a pagar/receber |
| **Category** | Categorias financeiras |
| **Boleto** | Boletos (para cobrança) |

### Módulo de RH

| Modelo | Descrição |
|--------|-----------|
| **Employee** | Funcionários |
| **Payroll** | Folha de pagamento |
| **PayrollItem** | Itens da folha de pagamento |
| **Benefit** | Benefícios |
| **EmployeeBenefit** | Benefícios dos funcionários |
| **EmployeeDocument** | Documentos dos funcionários |

### Módulo de Sincronização (Offline)

| Modelo | Descrição |
|--------|-----------|
| **SyncLog** | Log de sincronização |
| **SyncQueue** | Fila de sincronização (dados pendentes) |

## 🔧 Comandos Úteis

| Comando | Descrição |
|---------|-----------|
| `pnpm generate` | Gerar o cliente Prisma |
| `pnpm migrate:dev` | Criar e aplicar migração (desenvolvimento) |
| `pnpm migrate:deploy` | Aplicar migrações (produção) |
| `pnpm push` | Aplicar schema no banco (desenvolvimento) |
| `pnpm studio` | Abrir o Prisma Studio (GUI) |
| `pnpm seed` | Executar o seed (dados iniciais) |

## 📊 Diagramas

### Diagrama de Entidades (Simplificado)

```mermaid
erDiagram
    User ||--o{ School : "pertence a"
    User ||--o{ Session : "tem"
    User ||--o{ PasswordResetToken : "tem"
    School ||--o{ User : "tem"
    School ||--o{ Class : "tem"
    School ||--o{ Category : "tem"
    School ||--o{ Employee : "tem"
    Class ||--o{ ClassStudent : "tem"
    Class ||--o{ ClassSubject : "tem"
    Class ||--o{ ClassSchedule : "tem"
    Class ||--o{ Grade : "tem"
    Class ||--o{ Attendance : "tem"
    Subject ||--o{ ClassSubject : "pertence a"
    Category ||--o{ Account : "pertence a"
    Account ||--o{ Boleto : "tem"
    Employee ||--o{ Payroll : "tem"
    Employee ||--o{ EmployeeBenefit : "tem"
    Employee ||--o{ EmployeeDocument : "tem"
    Payroll ||--o{ PayrollItem : "tem"
    Benefit ||--o{ EmployeeBenefit : "pertence a"
```

## 🔐 Segurança

- **Senhas**: Armazenadas com hash (bcrypt)
- **Tokens**: JWT para autenticação
- **Sessões**: Armazenadas no banco com expiração
- **Audit Logs**: Registro de todas as ações críticas

## 📝 Licença

Este pacote é parte do sistema **GB Tecnologia** e é de uso exclusivo para o projeto.

## 📞 Suporte

Para dúvidas ou problemas, entre em contato:
- **Email**: suporte@gbtecnologia.com
- **Issues**: [GitHub Issues](https://github.com/djbongue-coder/GBTecnologia/issues)
