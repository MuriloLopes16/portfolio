# Plano de execução — Portfólio profissional com painel administrativo

**Objetivo:** construir um portfólio profissional responsivo, com conteúdo gerenciável por painel administrativo, sem precisar editar código ou executar novo deploy para cada atualização de conteúdo.

## 1. Resultado esperado

O sistema terá duas áreas:

- **Site público:** apresentação profissional, projetos, categorias, certificados, experiências e links externos.
- **Painel administrativo privado:** autenticação exclusiva, gerenciamento de projetos/categorias/certificados/experiências, upload de imagens e visualização de métricas agregadas.

Não haverá cadastro de visitantes. Métricas não devem identificar individualmente quem acessou o site.

## 2. Arquitetura proposta

- Frontend: React + Vite.
- Linguagem: JavaScript ou TypeScript (preferir TypeScript se o projeto começar do zero e a equipe/IA conseguir manter consistência).
- Interface: CSS modular ou Tailwind CSS; escolher uma abordagem e manter consistência.
- Backend gerenciado: Supabase.
- Banco: PostgreSQL do Supabase.
- Autenticação: Supabase Auth.
- Arquivos: Supabase Storage.
- Segurança: Row Level Security (RLS) em todas as tabelas expostas ao cliente.
- Hospedagem do frontend: GitHub Pages.
- CI/CD: GitHub Actions.
- Testes: Vitest e Testing Library; testes de integração para regras críticas quando viável.

**Limite arquitetural importante:** GitHub Pages hospeda apenas arquivos estáticos. Regras privilegiadas, segredos e operações administrativas nunca podem depender de código secreto no navegador. O Supabase fornece autenticação, banco e storage. A chave `service_role` nunca deve ser incluída no frontend, no `.env` versionado ou no repositório.

## 3. Requisitos funcionais

### 3.1 Site público
- Página inicial com nome, resumo profissional, foto opcional e chamadas para ação.
- Seção de projetos com filtros por categoria.
- Cartões de projeto com título, resumo, capa, tecnologias, data opcional e links.
- Página ou modal de detalhes do projeto.
- Seção de certificados com instituição, título, data, imagem/arquivo e URL de validação.
- Seção de experiências com empresa, cargo, período e descrição.
- Links para LinkedIn, GitHub e contato.
- Estados de carregamento, vazio e erro.
- SEO básico: títulos, descrição, favicon, Open Graph e URLs acessíveis.
- Acessibilidade: navegação por teclado, contraste, textos alternativos e estrutura semântica.
- Responsividade para celular, tablet e desktop.

### 3.2 Painel administrativo
- Rota `/admin` com login.
- Sem formulário de cadastro público.
- Sessão segura com Supabase Auth.
- Autorização baseada em usuário/role e políticas RLS no banco; esconder botões na interface não é segurança.
- CRUD de projetos: criar, visualizar, editar, publicar/despublicar e excluir.
- CRUD de categorias.
- CRUD de certificados.
- CRUD de experiências.
- Upload, substituição e remoção de imagens/arquivos no Storage.
- Ordenação manual dos itens.
- Validação de campos e confirmação antes de exclusões.
- Mensagens claras de sucesso e erro.
- Proteção contra acesso não autorizado a rotas e operações.

### 3.3 Métricas
- Contagem agregada de visualizações de páginas e projetos.
- Agrupamento por data e página/projeto.
- Painel com período selecionável: 7, 30 e 90 dias.
- Não coletar nome, e-mail, IP bruto, fingerprint ou identificadores persistentes de visitantes.
- Preferir contagem agregada e minimização de dados; avaliar consentimento e requisitos legais aplicáveis antes de ativar analytics.
- Não afirmar que a métrica representa pessoas únicas se ela mede apenas visualizações.

## 4. Modelo de dados inicial

Ajustar nomes e campos durante a implementação, documentando as migrações.

### `categories`
- `id` UUID, chave primária.
- `name` texto obrigatório e único.
- `slug` texto obrigatório e único.
- `sort_order` inteiro.
- `created_at` timestamp.

### `projects`
- `id` UUID.
- `category_id` UUID, referência a `categories`.
- `title`, `slug`, `summary`, `description`.
- `cover_path` caminho do arquivo no Storage (não armazenar segredo).
- `technologies` lista ou tabela relacionada; escolher solução consistente.
- `repository_url`, `demo_url`.
- `status`: draft/published.
- `sort_order`.
- `created_at`, `updated_at`, `published_at`.

