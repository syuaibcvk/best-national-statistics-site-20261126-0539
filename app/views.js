// views.js — one renderer per page. Each returns the page's HTML string;
// interactive wiring lives in main.js.

import { HEADLINE, SERIES, PYRAMID, SECTORS, PROVINCES, SOCIETY, RELEASES, GLOSSARY } from './data.js';
import { lineChart, barChart, shareBars, pyramidChart } from './charts.js';

function kpiCard(item) {
  return `<div class="kpi ${item.tone ?? ''}">
    <div class="kpi-label">${item.label}</div>
    <div class="kpi-value">${item.value}</div>
    <div class="kpi-note">${item.note}</div>
    <div class="kpi-src">Source: ${item.source}</div>
  </div>`;
}

function chartCard(title, sub, chart, source, wide = false) {
  return `<section class="card${wide ? ' wide' : ''}">
    <h3>${title}</h3><p class="card-sub">${sub}</p>${chart}
    <p class="src">Source: ${source}</p>
  </section>`;
}

function seriesChart(key, kind = 'line') {
  const s = SERIES[key];
  const opts = { decimals: s.decimals, label: s.title };
  return kind === 'bar' ? barChart(s.points, opts) : lineChart(s.points, opts);
}

export function renderOverview() {
  const topics = [
    ['#/population', 'Population', '283.5M people, age structure and growth', '283.5 million'],
    ['#/economy', 'Economy', 'Growth, prices, jobs and sectors', '5.03% growth in 2024'],
    ['#/society', 'Society', 'Health, education and living standards', 'HDI 75.0'],
    ['#/regions', 'Regions', '38 provinces, from West Java to Papua', '50.4M in West Java'],
  ];
  return `
  <section class="hero">
    <h1>Indonesia, counted.</h1>
    <p>The national statistics a visitor needs — population, economy, society and regions — each figure with its source and year, in charts you can explore and download.</p>
    <div class="hero-cta">
      <a class="btn" href="#/explorer">Explore the data</a>
      <a class="btn ghost" href="#/about">How these numbers are made</a>
    </div>
  </section>
  <h2 class="section-title">Headline indicators</h2>
  <p class="section-lede">The eight numbers that describe the country at a glance, from the latest official releases.</p>
  <div class="kpi-grid">${HEADLINE.map(kpiCard).join('')}</div>
  <h2 class="section-title">Explore by topic</h2>
  <p class="section-lede">Each topic page carries its charts, tables and sources.</p>
  <div class="topic-grid">
    ${topics.map(([href, name, desc, figure]) => `<a class="topic" href="${href}"><h3>${name}</h3><p>${desc}</p><div class="topic-figure">${figure}</div></a>`).join('')}
  </div>
  <h2 class="section-title">The decade in two charts</h2>
  <div class="card-grid">
    ${chartCard('Population keeps growing', 'Million people, 2015–2024', seriesChart('population'), SERIES.population.source)}
    ${chartCard('Growth bounced back after 2020', 'Real GDP growth, % per year', seriesChart('growth', 'bar'), SERIES.growth.source)}
  </div>
  <div class="callout"><strong>Reading these figures:</strong> every number on this site names its source and reference year. “BPS” is Badan Pusat Statistik, the national statistics office. Start with <a href="#/about">Sources &amp; Methods</a> for definitions and the release calendar.</div>`;
}

export function renderPopulation() {
  const pyramid = pyramidChart(PYRAMID);
  return `
  <h2 class="section-title">Population</h2>
  <p class="section-lede">Indonesia counted 270.2 million people in the 2020 census and is projected at 283.5 million in mid-2024 — the fourth-largest population in the world, spread over 38 provinces and some 17,500 islands.</p>
  <div class="kpi-grid">
    ${kpiCard({ label: 'Population 2024', value: '283.5 million', note: 'Up 4.8 million on 2023', source: 'BPS projection, mid-2024', tone: '' })}
    ${kpiCard({ label: 'Census count 2020', value: '270.2 million', note: 'The last full census', source: 'BPS Population Census 2020', tone: 'amber' })}
    ${kpiCard({ label: 'Working age (15–64)', value: '≈69%', note: 'The demographic-dividend window', source: 'BPS projection, 2024', tone: '' })}
    ${kpiCard({ label: 'Population density', value: '149 / km²', note: 'From 1,670 in Jakarta to under 10 in Papua', source: 'BPS, 2024 (land area 1.90M km²)', tone: 'amber' })}
  </div>
  <div class="card-grid" style="margin-top:14px">
    ${chartCard('Population, 2015–2024', 'Million people; 2020 is the census count', seriesChart('population'), SERIES.population.source)}
    ${chartCard('Age structure, 2024', 'Share of total population by age group and sex', pyramid, 'BPS population projection, 2024 (rounded)')}
  </div>
  <div class="callout"><strong>Why it matters:</strong> with about 69% of Indonesians of working age and the median age near 30, the country is inside its demographic-dividend window — many workers supporting relatively few dependants. The pyramid shows that window narrowing as the large young cohorts age.</div>`;
}

