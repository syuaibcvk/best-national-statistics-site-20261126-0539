// main.js — hash router and the interactive controls (province table,
// data explorer). Pages themselves are rendered by views.js.

import { SERIES, PROVINCES } from './data.js';
import { lineChart } from './charts.js';
import {
  renderOverview, renderPopulation, renderEconomy, renderSociety,
  renderRegions, renderExplorer, renderAbout, provinceRows,
} from './views.js';

const ROUTES = {
  '': ['overview', renderOverview],
  '/': ['overview', renderOverview],
  '/population': ['population', renderPopulation],
  '/economy': ['economy', renderEconomy],
  '/society': ['society', renderSociety],
  '/regions': ['regions', renderRegions],
  '/explorer': ['explorer', renderExplorer],
  '/about': ['about', renderAbout],
};

function markActiveNav(name) {
  document.querySelectorAll('[data-nav]').forEach((link) => {
    link.classList.toggle('active', link.dataset.nav === name);
  });
}

function wireRegions() {
  const search = document.getElementById('prov-search');
  const body = document.getElementById('prov-body');
  if (!search || !body) return;
  let rows = [...PROVINCES];
  let sortKey = null;
  let sortDir = 1;
  const draw = () => {
    const q = search.value.trim().toLowerCase();
    const visible = rows.filter((p) => !q || `${p.name} ${p.capital}`.toLowerCase().includes(q));
    body.innerHTML = visible.length
      ? provinceRows(visible)
      : '<tr><td colspan="4">No province matches that search.</td></tr>';
  };
  search.addEventListener('input', draw);
  document.querySelectorAll('#prov-table th.sortable').forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      sortDir = sortKey === key ? -sortDir : 1;
      sortKey = key;
      rows.sort((a, b) => {
        const cmp = typeof a[key] === 'number' ? a[key] - b[key] : String(a[key]).localeCompare(String(b[key]));
        return cmp * sortDir;
      });
      draw();
    });
  });
}

function explorerState() {
  const key = document.getElementById('ex-indicator').value;
  const from = Number(document.getElementById('ex-from').value);
  const to = Number(document.getElementById('ex-to').value);
  const series = SERIES[key];
  const points = series.points.filter(([year]) => year >= Math.min(from, to) && year <= Math.max(from, to));
  return { key, series, points };
}

function drawExplorer() {
  const fromEl = document.getElementById('ex-from');
  const toEl = document.getElementById('ex-to');
  if (Number(fromEl.value) > Number(toEl.value)) {
    if (document.activeElement === fromEl) toEl.value = fromEl.value;
    else fromEl.value = toEl.value;
  }
  const { series, points } = explorerState();
  document.getElementById('ex-from-val').textContent = document.getElementById('ex-from').value;
  document.getElementById('ex-to-val').textContent = document.getElementById('ex-to').value;
  document.getElementById('ex-title').textContent = series.title;
  document.getElementById('ex-unit').textContent = series.unit;
  document.getElementById('ex-source').textContent = `Source: ${series.source}`;
  document.getElementById('ex-col').textContent = series.unit;
  document.getElementById('ex-chart').innerHTML = points.length > 1
    ? lineChart(points, { decimals: series.decimals, label: series.title })
    : '<p>Select at least two years to draw the chart.</p>';
  document.getElementById('ex-body').innerHTML = points.map((p, i) => {
    const prev = i > 0 ? points[i - 1][1] : null;
    const change = prev === null ? '—' : (p[1] - prev >= 0 ? '+' : '') + (p[1] - prev).toFixed(series.decimals);
    return `<tr><td>${p[0]}</td><td>${p[1].toFixed(series.decimals)}</td><td>${change}</td></tr>`;
  }).join('');
}

function downloadExplorerCsv() {
  const { key, series, points } = explorerState();
  const lines = [`# ${series.title} (${series.unit})`, `# Source: ${series.source}`, 'year,value'];
  for (const p of points) lines.push(`${p[0]},${p[1]}`);
  const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `arus-data-${key}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function wireExplorer() {
  if (!document.getElementById('ex-indicator')) return;
  for (const id of ['ex-indicator', 'ex-from', 'ex-to']) {
    document.getElementById(id).addEventListener('input', drawExplorer);
  }
  document.getElementById('ex-download').addEventListener('click', downloadExplorerCsv);
  drawExplorer();
}

function renderRoute() {
  const path = location.hash.replace(/^#/, '') || '/';
  const [navName, render] = ROUTES[path] ?? ROUTES['/'];
  document.getElementById('app').innerHTML = render();
  markActiveNav(navName);
  window.scrollTo(0, 0);
  wireRegions();
  wireExplorer();
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
