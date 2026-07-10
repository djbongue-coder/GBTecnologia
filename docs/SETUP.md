# Guia de Configuração - GB Tecnologia

## 📥 Pré-requisitos

Antes de começar, certifique-se de que seu ambiente atende aos seguintes requisitos:

| Ferramenta       | Versão Mínima | Como Verificar          | Link para Download                     |
|------------------|---------------|-------------------------|----------------------------------------|
| **Node.js**      | >= 18.0.0     | `node -v`               | [nodejs.org](https://nodejs.org)       |
| **pnpm**         | >= 8.0.0      | `pnpm -v`               | [pnpm.io](https://pnpm.io)             |
| **Docker**       | >= 20.10.0    | `docker --version`     | [docker.com](https://docker.com)       |
| **Docker Compose** | >= 2.0.0   | `docker-compose --version` | Incluído no Docker Desktop             |
| **Git**          | >= 2.30.0     | `git --version`         | [git-scm.com](https://git-scm.com)     |
| **PostgreSQL**   | >= 14.0       | `psql --version`        | [postgresql.org](https://postgresql.org) |
| **Redis**        | >= 6.0        | `redis-cli --version`   | [redis.io](https://redis.io)           |

---

## 🛠️ Configuração Inicial

### 1. Clonar o Repositório

```bash
git clone https://github.com/djbongue-coder/GBTecnologia.git
cd GBTecnologia
```

### 2. Instalar Dependências

O projeto usa **pnpm** como gerenciador de pacotes. Instale as dependências com:

```bash
pnpm install
```

> **Nota**: Se não tiver o pnpm instalado, execute:
> ```bash
> npm install -g pnpm
> ```

### 3. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# Ambiente
NODE_ENV=development

# Backend (API)
API_PORT=3000
API_HOST=localhost

# Banco de Dados (PostgreSQL)
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/gbtecnologia?schema=public"

# Redis
REDIS_URL="redis://localhost:6379"

# JWT
JWT_SECRET="sua_chave_secreta_aqui"
JWT_EXPIRES_IN="15m"
JWT_REFRESH_EXPIRES_IN="7d"

# Licenciamento
LICENSE_SECRET="sua_chave_de_licenca_secreta"

# Storage (AWS S3 ou MinIO)
AWS_S3_BUCKET="gbtecnologia-bucket"
AWS_S3_REGION="us-east-1"
AWS_ACCESS_KEY_ID="sua_access_key"
AWS_SECRET_ACCESS_KEY="sua_secret_key"

# Frontend (Web)
WEB_PORT=5173
WEB_HOST=localhost

# Mobile (React Native)
EXPO_DEV_TOOLS_PORT=19000

# Desktop (Electron)
ELECTRON_PORT=9000
```

> **Aviso**: Nunca comite o arquivo `.env` no Git. Ele já está no `.gitignore`.

---

## 🐳 Configuração com Docker

O projeto inclui configurações Docker para facilitar o desenvolvimento e deploy.

### 1. Iniciar os Containers

Execute o seguinte comando para subir todos os serviços (PostgreSQL, Redis, API, Web):

```bash
pnpm docker:up
```

Isso irá:
- Criar uma rede Docker para o projeto.
- Iniciar o container do **PostgreSQL** (porta 5432).
- Iniciar o container do **Redis** (porta 6379).
- Iniciar o container da **API** (porta 3000).
- Iniciar o container do **Frontend Web** (porta 5173).

### 2. Parar os Containers

```bash
pnpm docker:down
```

### 3. Rebuild dos Containers

Se fizer alterações nos `Dockerfile`s, execute:

```bash
pnpm docker:build
```

### 4. Acessar os Serviços

| Serviço       | URL                          | Credenciais (se aplicável)       |
|---------------|------------------------------|----------------------------------|
| **API**       | `http://localhost:3000`      | -                                |
| **Web**       | `http://localhost:5173`      | -                                |
| **PostgreSQL**| `localhost:5432`              | `postgres:postgres`              |
| **Redis**     | `localhost:6379`              | -                                |
| **pgAdmin**   | `http://localhost:5050`      | `admin@admin.com:admin`          |

---

## 🚀 Desenvolvimento Local (Sem Docker)

### 1. Iniciar o Banco de Dados

Se não estiver usando Docker, inicie o PostgreSQL e Redis localmente.

#### **PostgreSQL**
- **Mac (Homebrew)**:
  ```bash
  brew services start postgresql
  ```
- **Linux (Ubuntu/Debian)**:
  ```bash
  sudo service postgresql start
  ```
- **Windows**: Inicie o serviço via **Services** ou **PGAdmin**.

#### **Redis**
- **Mac (Homebrew)**:
  ```bash
  brew services start redis
  ```
- **Linux (Ubuntu/Debian)**:
  ```bash
  sudo service redis-server start
  ```
- **Windows**: Use o [Redis para Windows](https://github.com/microsoftarchive/redis/releases).

### 2. Criar o Banco de Dados

Conecte-se ao PostgreSQL e crie o banco:

```bash
psql -U postgres -h localhost -p 5432
```

No prompt do PostgreSQL, execute:

```sql
CREATE DATABASE gbtecnologia;
\q
```

### 3. Executar Migrações

Navegue até o pacote `db` e execute as migrações:

```bash
cd packages/db
pnpm migrate:dev
```

> **Nota**: As migrações são gerenciadas pelo **Prisma**. Certifique-se de que o `DATABASE_URL` está configurado corretamente.

### 4. Iniciar a API (Backend)

Navegue até o app `api` e inicie o servidor:

```bash
cd apps/api
pnpm dev
```

A API estará disponível em `http://localhost:3000`.

### 5. Iniciar o Frontend Web

Navegue até o app `web` e inicie o servidor de desenvolvimento:

```bash
cd apps/web
pnpm dev
```

O frontend estará disponível em `http://localhost:5173`.

### 6. Iniciar o Mobile (React Native)

Navegue até o app `mobile` e inicie o servidor Expo:

```bash
cd apps/mobile
pnpm dev
```

Abra o app **Expo Go** no seu celular e escaneie o QR code gerado no terminal.

### 7. Iniciar o Desktop (Electron)

Navegue até o app `desktop` e inicie o Electron:

```bash
cd apps/desktop
pnpm dev
```

---

## 🔧 Configuração do Banco de Dados

### **Prisma**

O projeto usa **Prisma** como ORM para o PostgreSQL. O schema principal está em `packages/db/schema.prisma`.

#### **Comandos Úteis**

| Comando                          | Descrição                                  |
|----------------------------------|--------------------------------------------|
| `pnpm db:generate`               | Gera o cliente Prisma.                     |
| `pnpm db:push`                   | Aplica o schema no banco (desenvolvimento). |
| `pnpm db:migrate:dev`            | Cria e aplica uma migração.                 |
| `pnpm db:migrate:deploy`         | Aplica migrações em produção.              |
| `pnpm db:studio`                 | Abre o Prisma Studio (GUI).                 |
| `pnpm db:seed`                   | Executa os seeders.                        |

#### **Exemplo de Schema (Prisma)**

```prisma
// packages/db/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String    @id @default(cuid())
  email     String    @unique
  password  String
  name      String
  roles     Role[]
  schoolId  String
  school    School    @relation(fields: [schoolId], references: [id])
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
}

model School {
  id        String    @id @default(cuid())
  name      String
  licenseKey String   @unique
  maxUsers  Int
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  users     User[]
}

model Role {
  id          String    @id @default(cuid())
  name        String    @unique
  permissions String[]
  users       User[]
}
```

---

## 🔐 Configuração do Sistema de Autenticação

### **JWT**

O sistema de autenticação usa **JWT (JSON Web Tokens)**. As chaves são configuradas no `.env`:

```env
JWT_SECRET="sua_chave_secreta_aqui"
JWT_EXPIRES_IN="15m"       # Token expira em 15 minutos
JWT_REFRESH_EXPIRES_IN="7d" # Refresh token expira em 7 dias
```

#### **Gerar uma Chave Secreta**

Para gerar uma chave segura, execute:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### **RBAC (Role-Based Access Control)**

As permissões são definidas nos **roles** (papel de usuário). Exemplo:

```typescript
// packages/auth/src/roles.ts

export const ROLES = {
  SUPER_ADMIN: {
    name: 'Super Admin',
    permissions: ['*'] // Todas as permissões
  },
  ADMIN: {
    name: 'Admin',
    permissions: [
      'read:users',
      'write:users',
      'delete:users',
      'read:school',
      'write:school'
    ]
  },
  TEACHER: {
    name: 'Teacher',
    permissions: [
      'read:classes',
      'write:grades',
      'read:students'
    ]
  }
} as const;
```

---

## 📜 Configuração do Sistema de Licenciamento

### **Chaves de Licença**

As licenças são geradas e validadas pelo pacote `licensing`. Exemplo de configuração:

```env
LICENSE_SECRET="sua_chave_secreta_para_licencas"
```

#### **Gerar uma Chave de Licença**

```typescript
// Exemplo de geração de licença
import { generateLicenseKey } from '@gbtecnologia/licensing';

const license = generateLicenseKey({
  schoolId: 'school_123',
  type: 'Pro',
  maxSchools: 20,
  maxUsers: 1000,
  expiresAt: new Date('2025-12-31')
});

console.log(license); // GBTEC-XXXX-XXXX-XXXX
```

#### **Validar uma Chave de Licença**

```typescript
import { validateLicenseKey } from '@gbtecnologia/licensing';

const isValid = validateLicenseKey('GBTEC-XXXX-XXXX-XXXX');
console.log(isValid); // { valid: true, data: {...} }
```

---

## 🧪 Testes

### **Executar Testes**

Para executar todos os testes:

```bash
pnpm test
```

Para executar testes de um app/pacote específico:

```bash
cd apps/api
pnpm test
```

### **Testes de Integração (API)**

Os testes da API usam **Jest** e **Supertest**. Exemplo:

```typescript
// apps/api/src/__tests__/auth.test.ts

import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../app.module';

describe('AuthController', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/auth/login (POST)', () => {
    return request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'admin@example.com', password: 'admin123' })
      .expect(201)
      .expect((res) => {
        expect(res.body).toHaveProperty('accessToken');
      });
  });

  afterAll(async () => {
    await app.close();
  });
});
```

---

## 📦 Build para Produção

### **Build de Todos os Apps**

```bash
pnpm build
```

### **Build Individual**

| App/Pacote       | Comando                     | Saída               |
|------------------|-----------------------------|---------------------|
| **API**          | `cd apps/api && pnpm build` | `dist/`             |
| **Web**          | `cd apps/web && pnpm build` | `dist/`             |
| **Mobile**       | `cd apps/mobile && pnpm build` | `dist/` (Expo)   |
| **Desktop**      | `cd apps/desktop && pnpm build` | `out/` (Electron) |

---

## 🚢 Deploy

### **Deploy com Docker**

1. **Build das imagens**:
   ```bash
   pnpm docker:build
   ```

2. **Fazer push para um registry** (ex: Docker Hub, AWS ECR):
   ```bash
   docker tag gbtecnologia-api:latest seuusuario/gbtecnologia-api:latest
   docker push seuusuario/gbtecnologia-api:latest
   ```

3. **Deploy em um servidor** (ex: AWS ECS, Kubernetes, ou Docker Compose em produção):
   ```bash
   # Exemplo com Docker Compose em produção
   docker-compose -f docker/docker-compose.prod.yml up -d
   ```

### **Deploy do Frontend Web**

O frontend web pode ser deployado em:
- **Vercel**: `vercel --prod`
- **Netlify**: `netlify deploy --prod`
- **AWS S3 + CloudFront**: `aws s3 sync dist/ s3://seu-bucket`

### **Deploy do Mobile (React Native)**

Para publicação nas lojas:

1. **Android**:
   ```bash
   cd apps/mobile
   pnpm android:build
   ```
   - Gera um APK ou AAB em `android/app/build/outputs/`.

2. **iOS**:
   ```bash
   cd apps/mobile
   pnpm ios:build
   ```
   - Requer um Mac e Xcode.

### **Deploy do Desktop (Electron)**

Para gerar instaladores:

```bash
cd apps/desktop
pnpm build:win  # Windows
pnpm build:mac  # macOS
pnpm build:linux # Linux
```

---

## 🔄 Atualizações Automáticas

### **Web (PWA)**

O frontend web é uma **PWA (Progressive Web App)** e se atualiza automaticamente quando o usuário recarrega a página.

### **Mobile (React Native)**

Usamos o **Expo EAS Updates** para atualizações OTA (Over-The-Air):

```bash
# Publicar uma atualização
cd apps/mobile
pnpm eas:publish
```

### **Desktop (Electron)**

Usamos o **electron-updater** para atualizações automáticas:

```typescript
// apps/desktop/src/main/updater.ts

import { autoUpdater } from 'electron-updater';

autoUpdater.checkForUpdatesAndNotify();
```

---

## 🐛 Solução de Problemas

### **Problema: Portas em uso**

Se uma porta já estiver em uso, execute:

```bash
# Linux/Mac
lsof -i :3000  # Verificar qual processo está usando a porta
kill -9 <PID> # Matar o processo

# Windows
netstat -ano | findstr :3000  # Verificar porta
taskkill /PID <PID> /F        # Matar processo
```

### **Problema: Dependências ausentes**

Se o `pnpm install` falhar, tente:

```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### **Problema: Docker não sobe**

Verifique se o Docker está rodando:

```bash
docker info
```

Se o container do PostgreSQL falhar, verifique os logs:

```bash
docker logs gbtecnologia-postgres
```

### **Problema: Conexão com o banco**

Verifique se o PostgreSQL está acessível:

```bash
psql -U postgres -h localhost -p 5432 -c "SELECT 1"
```

---

## 📚 Recursos Adicionais

- [Documentação do NestJS](https://docs.nestjs.com)
- [Documentação do React](https://react.dev)
- [Documentação do React Native](https://reactnative.dev)
- [Documentação do Electron](https://www.electronjs.org)
- [Documentação do Prisma](https://www.prisma.io/docs)
- [Documentação do Docker](https://docs.docker.com)

---

## 📞 Suporte

Se encontrar algum problema, entre em contato:
- **Email**: suporte@gbtecnologia.com
- **Issues**: [GitHub Issues](https://github.com/djbongue-coder/GBTecnologia/issues)
