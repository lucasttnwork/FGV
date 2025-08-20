## Mecanismo de Melhoria Contínua (PDCA) — Proposta e Como Integrar ao Deck

### Objetivo
Prover um framework leve para acompanhar as melhorias propostas na apresentação, medir resultados e manter um ciclo de melhoria contínua (PDCA: Plan — Do — Check — Act), com visualização e rastreabilidade.

### Visão Geral da Solução
- **Plan (Planejar)**: Backlog priorizado de iniciativas. Campos-chave: problema/oportunidade, hipótese, impacto esperado, esforço, owner, prazo.
- **Do (Executar)**: Quadro de status (ex.: A Fazer → Em Progresso → Em Validação → Concluída). Registro de atividades, riscos, bloqueios.
- **Check (Checar)**: KPIs por iniciativa e globais. Comparação antes/depois, tendências (ex.: lead time, NPS, conversão, receita por vendedor, CAC, churn).
- **Act (Agir)**: Decisões de padronização/replicação, lições aprendidas, próximos experimentos. Registro de retro/decisões.

### Arquitetura de Dados (leve)
Para manter o deck 100% estático, use um arquivo `data/pdca.json` (ou `localStorage`) com um esquema simples:

```json
{
  "version": 1,
  "lastUpdated": "2025-01-01",
  "initiatives": [
    {
      "id": "INIT-001",
      "title": "Onboarding de sellers (self-service)",
      "owner": "Equipe Marketplace",
      "status": "em-progresso",
      "phase": "do",
      "problem": "Tempo médio de ativação alto",
      "hypothesis": "Automação reduz em 40%",
      "impactExpected": { "kpi": "LeadTimeAtivacao", "delta": -40, "unit": "%" },
      "dates": { "plannedStart": "2025-01-10", "plannedEnd": "2025-03-30", "actualStart": "2025-01-15" },
      "kpis": [
        { "name": "LeadTimeAtivacao", "baseline": 15, "current": 11, "target": 9, "unit": "dias" },
        { "name": "ConversaoSellers", "baseline": 8, "current": 10, "target": 12, "unit": "%" }
      ],
      "notes": [
        { "date": "2025-02-01", "type": "risk", "text": "Dependência de TI para integração com ERP" },
        { "date": "2025-02-15", "type": "decision", "text": "Padronizar fluxo com checklist único" }
      ]
    }
  ]
}
```

Campos mínimos recomendados: `id`, `title`, `owner`, `status`, `phase` (plan|do|check|act), `impactExpected`, `kpis[]`, `dates`, `notes[]`.

### Visualizações Sugeridas no Deck
- **Backlog/Kanban (Plan/Do)**: cartões por iniciativa com prioridade, esforço, owner e status.
- **Ciclo PDCA (Visão 1-screen)**: quatro quadrantes com resumo por fase; arrasto entre fases opcional (apenas visual no protótipo).
- **Dashboard de KPIs (Check)**: cartões com baseline → atual → meta; mini sparklines; semáforo (verde/amarelo/vermelho).
- **Histórico/Timeline (Act)**: log de decisões, riscos, bloqueios e outcomes por data.
- **Relatório A3 (opcional)**: para iniciativas críticas, uma folha A3 com problema, causa-raiz, contramedidas, plano e resultado.

### Como integrar no `index-shadcn.html`
Este arquivo já possui componentes reutilizáveis (`Container`, `Card`, `SectionTitle`) e um roteamento simples por seção (há um `switch` com case `'roadmap'` por volta da linha ~820). Siga:
1) **Dados**: criar `data/pdca.json` na raiz do projeto ou `FGV/data/pdca.json`. Carregar via `fetch('/data/pdca.json')` dentro da nova seção.
2) **Nova Seção**: criar um componente `SectionPDCA` ao lado de `SectionRoadmap`, reutilizando `SectionTitle` e `Card`.
   - Subabas internas: `Backlog`, `Ciclo PDCA`, `KPIs`, `Histórico` (pode usar botões como tabs simples).
   - Cada subaba lê de `initiatives` e filtra/agrupa por `phase` e `status`.
