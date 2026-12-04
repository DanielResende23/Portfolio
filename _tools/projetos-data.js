// Fonte única da seção "Projetos" do site (PT e EN). Usada por aplicar-projetos.js e gerar-en.js.
const GH = 'https://github.com/danielresende23/';
const projetos = [
  { cat: 'plataforma', img: 'capa-nc-ocorrencias.jpg', repo: 'https://github.com/DanielResende23/nc-ocorrencias', kpi: ['2 apps', 'e 2 fluxos integrados', '2 apps', 'and 2 integrated flows'],
    tag: ['Power Platform · Power Apps', 'Power Platform · Power Apps'], titulo: ['NC Ocorrências', 'NC Ocorrências'], novo: true,
    alt: ['App de campo no celular e central de tratativa de ocorrências', 'Mobile field app and occurrence handling hub'],
    resumo: ['Ocorrência de entrega tratada em e-mail e planilha, sem prazo nem responsável. App de campo com código de barras, foto e localização, central com processo guiado e fluxos que calculam o SLA e devolvem o protocolo.', 'Delivery issues handled over email and spreadsheets, with no deadline or owner. A field app with barcode, photo and location, a hub with a guided process, and flows that compute the SLA and return the ticket number.'],
    resultado: ['Protocolo na hora, prazos e prioridade calculados no servidor, testado de ponta a ponta.', 'Ticket number on the spot, deadlines and priority computed server-side, tested end to end.'],
    stack: ['Power Apps', 'Dataverse', 'Power Automate', 'Fluxo de processo|Business process flow'],
    extra: ['https://github.com/DanielResende23/nc-ocorrencias/blob/main/docs/passo-a-passo.md', 'Passo a passo', 'Step by step'] },
  { cat: 'dados analise', img: 'capa-edu.jpg', repo: 'https://github.com/DanielResende23/edu-analytics-medallion', kpi: ['71%', 'de evasão em 6 meses quando os 2 sinais aparecem', '71%', 'six-month dropout when both risk signals appear'],
    tag: ['dbt + Airflow + BigQuery · Analytics engineering', 'dbt + Airflow + BigQuery · Analytics engineering'], titulo: ['Analytics de educação: da captação à evasão', 'Education analytics: from enrollment to dropout'],
    alt: ['Dashboard de visão geral de uma escola de pós-graduação, com matrículas, meta e conversão', 'Overview dashboard for an online graduate school, with enrollments, targets and conversion'],
    resumo: ['Escola de pós-graduação online (fictícia) com 7 fontes. Bronze, Silver e Gold em dbt, DAG do Airflow e modelo semântico em PBIP/TMDL, rodando em DuckDB e em BigQuery com os mesmos números.', 'A fictional online graduate school with 7 sources. Bronze, Silver and Gold in dbt, an Airflow DAG and a semantic model in PBIP/TMDL, running on DuckDB and BigQuery with the same numbers.'],
    resultado: ['Atraso na 1ª parcela e pouco acesso ao AVA no 1º mês explicam a evasão, a tempo de a retenção agir.', 'Late first payment and low learning-platform activity in month one explain dropout, early enough for retention to act.'],
    stack: ['dbt', 'Airflow', 'BigQuery', 'Power BI', 'PBIP / TMDL'] },
  { cat: 'dados', img: 'capa-fabric.jpg', repo: GH + 'fabric-lakehouse-medallion', kpi: ['R$ 108 mil', 'de receita perdida encontrada', 'R$ 108K', 'in lost revenue found'],
    tag: ['Microsoft Fabric · Engenharia de dados', 'Microsoft Fabric · Data engineering'], titulo: ['Lakehouse Medallion no Fabric', 'Medallion Lakehouse on Fabric'],
    alt: ['Workspace do Microsoft Fabric com lakehouse, modelo semântico e relatório ligados ao GitHub', 'Microsoft Fabric workspace with lakehouse, semantic model and report connected to GitHub'],
    resumo: ['Quanto da receita de um e-commerce se perde com cancelamentos e atrasos. Bronze, Silver e Gold com quarentena de qualidade e modelo Direct Lake em TMDL.', 'How much e-commerce revenue is lost to cancellations and late deliveries. Bronze, Silver and Gold with a quality quarantine and a Direct Lake model in TMDL.'],
    resultado: ['6,8% de pedidos atrasados, concentrados no Norte e no Nordeste.', '6.8% of orders delivered late, concentrated in the North and Northeast of Brazil.'],
    stack: ['Fabric', 'PySpark', 'Direct Lake', 'TMDL', 'Git'] },
  { cat: 'dados', img: 'capa-databricks.jpg', repo: GH + 'databricks-delta-unity-catalog', kpi: ['15 mi', 'de corridas na tabela fato', '15M', 'trips in the fact table'],
    tag: ['Databricks · Engenharia de dados', 'Databricks · Data engineering'], titulo: ['Delta Lake e Unity Catalog', 'Delta Lake & Unity Catalog'],
    alt: ['Pipeline incremental Medallion no Databricks', 'Incremental Medallion pipeline on Databricks'],
    resumo: ['Corridas de táxi de Nova York processadas de forma incremental, com Auto Loader, SCD2 e star schema governado no Unity Catalog.', 'New York taxi trips processed incrementally, with Auto Loader, SCD2 and a star schema governed in Unity Catalog.'],
    resultado: ['Portão de qualidade que bloqueia o job quando os dados falham.', 'A quality gate that blocks the job when data fails.'],
    stack: ['Databricks', 'Delta Lake', 'PySpark', 'Unity Catalog', 'CI/CD'] },
  { cat: 'ia plataforma', img: 'capa-ai-alertas.jpg', repo: GH + 'semantic-model-ai-agent', kpi: ['30', 'anomalias, cada uma com ação', '30', 'anomalies, each with an action'],
    tag: ['Power BI + IA · Automação', 'Power BI + AI · Automation'], titulo: ['Modelo semântico AI-ready', 'AI-ready semantic model'],
    alt: ['Série semanal de atraso com anomalias detectadas e alerta com hipótese de causa gerada por IA', 'Weekly late-delivery series with detected anomalies and an alert with an AI-generated root-cause hypothesis'],
    resumo: ['O dashboard mostra quanto se perdeu, mas não qual semana saiu do padrão. Anomalias no Fabric, causa explicada por IA, alerta ao responsável e um Data Agent sobre o modelo.', 'The dashboard shows how much was lost, but not which week broke the pattern. Anomalies on Fabric, AI-explained root cause, an alert to the owner and a Data Agent over the model.'],
    resultado: ['10 das 30 anomalias em dois anos são de alta prioridade, com responsável e próximo passo.', '10 of the 30 anomalies over two years are high priority, each with an owner and a next step.'],
    stack: ['Copilot', 'Data Agent', 'AI functions', 'Power Automate', 'TMDL'] },
  { cat: 'dados', img: 'capa-dbt-marketing.jpg', repo: GH + 'dbt-marketing-analytics', kpi: ['63', 'testes de qualidade', '63', 'quality tests'],
    tag: ['dbt + DuckDB · Modelagem de dados', 'dbt + DuckDB · Data modeling'], titulo: ['Marketing multicanal com dbt', 'Multichannel marketing with dbt'],
    alt: ['Linhagem do projeto dbt, das fontes de mídia e CRM até os marts de performance', 'dbt project lineage, from media and CRM sources to the performance marts'],
    resumo: ['Exports de Google Ads, Meta Ads, GA4 e CRM que não batem. Staging, intermediate e marts em star schema, com o investimento reconciliado até o centavo.', 'Google Ads, Meta Ads, GA4 and CRM exports that do not match. Staging, intermediate and marts in a star schema, with spend reconciled to the cent.'],
    resultado: ['CPL, CAC e ROAS confiáveis: as plataformas reportavam 20% mais conversões que o CRM.', 'Trustworthy CPL, CAC and ROAS: platforms reported 20% more conversions than the CRM.'],
    stack: ['dbt', 'DuckDB', 'SQL', 'Testes|Tests', 'CI'] },
  { cat: 'analise', img: 'capa-cx-performance.jpg', repo: GH + 'cx-performance-analytics', kpi: ['6,7%', 'de erro na previsão de demanda', '6.7%', 'error on the demand forecast'],
    tag: ['SQL + Python · Performance de atendimento', 'SQL + Python · Customer support performance'], titulo: ['Customer Support Analytics', 'Customer Support Analytics'],
    alt: ['Weekly Business Review de atendimento com KPIs, volume, SLA e CSAT', 'Customer support Weekly Business Review with KPIs, volume, SLA and CSAT'],
    resumo: ['O SLA do atendimento despencou e a liderança precisava da causa. KPIs definidos uma vez em SQL, deep dive, forecast com backtest e plano de capacidade.', 'Support SLA collapsed and leadership needed the cause. KPIs defined once in SQL, a deep dive, a forecast with backtest and a capacity plan.'],
    resultado: ['Um único grupo de clientes explicava quase todo o aumento de contatos.', 'A single customer group explained almost the whole rise in contacts.'],
    stack: ['SQL', 'DuckDB', 'Python', 'Forecast', 'KPIs'] },
  { cat: 'ia', img: 'capa-rag-agent.jpg', repo: GH + 'kpi-rag-agent', kpi: ['15/15', 'respostas certas na avaliação', '15/15', 'correct answers in the evaluation'],
    tag: ['IA generativa · RAG + SQL', 'Generative AI · RAG + SQL'], titulo: ['Agente de KPIs com RAG', 'KPI agent with RAG'],
    alt: ['Chat do agente de IA respondendo a causa da queda do SLA com a fonte citada', 'AI agent chat answering why SLA dropped, citing its source'],
    resumo: ['Respostas espalhadas entre dashboard, políticas e post-mortems, e um chatbot genérico que inventa números. Agente com busca por embeddings e SQL só de leitura.', 'Answers spread across the dashboard, policies and post-mortems, and a generic chatbot that makes numbers up. An agent with embedding search and read-only SQL.'],
    resultado: ['Documento certo em todas as buscas e "não encontrei" quando a pergunta sai do escopo.', 'The right document in every search, and "not found" when the question is out of scope.'],
    stack: ['Gemini', 'OpenAI', 'RAG', 'Function calling', 'Python'] },
];
const abas = [
  ['todos', 'Todos', 'All'], ['plataforma', 'Power Platform', 'Power Platform'], ['dados', 'Engenharia de dados', 'Data engineering'],
  ['ia', 'IA', 'AI'], ['analise', 'Análise de dados', 'Data analysis'],
];
const T = {
  pt: { eyebrow: 'Projetos', h2: 'Analytics, engenharia <br> de dados e IA', result: 'Resultado', oss: 'Código aberto', gh: 'Ver no GitHub', novo: 'Novo', lead: 'Dados fictícios ou públicos. O código e a documentação de cada projeto estão no GitHub.', aria: 'Filtrar projetos por área' },
  en: { eyebrow: 'Projects', h2: 'Analytics, data engineering <br> and AI', result: 'Result', oss: 'Open source', gh: 'View on GitHub', novo: 'New', lead: 'Fictional or public data. The code and documentation for each project are on GitHub.', aria: 'Filter projects by area' },
};
function render(lang) {
  const i = lang === 'en' ? 1 : 0, t = T[lang];
  const contar = (c) => c === 'todos' ? projetos.length : projetos.filter((p) => p.cat.split(' ').includes(c)).length;
  const tabs = abas.map((a, n) => `<button type="button" class="proj-tab${n === 0 ? ' on' : ''}" data-filter="${a[0]}">${a[i + 1]} <span>${contar(a[0])}</span></button>`).join('\n                    ');
  const cards = projetos.map((p) => {
    const stack = p.stack.map((s) => `<li>${s.split('|')[i] || s.split('|')[0]}</li>`).join('');
    return `                    <article class="proj-card" data-cat="${p.cat}">
                        <a class="proj-img" href="${p.repo}" target="_blank" rel="noopener">
                            <img src="./Imagens/${p.img}" alt="${p.alt[i]}" loading="lazy">
                            ${p.novo ? `<span class="proj-new">${t.novo}</span>` : ''}
                        </a>
                        <div class="proj-body">
                            <div class="proj-kpi"><strong>${p.kpi[i * 2]}</strong><span>${p.kpi[i * 2 + 1]}</span></div>
                            <span class="proj-tag">${p.tag[i]}</span>
                            <h3>${p.titulo[i]}</h3>
                            <p>${p.resumo[i]}</p>
                            <p class="proj-result"><i class="fa-solid fa-circle-check"></i> <strong>${t.result}:</strong> ${p.resultado[i]}</p>
                            <ul class="proj-stack">${stack}</ul>
                            <div class="proj-foot"><span class="proj-oss"><i class="fa-solid fa-code-branch"></i> ${t.oss}</span>${p.extra ? `<a href="${p.extra[0]}" target="_blank" rel="noopener"><i class="fa-solid fa-list-check"></i> ${p.extra[i + 1]}</a>` : ''}<a href="${p.repo}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> ${t.gh}</a></div>
                        </div>
                    </article>`;
  }).join('\n');
  return `        <section class="portfolio" id="portfolio">
            <div class="linha reveal">
                <div></div>
                <h6>${t.eyebrow} </h6>
            </div>
            <h2 class="reveal">${t.h2}</h2>
            <p class="proj-lead reveal">${t.lead}</p>
            <div class="cardprojetos">
                <div class="proj-tabs reveal" role="group" aria-label="${t.aria}">
                    ${tabs}
                </div>
                <div class="proj-grid reveal">
${cards}
                </div>
            </div>
            <script>
                document.querySelectorAll('.proj-tab').forEach(function (b) {
                    b.addEventListener('click', function () {
                        document.querySelectorAll('.proj-tab').forEach(function (x) { x.classList.toggle('on', x === b); });
                        var f = b.dataset.filter;
                        document.querySelectorAll('.proj-card').forEach(function (c) {
                            c.hidden = !(f === 'todos' || c.dataset.cat.split(' ').indexOf(f) > -1);
                        });
                    });
                });
            </script>
        </section>

`;
}
module.exports = { render };
