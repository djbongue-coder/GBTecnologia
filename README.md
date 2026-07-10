# GB Tecnologia - Sistema de Gestão Escolar SaaS

> Plataforma multi-escola para gestão escolar, financeira, RH e muito mais.

## 📌 Visão Geral

O **GB Tecnologia** é um sistema **SaaS (Software as a Service)** projetado para atender milhares de escolas com:
- **Funcionamento online e offline** (sincronização automática).
- **Licenciamento profissional** (chaves de licença + validação online).
- **Aplicações Web, Desktop e Mobile** (React, Electron, React Native).
- **Alta segurança** (JWT, RBAC, criptografia de dados).
- **Escalabilidade** (arquitetura modular e microsserviços).

## 🏗️ Estrutura do Projeto

```
/GB Tecnologia
├── apps/
│   ├── api/               # Backend (NestJS + TypeScript)
│   ├── web/               # Frontend Web (React + Vite)
│   ├── mobile/            # Mobile (React Native + Expo)
│   └── desktop/           # Desktop (Electron + React)
├── packages/
│   ├── shared/            # Código compartilhado (types, utils, hooks)
│   ├── db/                # Schema do banco (Prisma + PostgreSQL)
│   ├── auth/              # Sistema de autenticação (JWT + RBAC)
│   └── licensing/         # Sistema de licenciamento
├── docker/                # Configurações Docker
├── docs/                  # Documentação
└── .github/workflows/     # GitHub Actions (CI/CD)
```

## 🚀 Começando

### Pré-requisitos
- Node.js >= 18.0.0
- pnpm >= 8.0.0
- Docker (opcional, para desenvolvimento local)

### Instalação

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/djbongue-coder/GBTecnologia.git
   cd GBTecnologia
   ```

2. **Instalar dependências:**
   ```bash
   pnpm install
   ```

3. **Iniciar o ambiente de desenvolvimento:**
   ```bash
   pnpm dev
   ```

4. **(Opcional) Usar Docker:**
   ```bash
   pnpm docker:up
   ```

## 📂 Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Configuração](docs/SETUP.md)
- [Sistema de Licenças](docs/LICENSING.md)

## 🛠️ Tecnologias

| Área          | Tecnologia                          |
|---------------|-------------------------------------|
| **Backend**   | NestJS (TypeScript)                 |
| **Frontend**  | React (TypeScript) + Vite           |
| **Mobile**    | React Native (TypeScript) + Expo    |
| **Desktop**   | Electron (TypeScript) + React       |
| **Banco**     | PostgreSQL (principal) + SQLite     |
| **Autenticação** | JWT + RBAC                        |
| **Infra**     | Docker + GitHub Actions             |

## 📜 Licença

Proprietário - GB Tecnologia

## 📞 Contato

- **Email:** suporte@gbtecnologia.com
- **Site:** [https://gbtecnologia.com](https://gbtecnologia.com)