export function renderEconomy() {
  return `
  <h2 class="section-title">Economy</h2>
  <p class="section-lede">Southeast Asia’s largest economy grew 5.03% in 2024 to US$1.40 trillion, with inflation at a two-decade low and unemployment back below its pre-pandemic level.</p>
  <div class="kpi-grid">
    ${kpiCard({ label: 'GDP 2024', value: 'US$1.40 trillion', note: '16th largest economy worldwide', source: 'World Bank, 2024', tone: '' })}
    ${kpiCard({ label: 'Growth 2024', value: '5.03%', note: 'Third straight year near 5%', source: 'BPS national accounts, 2024', tone: 'amber' })}
    ${kpiCard({ label: 'Inflation, Dec 2024', value: '1.57%', note: 'Lowest year-end rate since 2000', source: 'BPS CPI, 2024', tone: '' })}
    ${kpiCard({ label: 'Unemployment, Aug 2024', value: '4.91%', note: '7.5 million people without work', source: 'BPS Sakernas, 2024', tone: 'amber' })}
  </div>
  <div class="card-grid" style="margin-top:14px">
    ${chartCard('Real GDP growth', '% per year; 2020 is the pandemic contraction', seriesChart('growth', 'bar'), SERIES.growth.source)}
    ${chartCard('Inflation', 'December year-on-year, %', seriesChart('inflation'), SERIES.inflation.source)}
    ${chartCard('Unemployment', 'Open unemployment rate, August, % of labour force', seriesChart('unemployment'), SERIES.unemployment.source)}
    ${chartCard('Poverty rate', 'Share below the poverty line, September, %', seriesChart('poverty'), SERIES.poverty.source)}
  </div>
  <h2 class="section-title">What the economy produces</h2>
  <p class="section-lede">Share of GDP by sector, 2024. Manufacturing and trade lead; agriculture still employs about three in ten workers while producing an eighth of output.</p>
  <div class="card-grid">${chartCard('GDP by sector, 2024', 'Share of total GDP, %', shareBars(SECTORS, { label: 'GDP share by sector' }), 'BPS national accounts, 2024 (rounded)', true)}</div>`;
}

export function renderSociety() {
  return `
  <h2 class="section-title">Society</h2>
  <p class="section-lede">Health, education and living standards: Indonesians live longer, stay in school longer, and are more connected than a decade ago — while child stunting remains the stubborn challenge.</p>
  <div class="kpi-grid">${SOCIETY.map(kpiCard).join('')}</div>
  <div class="card-grid" style="margin-top:14px">
    ${chartCard('Human Development Index', '0–100 scale; 70+ is “high” development', seriesChart('hdi'), SERIES.hdi.source)}
    ${chartCard('Poverty rate', 'Share below the poverty line, September, %', seriesChart('poverty'), SERIES.poverty.source)}
  </div>
  <div class="callout"><strong>The stunting story:</strong> 21.5% of children under five were stunted in 2023 (Ministry of Health, SKI survey), down from 30.8% in 2018. The national target is 14%. Stunting — height far below the WHO median for age — tracks nutrition and sanitation, and it is the single most watched social indicator in the country.</div>`;
}

export function provinceRows(rows) {
  return rows.map((p) => `<tr><td>${p.name}</td><td>${p.capital}</td><td>${p.pop.toFixed(2)}</td><td>${p.poverty.toFixed(1)}%</td></tr>`).join('');
}

