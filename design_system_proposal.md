# Proposta de Linguagem Visual e Sistema de Design para GB-GESTÃO ESCOLAR S.A. Enterprise

## 1. Introdução

Esta proposta visa estabelecer uma linguagem visual e um sistema de design coesos e funcionais para a plataforma GB-GESTÃO ESCOLAR S.A. Enterprise. O objetivo é criar uma experiência de utilizador profissional, intuitiva e acessível, adequada a uma solução SaaS educacional que será utilizada por diversos perfis de utilizador (Super Admin, Diretor, Secretaria, Professor, Aluno e Encarregado de Educação).

## 2. Princípios de Design

Os seguintes princípios guiarão todas as decisões de design:

*   **Clareza:** A informação deve ser apresentada de forma clara e concisa, minimizando a carga cognitiva do utilizador.
*   **Usabilidade:** A interface deve ser fácil de aprender e eficiente de usar, permitindo que os utilizadores completem as suas tarefas rapidamente.
*   **Consistência:** Elementos visuais e interativos devem ser consistentes em toda a plataforma para construir familiaridade e reduzir erros.
*   **Acessibilidade:** O design deve ser inclusivo, garantindo que utilizadores com diferentes capacidades possam interagir com a plataforma sem barreiras.
*   **Profissionalismo:** A estética deve refletir a seriedade e a importância do contexto educacional, transmitindo confiança e credibilidade.
*   **Escalabilidade:** O sistema de design deve ser robusto o suficiente para acomodar o crescimento futuro da plataforma e a adição de novos módulos.

## 3. Elementos Visuais Propostos

### 3.1. Paleta de Cores

A paleta de cores será cuidadosamente selecionada para evocar profissionalismo, confiança e um ambiente de aprendizagem positivo. Será composta por:

*   **Cores Primárias:** Uma cor principal (ex: um azul profundo ou verde-azulado) que represente a marca GB Tecnologia e seja usada para elementos de destaque, botões de ação primária e cabeçalhos.
*   **Cores Secundárias:** Uma ou duas cores complementares para diferenciar secções, estados de interface (ex: sucesso, aviso, erro) e elementos interativos secundários.
*   **Cores Neutras:** Uma gama de cinzas para texto, fundos e bordas, garantindo legibilidade e uma hierarquia visual clara. O branco será usado para fundos de conteúdo para maximizar a legibilidade.
*   **Cores de Feedback:** Cores padronizadas para mensagens de sucesso (verde), aviso (laranja/amarelo) e erro (vermelho).

### 3.2. Tipografia

Serão selecionadas duas famílias de fontes para garantir legibilidade e uma estética moderna:

*   **Fonte Primária (Sans-serif):** Para a maioria do texto da interface, como títulos, rótulos e corpo de texto. Uma fonte como 'Inter', 'Roboto' ou 'Open Sans' oferece excelente legibilidade em ecrãs e um toque contemporâneo.
*   **Fonte Secundária (Monospace - opcional):** Para blocos de código, dados técnicos ou elementos que exijam alinhamento preciso, se aplicável.

### 3.3. Iconografia

Será utilizado um conjunto de ícones vetoriais (ex: Lucide React, Feather Icons) para representar funcionalidades e conceitos de forma visual e intuitiva. Os ícones devem ser consistentes em estilo (linha, preenchido) e tamanho.

### 3.4. Espaçamento e Layout

Será implementado um sistema de espaçamento baseado numa grelha (ex: múltiplos de 4px ou 8px) para garantir alinhamento e proporção consistentes em toda a interface. Os layouts serão responsivos, adaptando-se a diferentes tamanhos de ecrã (desktop, tablet, mobile) para garantir uma experiência otimizada em qualquer dispositivo.

### 3.5. Componentes de UI (Shadcn/ui com Tailwind CSS)

Aproveitando a base do projeto, utilizaremos e estenderemos os componentes da biblioteca `shadcn/ui` em conjunto com `Tailwind CSS`. Isso garante uma base de componentes acessível, responsiva e altamente personalizável. Os componentes chave incluirão:

*   **Botões:** Variações para ações primárias, secundárias, destrutivas e de ícone.
*   **Formulários:** Campos de entrada de texto, seletores, caixas de seleção, botões de rádio e áreas de texto, com validação clara de erros.
*   **Navegação:** Barras de navegação (superior e lateral), menus suspensos e breadcrumbs para facilitar a exploração da plataforma.
*   **Tabelas:** Para apresentação de dados complexos, com funcionalidades de ordenação, filtragem e paginação.
*   **Cards e Modais:** Para agrupar informações e exibir conteúdo interativo ou avisos.
*   **Notificações (Toasts):** Para feedback de ações do utilizador e alertas do sistema.
*   **Gráficos:** Utilizando uma biblioteca como Recharts para visualização de dados em dashboards.

## 4. Estrutura de Layout por Perfil

Considerando os diferentes perfis de utilizador, a estrutura de layout adaptará o `DashboardLayout` fornecido pelo template:

*   **Super Admin GB Tecnologia, Diretor, Secretaria:** Utilizarão um layout de dashboard com barra lateral de navegação robusta, focada em gestão e relatórios. O conteúdo principal será otimizado para tabelas de dados e dashboards.
*   **Professor:** Um layout de dashboard simplificado, com acesso rápido às suas turmas, disciplinas, lançamento de notas e registo de frequência. Menos foco em relatórios complexos e mais em ações diárias.
*   **Aluno e Encarregado de Educação:** Interfaces mais focadas na visualização de informações (notas, frequência, comunicados, finanças) com navegação simplificada e acesso a documentos. O layout será mais próximo de um portal de informações.

## 5. Acessibilidade

Serão seguidas as diretrizes WCAG (Web Content Accessibility Guidelines) para garantir que a plataforma seja utilizável por todos. Isso inclui:

*   Contraste de cores adequado.
*   Suporte a navegação por teclado.
*   Uso de semântica HTML apropriada.
*   Textos alternativos para imagens.
*   Estados de foco visíveis para elementos interativos.

## 6. Próximos Passos

Com esta proposta de linguagem visual e sistema de design, o próximo passo será a implementação da infraestrutura e autenticação, seguida pelo desenvolvimento dos módulos, aplicando estes princípios e componentes de UI. Este documento servirá como referência para garantir a consistência visual e funcional em todas as fases do desenvolvimento.