### `project_images` (se houver múltiplas imagens)
- `id`, `project_id`, `storage_path`, `alt_text`, `sort_order`.

### `certificates`
- `id`, `title`, `issuer`, `issue_date`, `credential_url`, `file_path`, `description`, `sort_order`, `created_at`.

### `experiences`
- `id`, `company`, `role`, `start_date`, `end_date`, `is_current`, `description`, `sort_order`.

### `site_settings`
- Chave/valor ou colunas tipadas para nome, headline, resumo, links sociais e preferências públicas.
- Restringir escrita ao administrador.

### `page_views`
- `id`, `page_key`, `project_id` opcional, `view_date` ou timestamp arredondado conforme desenho de privacidade.
- Não guardar IP, user-agent completo, e-mail, nome ou identificador persistente.
- Aplicar limites/medidas contra abuso sem criar rastreamento individual.

**Relações:** categoria 1:N projetos; projeto 1:N imagens. Certificados e experiências são entidades independentes.

## 5. Segurança e privacidade obrigatórias

1. Ativar RLS em todas as tabelas acessíveis pela API.
2. Visitantes podem apenas ler conteúdo publicado e campos públicos.
3. Apenas a conta administrativa autorizada pode inserir, atualizar e excluir conteúdo.
4. Não permitir cadastro aberto no Supabase Auth; criar/invitar o administrador por procedimento controlado.
5. Nunca confiar apenas na proteção visual de rotas React.
6. Usar a chave anon/publishable no frontend; nunca usar `service_role` no navegador.
7. Guardar segredos locais em `.env.local`, incluído no `.gitignore`.
8. Versionar somente `.env.example` com nomes de variáveis e valores fictícios.
9. Validar tipo e tamanho de arquivos enviados; restringir MIME types.
10. Configurar buckets e políticas de Storage para leitura pública apenas do conteúdo destinado ao site e escrita apenas pelo administrador.
11. Testar explicitamente acesso anônimo e acesso de usuário não autorizado.
12. Documentar backup/exportação do banco e recuperação de arquivos.
13. Aplicar minimização de dados e revisar conformidade com LGPD antes de publicar analytics.

## 6. Plano de execução por fases

### Fase 0 — Inspeção e planejamento
- Inspecionar a pasta e os arquivos existentes antes de alterar qualquer coisa.
- Identificar se já existe `index.html`, CSS, JavaScript, repositório Git ou configuração.
- Não apagar nem sobrescrever arquivos sem autorização.
- Apresentar diagnóstico, arquitetura, riscos e sequência de implementação.
- Confirmar decisões que realmente bloqueiam o desenvolvimento.

**Entregável:** diagnóstico e plano técnico aprovado.

### Fase 1 — Fundação do projeto
- Criar React + Vite.
- Configurar TypeScript (se adotado), lint, formatação e testes.
- Criar estrutura de pastas e roteamento.
- Implementar layout, tokens visuais, componentes reutilizáveis e responsividade inicial.
- Criar `.gitignore`, `.env.example` e README.

**Aceite:** aplicação inicia localmente, build passa e layout base funciona em mobile e desktop.

### Fase 2 — Banco e integração Supabase
- Criar projeto Supabase (ação/credenciais fornecidas pelo proprietário).
- Configurar variáveis de ambiente.
- Criar migrações SQL versionadas.
- Criar tabelas, índices, constraints e relacionamentos.
- Criar buckets e políticas de Storage.
- Ativar e testar RLS.
- Criar/invitar conta administrativa por fluxo seguro.

**Aceite:** leitura pública limitada a conteúdo publicado; escrita negada para anônimos e usuários não autorizados.

### Fase 3 — Site público
- Construir home, projetos, filtros, detalhes, certificados e experiências.
- Carregar conteúdo do Supabase.
- Implementar loading, erro e estados vazios.
- Adicionar SEO, acessibilidade e responsividade.
- Garantir que rascunhos nunca apareçam publicamente.

**Aceite:** conteúdo publicado aparece sem rebuild; rascunhos ficam privados.

### Fase 4 — Painel administrativo
- Criar login e logout.
- Proteger rotas no frontend e operações no backend por RLS.
- Implementar CRUD para projetos, categorias, certificados e experiências.
- Implementar upload e gerenciamento de arquivos.
- Adicionar ordenação, publicação/rascunho e validações.
- Testar expiração de sessão e tentativas não autorizadas.

