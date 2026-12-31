# TUNDAVALA PLAY

Aplicação comercial IPTV da GB Tecnologia, isolada em `apps/tundavala-play/`. O projecto GB-GESTÃO ESCOLAR permanece na raiz do repositório.

## Administração
- Vite + JavaScript.
- Supabase Auth para login.
- Verificação do papel `admin` através da função RPC `public.current_app_role()`.
- Dashboard inicial lê métricas de perfis, assinaturas, pagamentos e comissões com RLS.
- Nunca colocar chaves `service_role` ou `sb_secret_...` no frontend.

## Configuração local
1. Copiar `.env.example` para `.env.local`.
2. Preencher `VITE_SUPABASE_PUBLISHABLE_KEY` com a chave publishable do projecto Supabase.
3. Executar `npm install` e `npm run dev` dentro desta pasta.

O dashboard depende da função SQL `public.current_app_role()`. Apenas utilizadores com papel `admin` devem receber acesso ao painel.
