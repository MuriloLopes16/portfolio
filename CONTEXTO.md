# Contexto do projeto: Portfólio de Murilo de Alencar Lopes

Use este arquivo como contexto antes de alterar qualquer coisa. O código está em `index.html` (arquivo único).

## Objetivo
Site de portfólio para divulgar no LinkedIn, com projetos de **dados, dev e automações**. É público, somente leitura para visitantes, e fica hospedado no **GitHub Pages** (conta `MuriloLopes16`, repositório `portfolio`).

## Regras que não podem ser quebradas
1. **Nunca expor o e-mail do Murilo** (nem em `mailto:`, nem no texto, nem em commits).
2. O botão "Entrar em contato" leva ao **perfil do LinkedIn**, nunca a e-mail. Não existe link público que abra o chat direto, então o destino é o perfil.
3. O topo tem **apenas o botão do GitHub**. Sem nome, sem logotipo.
4. O título principal é o **nome completo**. Não colocar cargo nem frase de efeito.
5. Não incluir blocos de **Experiência** nem de **Formação**.
6. A página pública **não tem controles de edição** (criar ou remover seções e projetos). Quem edita é só o dono, alterando o código no repositório.
7. Nada de dependências externas além da fonte Inter pelo Google Fonts. Sem frameworks, sem CDN de scripts, sem backend, sem `localStorage`.
8. Não adicionar funcionalidades ou complexidade sem pedido explícito.
9. Não inventar informações sobre o Murilo (cargos, datas, métricas, links de projetos).

## Estrutura do `index.html`
Tudo em um único arquivo: CSS no `<style>`, dados e lógica no `<script>`.

Ordem visual da página:
1. Botão do GitHub (pílula centralizada)
2. Nome (h1) e bio curta
3. Botões "Ver projetos" (âncora para `#secs`) e "Entrar em contato" (LinkedIn)
4. Filtros por seção ("Todos" e uma chip por seção)
5. Seções de projetos, cada uma com um **carrossel horizontal** de cards e setas de navegação
6. Rodapé "Tecnologias": tags centralizadas, acima do bloco final
7. Rodapé "Vamos conversar": texto curto e botões LinkedIn e GitHub

## Bloco de dados (única área que o dono edita)
No início do `<script>`, entre os comentários `EDITE AQUI` e `fim da área de edição`:

```js
var PORTFOLIO={
 linkedin:'https://www.linkedin.com/in/murilo-de-alencar-lopes-55532524a/',
 github:'https://github.com/MuriloLopes16?tab=repositories',
 sections:[
  {name:'Dados', projects:[
    {title:'...', desc:'...', stack:'...', url:''}   // url vazio = sem botão "Ver projeto"
  ]}
 ]
};
```

- Criar uma nova seção = adicionar um objeto `{name, projects:[...]}` em `sections`. As chips, os carrosséis e os contadores são gerados automaticamente.
- Se `linkedin` ou `github` forem inválidos (não `http/https`), o botão correspondente é ocultado. O `url` de projeto passa pela mesma validação.
- Todo texto vindo dos dados é inserido com `textContent`, nunca com `innerHTML`. Manter assim.

### Projetos atuais
| Seção | Projeto | Stack |
|---|---|---|
| Dados | Custo Hospitalar | Python · Power BI |
| Dados | Simulação Bancária | Qlik · SQL |
| Dados | Campanhas de Marketing | Qlik |
| Dev | Checklist de Onboarding | HTML |
| Automações | Resumo Tech & IA | Python · SMTP |

### Tecnologias exibidas
SQL, Python (Pandas, NumPy), Power BI (DAX, Star Schema), Qlik, Excel, Databricks, PySpark, Delta Lake, n8n, Power Automate, Git e GitHub.

## Design
- **Estilo:** minimalista, tons pastel, muito espaço em branco, fonte Inter.
- **Tokens (em `:root`):** `--bg`, `--surface`, `--text`, `--muted`, `--line`, `--ink`, `--onink` e cinco pastéis `--p1` a `--p5` (verde, pêssego, azul, lilás, amarelo). Os cards ciclam pelos pastéis.
- **Modo escuro:** redefine os tokens via `prefers-color-scheme: dark` e também por `data-theme="dark"`. Os cards pastel mantêm texto escuro fixo (`#1F1F1D`) nos dois modos.
- **Cards (300 × 380 px):**
  - Frente: miniatura de barras decorativa, etiqueta da seção, título e dica.
  - Verso: descrição, stack e link "Ver projeto".
  - Flip 3D ao passar o mouse; em telas de toque, o flip acontece ao tocar.
  - Também vira com o foco do teclado (`:focus-visible` e `:has(:focus-visible)`).
  - Tilt segue o ponteiro do mouse; um brilho radial segue o cursor.
- **Tags de tecnologias:** fundo grafite `#2A2A2D`, borda e texto em gelo `#E6EBEF`, arredondadas, centralizadas.
- **Acessibilidade:** alvos de toque de pelo menos 44 px, botões com `aria-label`, contraste verificado, e `prefers-reduced-motion` desliga tilt e flip (troca por fade).
- **Mobile:** `viewport-fit=cover`, safe areas respeitadas, layout fluido, carrossel com `scroll-snap`.

## Hospedagem e fluxo de edição
- Publicação: GitHub Pages, branch `main`, pasta raiz. URL: `https://murilolopes16.github.io/portfolio/`.
- Editar: abrir `index.html` no GitHub (lápis), alterar o bloco `PORTFOLIO` e fazer commit. O site atualiza em 1 a 2 minutos. Só quem tem permissão de escrita no repositório consegue editar.
- O script `deploy-portfolio.ps1` (PowerShell, Windows) cria o repositório, faz o commit com e-mail **noreply** do GitHub, envia os arquivos e ativa o Pages. Ele pergunta a URL do LinkedIn e troca o link provisório.

## Pendências
- Informar a URL real do LinkedIn (hoje é o provisório `.../in/SEU-PERFIL/`).
- Preencher o `url` de cada projeto com o repositório ou dashboard público. Projetos com repositório privado ficam sem link.
- Opcional: trocar as miniaturas de barras por capturas de tela dos dashboards.

## Como pedir mudanças
Alterações pequenas devem ser feitas direto em `index.html`, mantendo as regras acima. Se um pedido conflitar com alguma regra (por exemplo, colocar e-mail público), avise em vez de aplicar.
