// Gera en.html a partir de index.html trocando cada texto PT pelo EN.
// Uso: node gerar-en.js <pasta do site>
const fs = require('fs');
const path = require('path');
const dir = process.argv[2];
let html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
// A seção de projetos vem pronta em inglês de projetos-data.js (fonte única PT/EN).
{ const { render } = require('./projetos-data'); const a = html.indexOf('<section class="portfolio" id="portfolio">'); const b = html.indexOf('<section class="portfolio dashboards" id="dashboards">'); html = html.slice(0, a) + render('en') + '        ' + html.slice(b); }

const pares = [
  ['<html lang="pt-BR">', '<html lang="en">'],
  ['<title>Daniel Resende | Analista de BI Sênior · Power BI, Fabric e IA</title>', '<title>Daniel Resende | Senior BI Analyst · Power BI, Fabric & AI</title>'],
  ['content="Daniel Resende, Analista de BI Sênior e Analytics Engineer. Power BI, DAX, modelagem de dados, Microsoft Fabric, Databricks, Power Platform e IA aplicada no ecossistema Microsoft."',
   'content="Daniel Resende, Senior BI Analyst and Analytics Engineer. Power BI, DAX, data modeling, Microsoft Fabric, Databricks, Power Platform and applied AI on the Microsoft stack."'],
  ['<meta property="og:title" content="Daniel Resende | Analista de BI Sênior">', '<meta property="og:title" content="Daniel Resende | Senior BI Analyst">'],
  ['<a class="lang-switch" href="en.html" hreflang="en" lang="en" aria-label="Switch to English">EN</a>',
   '<a class="lang-switch" href="index.html" hreflang="pt-BR" lang="pt-BR" aria-label="Ver em português">PT</a>'],
  ['aria-label="Abrir menu"', 'aria-label="Open menu"'],
  ['<a href="#home">Início</a>', '<a href="#home">Home</a>'],
  ['<a href="#about">Sobre Mim</a>', '<a href="#about">About</a>'],
  ['<a href="#services">Serviços</a>', '<a href="#services">Services</a>'],
  ['<a href="#architecture">Arquitetura</a>', '<a href="#architecture">Architecture</a>'],
  ['<a href="#portfolio">Projetos</a>', '<a href="#portfolio">Projects</a>'],
  ['<a href="#contact">Contato</a>', '<a href="#contact">Contact</a>'],

  // Início
  ['<span class="eyebrow">Olá</span>', '<span class="eyebrow">Hi</span>'],
  ['<h1>Sou <span>Daniel Resende</span>, <em>Analista de BI Sênior</em>.</h1>', '<h1>I\'m <span>Daniel Resende</span>, <em>Senior BI Analyst</em>.</h1>'],
  ['<h3>Do dado bruto ao dashboard: integro fontes, modelo os dados, construo relatórios e análises e aplico IA no ecossistema Microsoft.</h3>',
   '<h3>From raw data to dashboard: I integrate sources, model the data, build reports and analyses and apply AI on the Microsoft stack.</h3>'],
  ['>Ver projetos</a>', '>View projects</a>'],
  ['>Falar comigo</a>', '>Get in touch</a>'],
  ['aria-label="Apresentação de Daniel Resende"', 'aria-label="About Daniel Resende"'],
  ['alt="Foto de Daniel Resende"', 'alt="Photo of Daniel Resende"'],
  ['<span>projetos desenvolvidos</span>', '<span>projects delivered</span>'],
  ['<span>empresas atendidas</span>', '<span>companies served</span>'],
  ['<span>Dados & IA</span>', '<span>Data & AI</span>'],
  ['<strong>ecossistema Microsoft</strong>', '<strong>Microsoft stack</strong>'],
  ['<h4>Modelos semânticos</h4>', '<h4>Semantic models</h4>'],
  ['<h4>Engenharia de dados</h4>', '<h4>Data engineering</h4>'],
  ['<h4>IA e automação</h4>', '<h4>AI & automation</h4>'],

  // Sobre
  ['<h6>Sobre mim </h6>', '<h6>About me</h6>'],
  ['<h2>Olá, sou o Daniel</h2>', '<h2>Hi, I\'m Daniel</h2>'],
  ['Sou Analista de BI Sênior e também atuo como Analytics Engineer. Trabalho no ciclo completo: do entendimento do problema de negócio e dos KPIs à integração e modelagem dos dados, até os dashboards, as análises, as aplicações e a camada de IA.',
   'I\'m a Senior BI Analyst who also works as an Analytics Engineer. I cover the full cycle: from understanding the business problem and the KPIs to integrating and modeling the data, all the way to dashboards, analyses, apps and the AI layer.'],
  ['No Power BI, trabalho com DAX avançado, Power Query (M), star schema e snowflake, atualização incremental, RLS, Paginated Reports, assinaturas, apps por workspace, REST API e visuais personalizados com HTML e SVG. Nos dados, integro SAP, SQL Server, Oracle, Databricks e APIs em arquitetura Lakehouse (Bronze, Silver e Gold) no Microsoft Fabric, com BI como código (PBIP, TMDL e Git) e CI/CD no Azure DevOps.',
   'In Power BI, I work with advanced DAX, Power Query (M), star and snowflake schemas, incremental refresh, RLS, Paginated Reports, subscriptions, workspace apps, the REST API and custom visuals with HTML and SVG. On the data side, I integrate SAP, SQL Server, Oracle, Databricks and APIs into a Lakehouse architecture (Bronze, Silver and Gold) on Microsoft Fabric, with BI as code (PBIP, TMDL and Git) and CI/CD on Azure DevOps.'],
  ["Também aplico IA e automação: modelos prontos para o Copilot, agentes com Copilot Studio, apps em Power Apps, fluxos em Power Automate e n8n e um framework com IA que gera e padroniza projetos de BI. Atendo clientes de diversos segmentos, incluindo empresas no exterior, em áreas como comercial, financeiro (DRE), marketing, trade, atendimento e operações. Lidero projetos de ponta a ponta, mais de 40 até hoje, oriento pessoas do time e conduzo treinamentos para as equipes dos clientes.",
   "I also apply AI and automation: Copilot-ready models, agents with Copilot Studio, Power Apps, Power Automate and n8n flows, and an AI-powered framework that generates and standardizes BI projects. I serve clients across many industries, including companies abroad, in areas such as sales, finance (P&L), marketing, trade, customer support and operations. I lead projects end to end, more than 40 so far, mentor teammates and run training sessions for client teams."],
  ['</i>Dashboards e KPIs</li>', '</i>Dashboards & KPIs</li>'],
  ['</i>Modelagem dimensional</li>', '</i>Dimensional modeling</li>'],
  ['</i>Performance e governança', '</i>Performance & governance'],
  ['</i>IA e automação', '</i>AI & automation'],
  ['Ver perfil no LinkedIn', 'View LinkedIn profile'],
  ['href="./Imagens/curriculo-daniel-resende.pdf"', 'href="./Imagens/resume-daniel-resende-en.pdf"'],

  // Serviços
  ['<h6>Serviços</h6>', '<h6>Services</h6>'],
  ['<h2>Como posso ajudar seu time</h2>', '<h2>How I can help your team</h2>'],
  ['<p>Do dado bruto aos dashboards e análises que apoiam a decisão, com padrão de engenharia em cada etapa.</p>',
   '<p>From raw data to the dashboards and analyses that support decisions, with engineering standards at every step.</p>'],
  ['<h3>Dashboards e análises</h3>', '<h3>Dashboards & analytics</h3>'],
  ['<p>Dashboards gerenciais, KPIs e análises exploratórias com storytelling para comercial, financeiro, marketing e operações.</p>',
   '<p>Management dashboards, KPIs and exploratory analysis with storytelling for sales, finance, marketing and operations.</p>'],
  ['<h3>Modelagem e modelos semânticos</h3>', '<h3>Data modeling & semantic models</h3>'],
  ['<p>Star schema e snowflake, regras de negócio e medidas DAX em modelos corporativos no Power BI e no Microsoft Fabric.</p>',
   '<p>Star and snowflake schemas, business rules and DAX measures in enterprise models on Power BI and Microsoft Fabric.</p>'],
  ['<h3>Engenharia e governança</h3>', '<h3>Engineering & governance</h3>'],
  ['<p>Lakehouse / Medallion no Fabric e no Databricks, performance, RLS, BI como código, CI/CD e migração de Excel, Tableau e Looker.</p>',
   '<p>Lakehouse / Medallion on Fabric and Databricks, performance tuning, RLS, BI as code, CI/CD and migration from Excel, Tableau and Looker.</p>'],
  ['<h3>IA e automação</h3>', '<h3>AI & automation</h3>'],
  ['<p>Modelos prontos para o Copilot, agentes com Copilot Studio, apps em Power Apps e automações com Power Automate e n8n.</p>',
   '<p>Copilot-ready models, agents with Copilot Studio, Power Apps and automation with Power Automate and n8n.</p>'],

  // Arquitetura
  ['<h6>Arquitetura</h6>', '<h6>Architecture</h6>'],
  ['<h2>Como eu construo uma solução de dados</h2>', '<h2>How I build a data solution</h2>'],
  ['<p>Cada camada tem um papel, da fonte ao dashboard. É isso que faz o número do relatório ser confiável.</p>',
   '<p>Every layer has a job, from source to dashboard. That is what makes the numbers in a report trustworthy.</p>'],
  ['<h3>Fontes</h3>', '<h3>Sources</h3>'],
  ['<p>ERP (SAP), bancos SQL e Oracle, APIs, SharePoint e planilhas</p>', '<p>ERP (SAP), SQL and Oracle databases, APIs, SharePoint and spreadsheets</p>'],
  ['<p>Ingestão bruta, histórico e rastreabilidade</p>', '<p>Raw ingestion, history and lineage</p>'],
  ['<p>Limpeza, padronização e regras de qualidade</p>', '<p>Cleansing, standardization and data quality rules</p>'],
  ['<p>Fatos e dimensões em star schema</p>', '<p>Facts and dimensions in a star schema</p>'],
  ['<h3>Modelo semântico</h3>', '<h3>Semantic model</h3>'],
  ['<p>Medidas DAX, RLS, refresh incremental e metadados para IA</p>', '<p>DAX measures, RLS, incremental refresh and AI metadata</p>'],
  ['<h3>Consumo</h3>', '<h3>Consumption</h3>'],
  ['<p>Power BI, Copilot, agentes de IA e aplicações</p>', '<p>Power BI, Copilot, AI agents and apps</p>'],
  ['Git, Azure DevOps e deployment pipelines', 'Git, Azure DevOps and deployment pipelines'],

  // Portfólio
  ['title="Dashboard de Performance Comercial e Operacional"', 'title="Sales and Operations Performance Dashboard"'],
  // Projetos em destaque
  ['<h6>Dashboards </h6>', '<h6>Dashboards</h6>'],
  ['<h2 class="reveal">Cases de modelagem <br> e storytelling</h2>', '<h2 class="reveal">Data modeling <br> and storytelling cases</h2>'],
  ['Case completo · Comercial, logística e atendimento</span>', 'Full case · Sales, logistics and customer service</span>'],
  ['<h3>Dashboard de Performance Comercial e Operacional</h3>', '<h3>Sales and Operations Performance Dashboard</h3>'],
  ['<p>Quatro páginas (Executiva, Comercial, Logística e Atendimento) que respondem como o negócio está indo, onde a receita é gerada e perdida e o que a liderança deve priorizar.</p>',
   '<p>Four pages (Executive, Sales, Logistics and Customer Service) that answer how the business is doing, where revenue is made and lost and what leadership should prioritize.</p>'],
  ['<i class="fa-solid fa-triangle-exclamation"></i> Problema</h4>', '<i class="fa-solid fa-triangle-exclamation"></i> Problem</h4>'],
  ['<i class="fa-solid fa-diagram-project"></i> Solução</h4>', '<i class="fa-solid fa-diagram-project"></i> Solution</h4>'],
  ['<i class="fa-solid fa-chart-line"></i> Resultado</h4>', '<i class="fa-solid fa-chart-line"></i> Result</h4>'],
  ['<p>Dados de pedidos, itens, entregas, clientes e atendimento espalhados em sistemas diferentes, com datas em formatos mistos, pedidos duplicados e textos fora de padrão. A liderança não via receita, cancelamentos, atrasos e ocorrências em um só lugar e desconfiava dos números.</p>',
   '<p>Order, item, delivery, customer and service data spread across different systems, with mixed date formats, duplicated orders and inconsistent text. Leadership could not see revenue, cancellations, delays and service tickets in one place and did not trust the numbers.</p>'],
  ['<p>ETL em Power Query com funções próprias para datas, textos e estados, deduplicação e um status de qualidade em cada tabela. Star schema com 4 fatos e 5 dimensões e medidas DAX com comparação com o ano anterior, curva ABC, projeção, indicadores dinâmicos e um texto que aponta a prioridade do período.</p>',
   '<p>Power Query ETL with custom functions for dates, text and states, deduplication and a data quality status on every table. A star schema with 4 facts and 5 dimensions and DAX measures with year-over-year comparison, ABC curve, forecast, dynamic indicators and a text that points out the priority for the period.</p>'],
  ['<p>Em segundos, a liderança vê onde a receita é perdida (cancelamento, devolução ou desconto), quais transportadoras e regiões atrasam e quais ocorrências são críticas, com uma sugestão de ação gerada pelo próprio dashboard. O projeto tem documentação técnica e de negócio completas.</p>',
   '<p>In seconds, leadership sees where revenue is lost (cancellation, return or discount), which carriers and regions are late and which tickets are critical, with a suggested action generated by the dashboard itself. The project comes with full technical and business documentation.</p>'],

  // Do dashboard à operação: NC Ocorrências (Power Platform)
  ['<i class="fa-solid fa-arrow-down"></i> Do dashboard à operação</div>', '<i class="fa-solid fa-arrow-down"></i> From dashboard to operations</div>'],
  ['Power Platform · Apps de negócio</span>', 'Power Platform · Business apps</span>'],
  ['<h3>NC Ocorrências: onde cada ocorrência é aberta, tratada e respondida</h3>', '<h3>NC Ocorrências: where every delivery issue is logged, handled and answered</h3>'],
  ['<p>O dashboard acima mostra que mais de 40% dos pedidos do Grupo NC atrasam. Este projeto leva o insight para a operação: o motorista abre a ocorrência pelo celular, a central trata com prazo e responsável, e o Power Automate calcula o SLA e devolve o protocolo.</p>',
   '<p>The dashboard above shows that more than 40% of Grupo NC orders are late. This project takes that insight into operations: drivers log the issue on their phone, the service desk handles it with a deadline and an owner, and Power Automate calculates the SLA and returns the ticket number.</p>'],
  ['alt="App de campo NC Campo no celular e painel da central NC Central"', 'alt="NC Campo field app on a phone and the NC Central service desk dashboard"'],
  ['<i class="fa-solid fa-list-check"></i> Passo a passo</a>', '<i class="fa-solid fa-list-check"></i> Step by step (PT)</a>'],
  ['<li>Qualidade de dados</li>', '<li>Data quality</li>'],
  ['alt="Capa do dashboard comercial da Vertex Tennis"', 'alt="Cover of the Vertex Tennis sales dashboard"'],
  ['Dashboard · Analytics comercial</span>', 'Dashboard · Sales analytics</span>'],
  ['Dashboard · Vendas e clientes</span>', 'Dashboard · Sales and customers</span>'],
  ['<li>Comparação de períodos</li>', '<li>Period comparison</li>'],
  ['<li>Churn e retenção</li>', '<li>Churn and retention</li>'],
  ['<h3>Performance comercial da Vertex Tennis</h3>', '<h3>Vertex Tennis sales performance</h3>'],
  ['<p>Faturamento, custo e margem por categoria, segmento, região e estado, com comparação entre períodos e projeção de 12 meses.</p>',
   '<p>Revenue, cost and margin by category, segment, region and state, with period comparisons and a 12-month forecast.</p>'],
  ['alt="Página de clientes do dashboard de vendas X Fashion"', 'alt="Customers page of the X Fashion sales dashboard"'],
  ['<h3>Dashboard de Vendas da X Fashion</h3>', '<h3>X Fashion sales dashboard</h3>'],
  ['<p>Vendas, clientes e produtos com churn, retenção, aquisição, painel de vendedores e forecasting.</p>',
   '<p>Sales, customers and products with churn, retention, acquisition, a sales rep panel and forecasting.</p>'],
  ['</i> Ver dashboard</a>', '</i> View dashboard</a>'],
  ['<p><strong>Problema:</strong> ocorrências de entrega chegavam por e-mail, planilha e WhatsApp, sem prazo, responsável nem histórico, e ninguém sabia quais iam estourar o SLA.</p>',
   '<p><strong>Problem:</strong> delivery issues arrived by email, spreadsheet and WhatsApp, with no deadline, owner or history, and nobody knew which ones would breach the SLA.</p>'],
  ['<p><strong>Solução:</strong> canvas app de celular com leitura do código de barras, foto e localização; app model-driven com fila, painel e fluxo de processo; Dataverse com perfis de segurança; e fluxos que calculam prazo e prioridade e devolvem o protocolo.</p>',
   '<p><strong>Solution:</strong> a mobile canvas app with barcode scanning, photo and location; a model-driven app with queue, dashboard and business process flow; Dataverse with security roles; and flows that calculate deadline and priority and return the ticket number.</p>'],
  ['<p><strong>Resultado:</strong> o motorista recebe o protocolo na hora, e a ocorrência entra na fila da central com prazo, prioridade, cliente e transportadora calculados automaticamente.</p>',
   '<p><strong>Result:</strong> the driver gets the ticket number on the spot, and the issue lands in the service desk queue with deadline, priority, customer and carrier filled in automatically.</p>'],

  ['Ver no GitHub', 'View on GitHub'],
  ['>Abrir em tela cheia <i', '>Open full screen <i'],

  // Cases
  ['<h6>Estudos de caso</h6>', '<h6>Case studies</h6>'],
  ['<h2>Problemas que transformo em solução</h2>', '<h2>Problems I turn into solutions</h2>'],
  ['<p>Alguns exemplos de entregas que conectam análise, operação e estratégia para gerar clareza na tomada de decisão.</p>',
   '<p>A few examples of work that connects analytics, operations and strategy to bring clarity to decisions.</p>'],
  ["<span>Performance</span>", "<span>Performance</span>"],
  ["<h3>Modelos e atualizações mais rápidos</h3>", "<h3>Faster models and refreshes</h3>"],
  ["<p><strong>Problema:</strong> modelos que cresceram sem cuidado em clientes de educação, atacarejo e facilities, com atualizações de horas e dados atrasados no início do dia.</p>", "<p><strong>Problem:</strong> models that grew without care at clients in education, wholesale grocery and facilities, with hours-long refreshes and late data at the start of the day.</p>"],
  ["<p><strong>Solução:</strong> reescrita da lógica DAX, remodelagem das tabelas, remoção de colunas sem uso e refresh incremental.</p>", "<p><strong>Solution:</strong> rewrote the DAX logic, remodeled tables, removed unused columns and implemented incremental refresh.</p>"],
  ["<p><strong>Resultado:</strong> refresh de 3 horas para 15 minutos, e outros modelos de 1 hora para 5 minutos, com os mesmos números.</p>", "<p><strong>Result:</strong> refresh from 3 hours to 15 minutes, and other models from 1 hour to 5 minutes, with the same numbers.</p>"],
  ["<span>Migração</span>", "<span>Migration</span>"],
  ["<h3>Excel, Tableau e Looker para Power BI e Fabric</h3>", "<h3>Excel, Tableau and Looker to Power BI and Fabric</h3>"],
  ["<p class=\"case-metric\">+30 relatórios</p>", "<p class=\"case-metric\">30+ reports</p>"],
  ["<p><strong>Problema:</strong> relatórios espalhados em ferramentas diferentes, cada um com sua lógica e números que não batiam.</p>", "<p><strong>Problem:</strong> reports spread across different tools, each with its own logic and numbers that didn't match.</p>"],
  ["<p><strong>Solução:</strong> inventário e priorização por uso, padrão de modelo e layout e validação lado a lado com a ferramenta antiga.</p>", "<p><strong>Solution:</strong> inventory and prioritization by usage, a model and layout standard and side-by-side validation against the old tool.</p>"],
  ["<p><strong>Resultado:</strong> mais de 30 relatórios migrados, com os números validados, e mais de 5 áreas usando uma fonte única.</p>", "<p><strong>Result:</strong> 30+ reports migrated with validated numbers, and 5+ departments using a single source.</p>"],
  ["<span>Automação</span>", "<span>Automation</span>"],
  ["<h3>Entregas automatizadas com IA</h3>", "<h3>AI-automated delivery</h3>"],
  ["<p class=\"case-metric\">3 dias → 20 min</p>", "<p class=\"case-metric\">3 days → 20 min</p>"],
  ["<p><strong>Problema:</strong> relatórios montados à mão para cada cliente e rotinas que consumiam horas de trabalho manual.</p>", "<p><strong>Problem:</strong> reports built by hand for every client and routines that consumed hours of manual work.</p>"],
  ["<p><strong>Solução:</strong> framework com IA que lê as fontes, gera uma configuração revisada e monta o projeto Power BI completo, com validação automática.</p>", "<p><strong>Solution:</strong> an AI-powered framework that reads the sources, generates a reviewed configuration and builds the full Power BI project, with automated validation.</p>"],
  ["<p><strong>Resultado:</strong> entrega de relatórios de pesquisa de 3 dias para 20 minutos, e outras rotinas de 4 horas para 5 minutos.</p>", "<p><strong>Result:</strong> survey report delivery from 3 days to 20 minutes, and other routines from 4 hours to 5 minutes.</p>"],

  // Reconhecimento
  ['<h6>Reconhecimento</h6>', '<h6>Recognition</h6>'],
  ['<h3>Bicampeão do desafio de Power BI da Xperiun</h3>', '<h3>Two-time winner of the Xperiun Power BI challenge</h3>'],
  ['<p>Duas vitórias no desafio de dashboards da Xperiun. A primeira edição reuniu mais de 92 analistas de dados, com um caso sobre acidentes rodoviários.</p>',
   '<p>Two wins in the Xperiun dashboard challenge. The first edition brought together 92+ data analysts around a road accidents case.</p>'],
  ['<p>"Daniel possui uma capacidade notável de analisar dados, combinada com um talento natural para design e storytelling."</p>',
   '<p>"Daniel has a remarkable ability to analyze data, combined with a natural talent for design and storytelling." <em>(translated)</em></p>'],
  ['<span>Fundador da Xperiun · Microsoft MVP</span>', '<span>Founder of Xperiun · Microsoft MVP</span>'],

  // Skills
  ['<h2>Competências</h2>', '<h2>Skills</h2>'],
  ['Atuação sênior do requisito de negócio à análise e ao modelo em produção, com padrão de engenharia, performance e governança.',
   'Senior-level work from business requirements to analysis and models in production, with engineering standards, performance and governance.'],
  ['<span>Modelagem</span>', '<span>Modeling</span>'],
  ['<p>Modelagem dimensional (Kimball), star schema, snowflake e modelos semânticos corporativos.</p>', '<p>Dimensional modeling (Kimball), star and snowflake schemas and enterprise semantic models.</p>'],
  ['<p>Lakehouse, Warehouse, Medallion, Data Pipelines, Dataflow Gen2, Copy Job, notebooks PySpark e Delta Lake.</p>', '<p>Lakehouse, Warehouse, Medallion, Data Pipelines, Dataflow Gen2, Copy Job, PySpark notebooks and Delta Lake.</p>'],
  ['<p>DAX avançado, Power Query (M), Paginated Reports, assinaturas, apps, RLS, REST API, HTML/SVG e DAX Studio.</p>', '<p>Advanced DAX, Power Query (M), Paginated Reports, subscriptions, apps, RLS, REST API, HTML/SVG and DAX Studio.</p>'],
  ['<p>SQL avançado, SAP, SQL Server, Oracle, APIs, Python (Pandas) e dbt para integrar e preparar dados.</p>', '<p>Advanced SQL, SAP, SQL Server, Oracle, APIs, Python (Pandas) and dbt to integrate and prepare data.</p>'],
  ['<span>IA & Automação</span>', '<span>AI & Automation</span>'],
  ['<p>Copilot, Copilot Studio, agentes com RAG, Azure OpenAI, Power Apps, Power Automate e n8n.</p>', '<p>Copilot, Copilot Studio, RAG agents, Azure OpenAI, Power Apps, Power Automate and n8n.</p>'],
  ['<span>DevOps & Governança</span>', '<span>DevOps & Governance</span>'],
  ['<p>PBIP, TMDL, Git, Azure DevOps, deployment pipelines, CI/CD, documentação e boas práticas (BPA).</p>', '<p>PBIP, TMDL, Git, Azure DevOps, deployment pipelines, CI/CD, documentation and best practices (BPA).</p>'],

  // CTA e contato
  ['<span>Vamos conversar?</span>', '<span>Let\'s talk</span>'],
  ['<h2>Precisa transformar dados em decisões com BI, modelagem ou IA?</h2>', '<h2>Need to turn data into decisions with BI, modeling or AI?</h2>'],
  ['<p>Atuo em projetos remotos de BI e análise de dados, modelagem, engenharia de dados e IA no ecossistema Microsoft, com times de negócio e de tecnologia.</p>',
   '<p>I work on remote projects in BI and data analytics, data modeling, data engineering and AI on the Microsoft stack, alongside business and technology teams.</p>'],
  ['<a class="primary-action" href="https://api.whatsapp.com/send?phone=5531999074252" target="_blank">Chamar no WhatsApp</a>',
   '<a class="primary-action" href="mailto:danielresendk@gmail.com">Email me</a>'],
  ['>Conectar no LinkedIn</a>', '>Connect on LinkedIn</a>'],
  ['<h6>Contato </h6>', '<h6>Contact</h6>'],
  ['<h2 class="reveal">Entre em Contato</h2>', '<h2 class="reveal">Get in touch</h2>'],
  ['aria-label="Abrir LinkedIn"', 'aria-label="Open LinkedIn"'],
  ['aria-label="Abrir WhatsApp"', 'aria-label="Open WhatsApp"'],
  ['aria-label="Enviar e-mail"', 'aria-label="Send email"'],
  ['<h6>E-mail</h6>', '<h6>Email</h6>'],
  ['>(31) 99907-4252</a>', '>+55 31 99907-4252</a>'],
  ['<p>© 2026 - Desenvolvido por', '<p>© 2026 - Built by'],
  // Na versão em inglês o botão flutuante vira e-mail (WhatsApp é pouco usado por recrutadores de fora)
  ['<a class="whatsapp-float" href="https://api.whatsapp.com/send?phone=5531999074252" target="_blank" aria-label="Chamar Daniel Resende no WhatsApp">\n        <i class="fa-brands fa-whatsapp"></i>',
   '<a class="whatsapp-float email-float" href="mailto:danielresendk@gmail.com" aria-label="Email Daniel Resende">\n        <i class="fa-regular fa-envelope"></i>'],

  // Prévia do link (Open Graph)
  ['<meta property="og:locale" content="pt_BR">', '<meta property="og:locale" content="en_US">'],
  ['<meta property="og:url" content="https://danielresende23.github.io/Portfolio/">', '<meta property="og:url" content="https://danielresende23.github.io/Portfolio/en.html">'],
  ['<meta property="og:description" content="Do dado bruto ao dashboard: Power BI, modelagem de dados, Microsoft Fabric, Databricks e IA no ecossistema Microsoft.">',
   '<meta property="og:description" content="From raw data to dashboard: Power BI, data modeling, Microsoft Fabric, Databricks and AI on the Microsoft stack.">'],
  ['Imagens/og-daniel-resende.png"', 'Imagens/og-daniel-resende-en.png"'],
];

const faltando = [];
for (const [pt, en] of pares) {
  // Aceita o par com quebra de linha LF ou CRLF (o index.html pode vir com CRLF no Windows)
  const ptCrlf = pt.replace(/\n/g, '\r\n');
  const alvo = html.includes(pt) ? pt : (html.includes(ptCrlf) ? ptCrlf : null);
  if (!alvo) { faltando.push(pt.slice(0, 80)); continue; }
  html = html.split(alvo).join(alvo === pt ? en : en.replace(/\n/g, '\r\n'));
}
fs.writeFileSync(path.join(dir, 'en.html'), html, 'utf8');

// Sobras: linhas com acentuação típica de PT fora de <script>
const sobras = html.split('\n').map((l, i) => [i + 1, l.trim()])
  .filter(([, l]) => /[ãõçáéíóúâêô]/i.test(l));
console.log('Não encontrados:', faltando.length ? '\n  ' + faltando.join('\n  ') : 'nenhum');
console.log('Linhas com acento no en.html:', sobras.length ? '\n  ' + sobras.map(([n, l]) => n + ': ' + l.slice(0, 110)).join('\n  ') : 'nenhuma');