export function renderRegions() {
  return `
  <h2 class="section-title">Regions</h2>
  <p class="section-lede">Indonesia has 38 provinces. Java holds well over half the population; the twelve largest provinces below are home to over 210 million people. Search, or click a column heading to sort.</p>
  <div class="controls">
    <div class="control"><label for="prov-search">Search provinces</label>
    <input type="search" id="prov-search" placeholder="e.g. Java, Sumatra, Makassar"></div>
  </div>
  <div class="card"><div class="table-wrap">
    <table class="data" id="prov-table">
      <thead><tr>
        <th class="sortable" data-sort="name">Province ↕</th>
        <th class="sortable" data-sort="capital">Capital ↕</th>
        <th class="sortable" data-sort="pop">Population 2024 (million) ↕</th>
        <th class="sortable" data-sort="poverty">Poverty rate ↕</th>
      </tr></thead>
      <tbody id="prov-body">${provinceRows(PROVINCES)}</tbody>
    </table>
  </div>
  <p class="src">Source: BPS provincial population projections and poverty release, 2024 (rounded). Poverty is the September 2024 rate.</p></div>
  <div class="callout"><strong>Reading the table:</strong> Jakarta pairs the country’s densest population with its lowest poverty rate (4.1%), while Lampung and Yogyakarta — a small, education-rich province — sit above 10%. Provincial poverty tracks rural share and farm incomes more than population size.</div>`;
}

export function renderExplorer() {
  const options = Object.entries(SERIES)
    .map(([key, s]) => `<option value="${key}">${s.title}</option>`).join('');
  return `
  <h2 class="section-title">Data Explorer</h2>
  <p class="section-lede">Pick an indicator, narrow the years, and download exactly what you see as CSV. Every series names its source.</p>
  <div class="controls">
    <div class="control"><label for="ex-indicator">Indicator</label>
      <select id="ex-indicator">${options}</select></div>
    <div class="control"><label for="ex-from">From year: <span class="range-val" id="ex-from-val">2015</span></label>
      <input type="range" id="ex-from" min="2015" max="2024" step="1" value="2015"></div>
    <div class="control"><label for="ex-to">To year: <span class="range-val" id="ex-to-val">2024</span></label>
      <input type="range" id="ex-to" min="2015" max="2024" step="1" value="2024"></div>
    <div class="control"><button class="btn plain" id="ex-download" type="button">Download CSV</button></div>
  </div>
  <div class="card-grid">
    <section class="card wide"><h3 id="ex-title"></h3><p class="card-sub" id="ex-unit"></p>
      <div id="ex-chart"></div><p class="src" id="ex-source"></p></section>
  </div>
  <div class="card" style="margin-top:14px"><div class="table-wrap">
    <table class="data"><thead><tr><th>Year</th><th id="ex-col">Value</th><th>Change on previous year</th></tr></thead>
    <tbody id="ex-body"></tbody></table>
  </div></div>`;
}

export function renderAbout() {
  return `
  <h2 class="section-title">Sources &amp; Methods</h2>
  <p class="section-lede">Arus Data republishes official statistics in plain language. Nothing here is estimated by us: each figure is rounded from the release named beside it, and the official release prevails if they ever differ.</p>
  <div class="card-grid">
    <section class="card"><h3>Where the numbers come from</h3>
      <p class="card-sub">The sources behind every page</p>
      <ul>
        <li><strong>BPS</strong> (Badan Pusat Statistik) — population, national accounts, prices, labour, poverty, HDI.</li>
        <li><strong>World Bank</strong> — GDP in US dollars and per-capita income.</li>
        <li><strong>Ministry of Health</strong> — the SKI health survey (stunting).</li>
        <li><strong>APJII</strong> — the annual internet-user survey.</li>
      </ul>
    </section>
    <section class="card"><h3>Release calendar</h3>
      <p class="card-sub">When to expect fresh figures</p>
      <ul class="release-list">
        ${RELEASES.map(([when, what]) => `<li><span class="release-when">${when}</span><span>${what}</span></li>`).join('')}
      </ul>
    </section>
  </div>
  <h2 class="section-title">Definitions</h2>
  <div class="card"><dl class="glossary">
    ${GLOSSARY.map(([term, def]) => `<dt>${term}</dt><dd>${def}</dd>`).join('')}
  </dl></div>
  <div class="callout"><strong>Using these figures:</strong> cite the source named on the page (for example, “BPS Sakernas, August 2024”), not this site. For research, download the series from the <a href="#/explorer">Data Explorer</a> and check it against the official release.</div>`;
}