**Aceite:** administrador gerencia conteúdo pelo navegador; usuário anônimo não consegue alterar dados mesmo chamando a API diretamente.

### Fase 5 — Métricas privadas e agregadas
- Definir exatamente o que conta como visualização.
- Implementar registro agregado com minimização de dados.
- Criar gráficos e filtros de período no painel.
- Evitar IP, fingerprint, IDs persistentes e identificação individual.
- Documentar limitações e política de privacidade.

**Aceite:** painel apresenta contagens coerentes sem perfil individual de visitantes.

### Fase 6 — Testes e qualidade
- Testes unitários de componentes e funções.
- Testes de integração de consultas e permissões.
- Testes manuais de login, CRUD, upload e publicação.
- Testar mobile, desktop, teclado, contraste e acessibilidade.
- Verificar console, dependências e vulnerabilidades conhecidas.
- Fazer revisão de segurança de RLS e Storage.

**Aceite:** todos os fluxos críticos passam; nenhuma chave privilegiada aparece no bundle ou Git.

### Fase 7 — Deploy automatizado
- Criar repositório GitHub após confirmação do proprietário.
- Configurar GitHub Actions para instalar dependências, executar testes/build e publicar `dist`.
- Configurar `base` do Vite para o nome do repositório ou domínio personalizado.
- Configurar GitHub Pages para usar GitHub Actions.
- Configurar variáveis públicas de build nos GitHub Actions Secrets/Variables conforme necessário.
- Não colocar segredos de servidor no workflow/frontend.
- Validar URL publicada, rotas e integração Supabase.

**Aceite:** push na branch principal dispara deploy; conteúdo pode ser atualizado pelo painel sem novo deploy.

### Fase 8 — Entrega e manutenção
- Documentar instalação local, variáveis, migrações, deploy e recuperação.
- Entregar checklist de configuração do Supabase e GitHub.
- Explicar como cadastrar projetos, certificados e experiências.
- Registrar limitações conhecidas e próximos passos.
- Confirmar que o proprietário controla contas, domínios e credenciais.

**Aceite:** proprietário consegue operar o sistema sem editar código.

## 7. Estratégia de implementação para a IA

Trabalhar uma fase por vez. Não tentar gerar todo o sistema em uma única resposta.

Para cada fase:
1. Ler este documento e inspecionar o repositório atual.
2. Informar objetivo, arquivos que serão criados/alterados e riscos.
3. Implementar apenas a fase autorizada.
4. Executar testes e build aplicáveis.
5. Corrigir erros encontrados.
6. Resumir arquivos alterados, comandos executados, resultados e pendências.
7. Atualizar `docs/STATUS.md` e marcar critérios de aceite.
8. Parar antes de ações externas, destrutivas, cobrança, criação de recursos pagos, publicação ou alteração de permissões até receber autorização explícita.

Não inventar credenciais, IDs, URLs, resultados de testes ou configurações do Supabase. Se uma decisão estiver ausente, propor opções e explicar impacto. Preservar código existente quando possível.

## 8. Prompt inicial para iniciar o trabalho

Leia integralmente `PLANO_EXECUCAO_PORTFOLIO.md` e `GEMINI.md`. Primeiro, faça somente a Fase 0: inspecione o workspace, identifique arquivos e tecnologias existentes, verifique o estado do Git sem modificar nada e apresente um diagnóstico técnico. Não crie, apague, instale, publique ou altere arquivos nesta primeira etapa. Ao final, apresente a arquitetura recomendada, conflitos com o plano, decisões que precisam da minha aprovação e uma lista objetiva de próximos passos. Aguarde minha autorização antes de iniciar a Fase 1.

## 9. Decisões e limites

- O projeto deve continuar simples de manter e com custo controlado.
- Não adicionar serviços pagos sem explicar custo, necessidade e alternativa.
- Não migrar ou descartar o HTML atual antes de inspecioná-lo.
- O conteúdo deve ser editável pelo painel; não exigir commit para cadastrar projeto.
- O site público não terá cadastro de visitantes.
- A privacidade das métricas é requisito de produto, não melhoria opcional.
- A IA deve priorizar segurança, manutenção e funcionamento real, não apenas aparência visual.
