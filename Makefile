# Makefile para o projeto GB Tecnologia
# Use: make <target>

.PHONY: help install dev build lint test docker:up docker:down docker:build clean

# Cores para output
GREEN := \033[0;32m
YELLOW := \033[1;33m
RED := \033[0;31m
NC := \033[0m

# Variáveis
DOCKER_COMPOSE := docker-compose -f docker/docker-compose.yml
DOCKER_COMPOSE_DEV := docker-compose -f docker/docker-compose.dev.yml

# Ajuda
help: ## Mostra esta ajuda
	@echo "Comandos disponíveis para o GB Tecnologia:"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(GREEN)%-20s$(NC) %s\n", $$1, $$2}'
	@echo ""

# Instalar dependências
install: ## Instala todas as dependências do projeto
	@echo "$(YELLOW)📦 Instalando dependências...$(NC)"
	pnpm install
	@echo "$(GREEN)✅ Dependências instaladas!$(NC)"

# Iniciar ambiente de desenvolvimento
dev: ## Inicia o ambiente de desenvolvimento (API + Web)
	@echo "$(YELLOW)🚀 Iniciando ambiente de desenvolvimento...$(NC)"
	pnpm dev

# Build de todos os apps
build: ## Faz build de todos os apps
	@echo "$(YELLOW)🔨 Fazendo build do projeto...$(NC)"
	pnpm build
	@echo "$(GREEN)✅ Build concluído!$(NC)"

# Executar lint
lint: ## Executa lint em todos os arquivos
	@echo "$(YELLOW)🔍 Executando lint...$(NC)"
	pnpm lint
	@echo "$(GREEN)✅ Lint concluído!$(NC)"

# Executar testes
test: ## Executa todos os testes
	@echo "$(YELLOW)🧪 Executando testes...$(NC)"
	pnpm test
	@echo "$(GREEN)✅ Testes concluídos!$(NC)"

# Docker: Iniciar containers
docker:up: ## Sobe todos os containers Docker
	@echo "$(YELLOW)🐳 Iniciando containers Docker...$(NC)"
	$(DOCKER_COMPOSE) up -d
	@echo "$(GREEN)✅ Containers iniciados!$(NC)"

# Docker: Parar containers
docker:down: ## Para todos os containers Docker
	@echo "$(YELLOW)🐳 Parando containers Docker...$(NC)"
	$(DOCKER_COMPOSE) down
	@echo "$(GREEN)✅ Containers parados!$(NC)"

# Docker: Build das imagens
docker:build: ## Faz build das imagens Docker
	@echo "$(YELLOW)🐳 Fazendo build das imagens Docker...$(NC)"
	$(DOCKER_COMPOSE) build
	@echo "$(GREEN)✅ Build das imagens concluído!$(NC)"

# Docker: Iniciar apenas o banco (para desenvolvimento)
docker:db:up: ## Sobe apenas o PostgreSQL e Redis
	@echo "$(YELLOW)🗃️ Iniciando banco de dados...$(NC)"
	$(DOCKER_COMPOSE_DEV) up -d
	@echo "$(GREEN)✅ Banco de dados iniciado!$(NC)"

# Docker: Parar apenas o banco
docker:db:down: ## Para apenas o PostgreSQL e Redis
	@echo "$(YELLOW)🗃️ Parando banco de dados...$(NC)"
	$(DOCKER_COMPOSE_DEV) down
	@echo "$(GREEN)✅ Banco de dados parado!$(NC)"

# Banco de dados: Gerar migrações
 db:migrate: ## Gera e aplica migrações do Prisma
	@echo "$(YELLOW)🗃️ Gerando migrações do Prisma...$(NC)"
	cd packages/db && pnpm migrate:dev
	@echo "$(GREEN)✅ Migrações aplicadas!$(NC)"

# Banco de dados: Executar seed
db:seed: ## Executa o seed do banco de dados
	@echo "$(YELLOW)🌱 Executando seed do banco...$(NC)"
	cd packages/db && pnpm seed
	@echo "$(GREEN)✅ Seed concluído!$(NC)"

# Banco de dados: Testar conexão
db:test: ## Testa a conexão com o banco
	@echo "$(YELLOW)🔌 Testando conexão com o banco...$(NC)"
	cd packages/db && pnpm test:connection
	@echo "$(GREEN)✅ Teste de conexão concluído!$(NC)"

# Banco de dados: Abrir Prisma Studio
db:studio: ## Abre o Prisma Studio (GUI)
	@echo "$(YELLOW)🖥️ Abrindo Prisma Studio...$(NC)"
	cd packages/db && pnpm studio

# Limpar arquivos de build
clean: ## Remove arquivos de build e node_modules
	@echo "$(YELLOW)🧹 Limpando arquivos...$(NC)"
	find . -name "dist" -type d -exec rm -rf {} + 2>/dev/null || true
	find . -name "node_modules" -type d -exec rm -rf {} + 2>/dev/null || true
	find . -name ".next" -type d -exec rm -rf {} + 2>/dev/null || true
	find . -name "build" -type d -exec rm -rf {} + 2>/dev/null || true
	@echo "$(GREEN)✅ Arquivos limpos!$(NC)"

# Gerar documentação do Swagger
api:docs: ## Abre a documentação do Swagger
	@echo "$(YELLOW)📖 Abrindo documentação do Swagger...$(NC)"
	@echo "Acesse: http://localhost:3000/api/docs"
	open http://localhost:3000/api/docs || xdg-open http://localhost:3000/api/docs || true

# Iniciar apenas a API
api:dev: ## Inicia apenas a API (Backend)
	@echo "$(YELLOW)🚀 Iniciando API...$(NC)"
	cd apps/api && pnpm start:dev

# Iniciar apenas o Frontend Web
web:dev: ## Inicia apenas o Frontend Web
	@echo "$(YELLOW)🚀 Iniciando Frontend Web...$(NC)"
	cd apps/web && pnpm dev

# Iniciar apenas o Mobile
mobile:dev: ## Inicia apenas o Mobile (Expo)
	@echo "$(YELLOW)🚀 Iniciando Mobile...$(NC)"
	cd apps/mobile && pnpm dev

# Iniciar apenas o Desktop
desktop:dev: ## Inicia apenas o Desktop (Electron)
	@echo "$(YELLOW)🚀 Iniciando Desktop...$(NC)"
	cd apps/desktop && pnpm dev
