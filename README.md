# Portfólio Profissional com Painel Administrativo

Portfólio moderno, responsivo e gerenciável via painel administrativo, construído com React, TypeScript, Tailwind CSS e integrado ao Supabase.

## Arquitetura
- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS, Lucide Icons, React Router.
- **Backend / BaaS:** Supabase (PostgreSQL, Auth e Storage).
- **Hospedagem:** GitHub Pages com GitHub Actions CI/CD.
- **Testes:** Vitest e React Testing Library.

## Como Executar Localmente

### Pré-requisitos
- Node.js (v18+)
- npm

### Instalação
```bash
# Instalar dependências
npm install

# Configurar variáveis locais (copie do exemplo)
cp .env.example .env.local

# Iniciar servidor de desenvolvimento
npm run dev
```

### Comandos Disponíveis
- `npm run dev`: Inicia o ambiente de desenvolvimento.
- `npm run build`: Compila TypeScript e gera o build de produção (`dist`).
- `npm test`: Executa os testes automatizados com Vitest.
- `npm run preview`: Visualiza o build de produção localmente.

## Segurança
- Este projeto nunca deve armazenar segredos de servidor ou chaves privilegiadas (`service_role`) no código ou no bundle estático.
- Toda a integridade dos dados e controle de acesso é garantida via políticas de **Row Level Security (RLS)** no PostgreSQL do Supabase.
