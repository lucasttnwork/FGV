Guia de Uso e Edição

Visualização

- Abra `FGV/index-shadcn.html` no navegador. Por usar Tailwind CDN e React UMD, não requer build.

Editar conteúdo

1. Fluxos (painéis): edite os arrays `asIsOnboarding`, `toBeOnboarding`, `asIsSuporte`, `toBeSuporte`.
2. Métricas dos cartões: ajuste os valores do componente `Metric` nos `GradientMetricCard`.
3. Canvas, SWOT e Porter: altere os objetos `bmc`, `swot`, `porter`.
4. Referências: edite a lista na função `References`.

Fluxogramas (imagem)

- AS‑IS: coloque a imagem detalhada em `FGV/assets/onboarding-as-is.png` (fallback `onboarding-as-is.svg`).
- TO‑BE: coloque a imagem detalhada em `FGV/assets/onboarding-to-be.png` (fallback `onboarding-to-be.svg`).
- Recomenda-se largura acima de 1600px para boa leitura.

Reordenar seções

- Edite o array `outline` em `index-shadcn.html`.
- Ordem atual: `hero, flows, diagram, diagramToBe, canvas, swot, porter, competitive, summary, roadmap, goals, references`.

Boas práticas

- Textos concisos; métricas em destaque (peso alto, tamanho grande).
- Use classes utilitárias do Tailwind para manter consistência visual.
- Para o Hero, prefira manter o `canvas` sem pointer events; a animação é opcional e não deve bloquear interação.

