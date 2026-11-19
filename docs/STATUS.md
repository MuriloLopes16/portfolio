# Status de Execução do Projeto — Portfólio Profissional

**Última atualização:** Fase 2 em andamento (credenciais vinculadas e migração SQL criada)

---

## Fases do Projeto

| Fase | Descrição | Status | Critério de Aceite |
| :--- | :--- | :---: | :--- |
| **Fase 0** | Inspeção e Planejamento | **Concluída** | Diagnóstico técnico e arquitetura aprovados sem mutação de arquivos. |
| **Fase 1** | Fundação do Projeto | **Concluída** | Aplicação inicia localmente, build e testes passam, layout base responsivo. |
| **Fase 2** | Banco e Integração Supabase | **Em Validação** | DDL, migrações versionadas, RLS ativo, Storage seguro, cliente tipado. |
| **Fase 3** | Site Público | *Pendente* | Home, projetos, filtros, detalhes, certificados e experiências dinâmicos. |
| **Fase 4** | Painel Administrativo | *Pendente* | Autenticação do admin, CRUDs operacionais e upload de arquivos. |
| **Fase 5** | Métricas Privadas Agregadas | *Pendente* | Contagem agregada anônima, gráficos sem dados de visitantes (LGPD). |
| **Fase 6** | Testes e Qualidade | *Pendente* | Testes unitários/integração, validação de acessibilidade e segurança. |
| **Fase 7** | Deploy Automatizado | *Pendente* | GitHub Actions compilando e publicando no GitHub Pages. |
| **Fase 8** | Entrega e Manutenção | *Pendente* | Documentação de operação, backup e checklist de entrega. |

---

## Concluído na Fase 2
- Credenciais públicas vinculadas ao `.env.local` protegido.
- Instalação oficial do `@supabase/supabase-js`.
- Configuração do cliente tipado e seguro em `src/services/supabase.ts`.
- Criação do serviço de dados `src/services/portfolioService.ts`.
- Criação da migração SQL completa e versionada em `supabase/migrations/20261119_initial_schema.sql` contendo:
  - Tabelas: `categories`, `projects`, `project_images`, `certificates`, `experiences`, `site_settings` e `page_views`.
  - Índices em chaves estrangeiras, slugs, status e datas.
  - Ativação obrigatória de Row Level Security (RLS) em 100% das tabelas.
  - Políticas de leitura pública estritas: projetos somente com status `published`.
  - Políticas de escrita restritas a usuários autenticados (`auth.role() = 'authenticated'`).
  - Criação do bucket de Storage `portfolio-media` com políticas de upload restrito e leitura pública de mídia.
  - Seeds iniciais com categorias padrão e perfil profissional.
- Testes automatizados do serviço Supabase aprovados.

---

## Pendente para Conclusão da Fase 2
- Execução do script SQL de migração pelo proprietário no **SQL Editor** do Supabase.

---

## Decisões Arquiteturais
- **Segurança de credenciais:** Frontend consome exclusivamente a chave pública (`anon / publishable`). A chave privilegiada `service_role` foi descartada e não é utilizada em nenhuma parte da aplicação.
- **Privacidade (LGPD):** A tabela `page_views` grava apenas `page_key`, `project_id` opcional e `view_date` (sem IP, sem fingerprint, sem cookie de rastreamento).
