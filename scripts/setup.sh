#!/bin/bash

# Script de setup para o projeto GB Tecnologia
# Uso: ./scripts/setup.sh

set -e

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para printar título
print_title() {
    echo -e "\n${BLUE}========================================${NC}"
    echo -e "${BLUE}  $1${NC}"
    echo -e "${BLUE}========================================${NC}\n"
}

# Função para printar passo
print_step() {
    echo -e "${YELLOW}➡ $1${NC}"
}

# Função para printar sucesso
print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

# Função para printar erro
print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Verificar se está no diretório correto
if [ ! -f "package.json" ]; then
    print_error "Execute este script a partir do diretório raiz do projeto (GB Tecnologia)."
    exit 1
fi

# Verificar se o Node.js está instalado
print_title "Verificando pré-requisitos"

if ! command -v node &> /dev/null; then
    print_error "Node.js não encontrado. Instale o Node.js >= 18.0.0"
    exit 1
fi

print_step "Verificando versão do Node.js"
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    print_error "Node.js versão $NODE_VERSION detectada. É necessário Node.js >= 18.0.0"
    exit 1
fi
print_success "Node.js versão $NODE_VERSION (OK)"

# Verificar se o pnpm está instalado
if ! command -v pnpm &> /dev/null; then
    print_step "Instalando pnpm"
    npm install -g pnpm
    print_success "pnpm instalado"
fi

# Verificar versão do pnpm
PNPM_VERSION=$(pnpm -v | cut -d'.' -f1)
if [ "$PNPM_VERSION" -lt 8 ]; then
    print_error "pnpm versão $PNPM_VERSION detectada. É necessário pnpm >= 8.0.0"
    exit 1
fi
print_success "pnpm versão $PNPM_VERSION (OK)"

# Verificar se o Docker está instalado (opcional)
if command -v docker &> /dev/null; then
    print_success "Docker instalado"
else
    print_step "Docker não encontrado (opcional para desenvolvimento local)"
fi

# Instalar dependências
print_title "Instalando dependências"
print_step "Instalando dependências com pnpm"
pnpm install
print_success "Dependências instaladas"

# Gerar cliente Prisma
print_title "Configurando banco de dados"
print_step "Gerando cliente Prisma"
cd packages/db
pnpm generate
cd ../..
print_success "Cliente Prisma gerado"

# Executar migrações (se o banco estiver rodando)
print_step "Verificando conexão com o banco de dados"
if cd packages/db && pnpm test:connection 2>/dev/null; then
    print_success "Conexão com o banco de dados OK"
    
    # Executar migrações
    print_step "Executando migrações"
    pnpm migrate:dev
    print_success "Migrações executadas"
    
    # Executar seed
    print_step "Executando seed"
    pnpm seed
    print_success "Seed executado"
    cd ../..
else
    print_step "Banco de dados não disponível. Pulando migrações e seed."
    print_step "Para executar manualmente:"
    echo "  1. Inicie o banco: make docker:db:up"
    echo "  2. Execute migrações: make db:migrate"
    echo "  3. Execute seed: make db:seed"
    cd ../..
fi

# Build do projeto
print_title "Fazendo build do projeto"
print_step "Fazendo build de todos os apps"
pnpm build
print_success "Build concluído"

# Iniciar ambiente de desenvolvimento
print_title "Ambiente pronto!"
echo -e "\n${GREEN}✅ Setup concluído com sucesso!${NC}\n"

echo "Comandos úteis:"
echo "  make dev          - Inicia API + Web"
echo "  make docker:up    - Sobe todos os containers Docker"
echo "  make docker:db:up - Sobe apenas o banco de dados"
echo "  make db:studio    - Abre o Prisma Studio"
echo "  make lint         - Executa lint"
echo "  make test         - Executa testes"
echo ""

echo "Acesse:"
echo "  - API: http://localhost:3000"
echo "  - Web: http://localhost:5173"
echo "  - Swagger: http://localhost:3000/api/docs"
echo "  - pgAdmin: http://localhost:5050"
echo ""
