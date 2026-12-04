// Troca a seção "Projetos" do index.html pela versão gerada em projetos-data.js (opção A).
// Uso: node aplicar-projetos.js <pasta do site>
const fs = require('fs');
const path = require('path');
const { render } = require('./projetos-data');
const f = path.join(process.argv[2], 'index.html');
let html = fs.readFileSync(f, 'utf8');
const ini = html.indexOf('<section class="portfolio" id="portfolio">');
const fim = html.indexOf('<section class="portfolio dashboards" id="dashboards">');
if (ini < 0 || fim < 0) throw new Error('marcadores não encontrados');
html = html.slice(0, ini) + render('pt') + '        ' + html.slice(fim);
fs.writeFileSync(f, html, 'utf8');
console.log('seção de projetos aplicada');