3) **Roteamento**: no `switch` que faz `case 'roadmap': return <SectionRoadmap />;`, adicionar:
   - `case 'pdca': return <SectionPDCA />;`
4) **Navegação**: onde hoje é renderizado o seletor de seções (os botões/links que trocam para `'roadmap'`), incluir um item "PDCA" que define `view` para `'pdca'`.
5) **Estilos**: reaproveitar tokens (`--primary`, `--muted-foreground`) e `Card` para manter consistência visual (ShadCN-like).

Estrutura mínima do componente (pseudo):
```jsx
const SectionPDCA = () => {
  const [tab, setTab] = React.useState('backlog');
  const [data, setData] = React.useState(null);
  React.useEffect(() => { fetch('data/pdca.json').then(r => r.json()).then(setData); }, []);
  if(!data) return <div>Carregando…</div>;
  return (
    <Container>
      <SectionTitle eyebrow="Melhoria contínua" title="PDCA — Backlog e Resultados" />
      {/* tabs + conteúdo por tab (cards, métricas, timeline) */}
    </Container>
  );
};
```

### Como integrar no `index.html`
Este arquivo usa uma estrutura semelhante (React UMD + Babel) e também possui seções temáticas. Passos equivalentes:
1) Criar `SectionPDCA` com a mesma assinatura e padrões visuais já usados (ex.: `theme-violet-bloom`).
2) Incluir `case 'pdca'` no mesmo mecanismo de roteamento usado para `'roadmap'` ou demais seções.
3) Adicionar o botão/aba "PDCA" na barra de navegação que troca a `view` atual.
4) Reutilizar componentes existentes (cards/grades) para `Backlog`, `KPIs` e `Timeline`.

### Métricas e Semáforos
- **Métricas recomendadas**: lead time por iniciativa, throughput semanal, % metas atingidas, variação do KPI primário por iniciativa, WIP, bloqueios ativos.
- **Semáforos**: 
  - Verde: `current` dentro de ±10% da meta ou melhor.
  - Amarelo: gap de 10–25% para a meta.
  - Vermelho: gap >25% ou regressão vs baseline.

### Governança (rituais)
- Weekly PDCA: atualizar status, riscos e próximos passos (15–30min).
- Quinzena Sprint Review (Check): revisão de KPIs e lições aprendidas.
- Mensal Act: padronizar ganhos, decidir replicação e priorizar novos experimentos.

### Definições de Status (sugestão)
- `a-fazer`, `em-progresso`, `em-validacao`, `concluida`, `pausada`, `descartada`.

### Critérios de Pronto (DoD) para iniciativas
- KPI primário medido antes/depois; documentação das mudanças; owner validou resultado; decisão Act registrada.

### Roadmap de Evolução (incremental)
- Fase 1: JSON local + UI estática (sem drag & drop). 100% no deck.
- Fase 2: Formulários simples de atualização (gravar no `localStorage`).
- Fase 3: Integrações (ex.: planilha Google Sheets) via endpoint público, se necessário.

### Checklist para plugar no deck (sem implementar agora)
1) Criar `FGV/data/pdca.json` conforme o esquema acima (mínimo 1 iniciativa de exemplo).
2) Criar `SectionPDCA` em ambos arquivos (`index.html` e `index-shadcn.html`).
3) Adicionar `case 'pdca'` no roteamento de seções.
4) Incluir o botão/aba "PDCA" na navegação principal.
5) Renderizar as 4 subabas: Backlog, Ciclo PDCA, KPIs, Histórico.
6) Validar estilos e tokens de cor da temática atual.

### Observações
- Privacidade: evite dados sensíveis; use IDs genéricos e indicadores agregados.
- Performance: datasets pequenos (dezenas de iniciativas) são suficientes ao protótipo.
- Consistência: reutilize `Card`, `Container`, `SectionTitle` para manter a estética.


