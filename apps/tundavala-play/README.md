# TUNDAVALA PLAY

Aplicação IPTV comercial da GB Tecnologia. Este projeto vive em `apps/tundavala-play/` para permanecer separado do GB-GESTÃO ESCOLAR, que continua na raiz do repositório.

## Objetivo
- Aplicação multiplataforma para clientes e administradores.
- Suporte a fontes IPTV M3U e Xtream Codes.
- Gestão de clientes, planos e subscrições mensais.
- Integração com Supabase Auth e PostgreSQL.
- Interface em azul-real, azul-escuro e branco.

## Regras de organização
- Não mover nem substituir os ficheiros existentes na raiz.
- Não reutilizar a base de dados escolar para dados IPTV.
- Manter credenciais de fornecedores IPTV no backend; nunca no frontend.
- Usar apenas listas e canais cuja distribuição esteja autorizada.

## Estado
Estrutura inicial criada. A integração com o projeto Supabase e as funcionalidades de reprodução ainda precisam de ser configuradas e testadas.

## Configuração
Copiar `.env.example` para `.env.local` e preencher apenas no ambiente local. Nunca fazer commit de ficheiros `.env` nem de chaves secretas.
