# GB-Gestão Escolar S.A. Enterprise

> **Sistema de Gestão Escolar Completo** - Solução profissional para gestão educacional, financeira e administrativa.

## 📌 Sobre o Projeto

O **GB-Gestão Escolar S.A. Enterprise** é um sistema completo de gestão escolar desenvolvido para atender todas as necessidades de instituições de ensino, desde escolas pequenas até grandes redes educacionais.

## 🏗️ Arquitetura

```
gb-gestao-escolar/
├── apps/
│   ├── web/          # Aplicação Web (Next.js + React)
│   ├── api/          # Backend (Cloudflare Workers + Hono)
│   ├── mobile/       # Aplicação Mobile (Flutter)
│   └── desktop/      # Aplicação Desktop (Electron)
├── packages/
│   ├── core/         # Tipos e utilitários base
│   ├── ui/           # Componentes de UI (Radix + Tailwind)
│   ├── db/           # Banco de dados (Supabase + Drizzle ORM)
│   ├── auth/         # Autenticação e autorização
│   ├── licensing/    # Sistema de licenciamento
│   └── shared/       # Lógica compartilhada
├── docs/            # Documentação
└── scripts/         # Scripts de automação
```

## 🚀 Tecnologias

| Área | Tecnologia |
|------|------------|
| **Frontend Web** | Next.js 14 + React 18 + TypeScript |
| **Backend** | Cloudflare Workers + Hono |
| **Banco de Dados** | Supabase (PostgreSQL) + Drizzle ORM |
| **Cache** | Cloudflare KV |
| **Armazenamento** | Cloudflare R2 |
| **Autenticação** | Supabase Auth + JWT |
| **Licenciamento** | Tokens assinados + Cloudflare Workers |
| **Mobile** | Flutter 3.19+ |
| **Desktop** | Electron 28+ |
| **CI/CD** | GitHub Actions |
| **Hospedagem** | Cloudflare Pages |

## 📦 Recursos

### ✅ Gestão Escolar
- Cadastro de escolas e turmas
- Matrícula de alunos
- Gestão de professores e funcionários
- Calendário escolar
- Horários e aulas
- Avaliações e notas
- Frequência e presença
- Emissão de certificados e históricos

### ✅ Gestão Financeira
- Controle de mensalidades
- Emissão de boletos
- Sistema de pagamentos online
- Relatórios financeiros
- Contas a pagar e receber
- Orçamento e previsões

### ✅ Recursos Humanos
- Cadastro de funcionários
- Folha de pagamento
- Controle de ponto
- Férias e licenças
- Benefícios e descontos

### ✅ Portais
- **Portal do Aluno**: Acesso a notas, frequência, material didático
- **Portal do Professor**: Lançamento de notas, frequência, planejamento de aulas
- **Portal do Encarregado**: Acompanhamento do aluno, pagamentos, comunicados
- **Painel GB Tecnologia**: Gestão centralizada de todas as escolas

### ✅ Recursos Avançados
- Multi-escola (SaaS)
- Multi-empresa
- Multi-idioma
- Sincronização em tempo real
- Funcionamento online e offline
- Backup automático
- Atualizações automáticas
- API REST completa
- Inteligência Artificial integrada

## 🛠️ Configuração do Ambiente

### Pré-requisitos
- Node.js >= 18.0.0
- pnpm >= 8.0.0
- Flutter SDK >= 3.19.0 (para mobile)
- Wrangler CLI (para Cloudflare Workers)
- Supabase CLI (para banco de dados)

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

3. **Configurar variáveis de ambiente:**
```bash
# Copiar arquivos de exemplo
cp apps/web/.env.example apps/web/.env.local
cp apps/api/.env.example apps/api/.env.local
cp packages/db/.env.example packages/db/.env.local
```

4. **Configurar Supabase:**
```bash
cd packages/db
pnpm studio
```

5. **Iniciar desenvolvimento:**
```bash
# Desenvolvimento completo
pnpm dev

# Ou individualmente
pnpm --filter @gb/web dev
pnpm --filter @gb/api dev
```

## 📂 Estrutura de Pastas

```
apps/
  web/              # Aplicação Web
    ├── public/     # Arquivos estáticos
    ├── src/
    │   ├── app/    # Rotas (App Router)
    │   ├── components/ # Componentes
    │   ├── lib/     # Utilitários
    │   ├── styles/  # Estilos
    │   └── types/   # Tipos
    ├── next.config.js
    └── package.json

  api/              # Backend
    ├── src/
    │   ├── routes/ # Rotas da API
    │   ├── handlers/ # Handlers
    │   ├── middleware/ # Middlewares
    │   └── types/   # Tipos
    ├── wrangler.toml
    └── package.json

  mobile/           # Aplicação Mobile
    ├── lib/        # Código Dart
    ├── android/    # Configurações Android
    ├── ios/        # Configurações iOS
    └── pubspec.yaml

  desktop/          # Aplicação Desktop
    ├── src/
    │   ├── main/   # Processo principal
    │   ├── renderer/ # Processo de renderização
    │   └── shared/ # Código compartilhado
    └── package.json

packages/
  core/             # Tipos e utilitários base
    └── src/
        ├── types/  # Tipos TypeScript
        ├── utils/  # Funções utilitárias
        └── index.ts

  ui/               # Componentes de UI
    └── src/
        ├── components/ # Componentes reutilizáveis
        ├── hooks/     # Hooks personalizados
        ├── styles/    # Estilos
        └── index.ts

  db/               # Banco de dados
    └── src/
        ├── schema/   # Schema do banco
        ├── migrations/ # Migrações
        ├── seed/     # Dados iniciais
        └── index.ts

  auth/             # Autenticação
    └── src/
        ├── providers/ # Provedores de autenticação
        ├── strategies/ # Estratégias
        └── index.ts

  licensing/        # Licenciamento
    └── src/
        ├── generators/ # Geradores de licenças
        ├── validators/ # Validadores
        └── index.ts

  shared/           # Lógica compartilhada
    └── src/
        ├── constants/ # Constantes
        ├── helpers/   # Helpers
        └── index.ts
```

## 🔧 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `pnpm dev` | Inicia todos os ambientes de desenvolvimento |
| `pnpm build` | Compila todos os projetos |
| `pnpm lint` | Executa lint em todos os projetos |
| `pnpm test` | Executa testes em todos os projetos |
| `pnpm typecheck` | Verifica tipos TypeScript |
| `pnpm format` | Formata código com Prettier |
| `pnpm clean` | Remove node_modules e builds |
| `pnpm db:generate` | Gera tipos do Supabase |
| `pnpm db:push` | Aplica migrações no banco |
| `pnpm db:studio` | Abre Supabase Studio |

## 📄 Documentação

- [Arquitetura](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [API](docs/API.md)
- [Configuração](docs/SETUP.md)
- [Implantação](docs/DEPLOYMENT.md)

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📜 Licença

MIT License - Copyright (c) 2024 GB Tecnologia

## 📞 Contato

- **Website**: [GB Tecnologia](https://gbtecnologia.com)
- **Email**: contato@gbtecnologia.com
- **GitHub**: [@djbongue-coder](https://github.com/djbongue-coder)
