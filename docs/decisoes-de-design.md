Decisões de Design (ShadCN style)

Princípios

- Hierarquia forte: títulos grandes, subtítulos discretos, corpo em alto contraste controlado.
- Cores expressivas: gradientes para áreas de impacto e cartões de métrica; cartões neutros para conteúdo textual.
- Ritmo e respiro: grid com espaçamento generoso, bordas arredondadas (1rem+), sombras suaves.

Tokens (CSS vars no body)

- `--background`, `--foreground`, `--card`, `--primary`, `--secondary`, `--accent`, `--border`, `--ring`.
- Paleta orientada ao roxo/íris, com azuis e púrpuras para profundidade.

Componentes

- `Card`: base de conteúdo; borda sutil, glow leve e overlay interno.
- `GradientMetricCard`: bloco de destaque com gradiente e métrica grande à direita.
- `FlowPanel` (novo): versão hierárquica dos fluxos com numeração, pílulas de tipo e gradiente sólido distinto para AS‑IS/TO‑BE por par.
- `FlowLine`: versão compacta horizontal.
- `SectionCompetitive`: cartões de intensidade com gradientes.
- `SectionRoadmap`: cartões com `border-l-2` colorida (substitui gradientes para legibilidade), tipografia alta e lista de itens.
- `SectionGoals`: métricas em 3 colunas com `Card` padrão.
- `SectionPDCA` (novo):
  - Kanban de 4 colunas (Plan/Do/Check/Act), cada coluna com cabeçalho e badge de contagem.
  - Cartões de backlog com `border-l-2` por fase; título maior, divisória sutil e descrição com peso médio.
  - KPIs em cartões compactos com `border-l-2` temático, badge de progresso (verde/vermelho) e números em destaque.
  - Histórico em grade 2×n com cartões mais quadrados e `border-l-2` variando por tipo (decision/insight/risk/result).
- `Porter` (revisado): cartões com `border-l-2` colorida, gradiente de fundo sutil e badge com intensidade no cabeçalho.
- `CanvasGrid` (bento): arranjo em “bento cards” com `border-l-2` e gradiente suave por bloco (value/segments/channels/...)
- `Hero` (animado): título centralizado, subtítulo, barra de membros (navbar) e partículas animadas ao fundo.

Diagramas / fluxogramas

- Para alto detalhamento (ISO 5807) preferimos imagem com scroll lateral.
- AS‑IS: arquivo em `FGV/assets/onboarding-as-is.png` (fallback `onboarding-as-is.svg`).
- TO‑BE: arquivo em `FGV/assets/onboarding-to-be.png` (fallback `onboarding-to-be.svg`).
- A UI usa `<picture>` para fallback e aplica largura mínima de 1600px com `overflow-x-auto`.
- Manter margens amplas para leitura e contraste suficiente nas setas.

Hero animado (Three.js)

- Canvas `#hero-canvas` ocupa toda a área do hero; z-index abaixo do texto e acima do fundo.
- Malha de partículas (Points) formando ondas com movimento senoidal/cossenoidal.
- Parâmetros principais: `size ~0.2`, `opacity ~0.95`, `AdditiveBlending`, `depthWrite: false` para brilho limpo.
- Resize resiliente usando `getBoundingClientRect()` com fallback para `window.innerWidth/innerHeight`.
- Se o CDN de Three.js estiver bloqueado, o hero renderiza sem animação (título permanece legível).

Outline e navegação

- A ordem das seções é controlada pelo array `outline` em `index-shadcn.html`. Ajuste-o para reordenar rapidamente conforme a narrativa.

Acessibilidade e performance

- Contraste verificado em textos sobre gradiente; métrica branca com sombra/weight alto.
- Deps por CDN (Tailwind, React) para prototipagem; pode-se migrar para build tool se necessário.

