// charts.js — small SVG chart builders. No library: each function takes
// plain data and returns an SVG string sized by its viewBox.

const TEAL = '#0b5563';
const AMBER = '#e8a13a';
const GRID = '#e3ded2';
const AXIS = '#8a9aa0';

function esc(text) {
  return String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

function scale(min, max, lo, hi) {
  const span = max - min || 1;
  return (v) => lo + ((v - min) / span) * (hi - lo);
}

// Line chart for a [year, value] series. Options: {decimals, color, zero}.
export function lineChart(points, opts = {}) {
  const W = 640, H = 300, L = 52, R = 14, T = 16, B = 34;
  const values = points.map((p) => p[1]);
  let min = Math.min(...values), max = Math.max(...values);
  if (opts.zero) min = Math.min(min, 0);
  const pad = (max - min) * 0.12 || 1;
  min -= pad; max += pad;
  const x = scale(points[0][0], points[points.length - 1][0], L, W - R);
  const y = scale(min, max, H - B, T);
  const dec = opts.decimals ?? 1;
  const color = opts.color ?? TEAL;
  let out = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label ?? 'Line chart')}">`;
  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) * i) / 4;
    out += `<line x1="${L}" y1="${y(v).toFixed(1)}" x2="${W - R}" y2="${y(v).toFixed(1)}" stroke="${GRID}"/>`;
    out += `<text x="${L - 6}" y="${(y(v) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="${AXIS}">${v.toFixed(dec)}</text>`;
  }
  if (min < 0 && max > 0) out += `<line x1="${L}" y1="${y(0).toFixed(1)}" x2="${W - R}" y2="${y(0).toFixed(1)}" stroke="${AXIS}" stroke-dasharray="4 3"/>`;
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join(' ');
  out += `<path d="${path}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>`;
  for (const p of points) {
    out += `<circle cx="${x(p[0]).toFixed(1)}" cy="${y(p[1]).toFixed(1)}" r="3.5" fill="${color}"><title>${p[0]}: ${p[1].toFixed(dec)}</title></circle>`;
  }
  const step = Math.ceil(points.length / 6);
  points.forEach((p, i) => {
    if (i % step === 0 || i === points.length - 1) {
      out += `<text x="${x(p[0]).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="${AXIS}">${p[0]}</text>`;
    }
  });
  const last = points[points.length - 1];
  out += `<text x="${(x(last[0]) - 4).toFixed(1)}" y="${(y(last[1]) - 10).toFixed(1)}" text-anchor="end" font-size="15" font-weight="700" fill="${color}">${last[1].toFixed(dec)}</text>`;
  return out + '</svg>';
}

// Vertical bar chart for a [year, value] series; negative bars turn amber.
export function barChart(points, opts = {}) {
  const W = 640, H = 300, L = 52, R = 14, T = 16, B = 34;
  const values = points.map((p) => p[1]);
  const max = Math.max(...values, 0) * 1.15 || 1;
  const min = Math.min(...values, 0) * 1.15;
  const y = scale(min, max, H - B, T);
  const slot = (W - L - R) / points.length;
  const dec = opts.decimals ?? 1;
  let out = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label ?? 'Bar chart')}">`;
  out += `<line x1="${L}" y1="${y(0).toFixed(1)}" x2="${W - R}" y2="${y(0).toFixed(1)}" stroke="${AXIS}"/>`;
  points.forEach((p, i) => {
    const bx = L + i * slot + slot * 0.18;
    const bw = slot * 0.64;
    const top = Math.min(y(p[1]), y(0));
    const height = Math.abs(y(p[1]) - y(0));
    const fill = p[1] < 0 ? AMBER : TEAL;
    out += `<rect x="${bx.toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${height.toFixed(1)}" rx="3" fill="${fill}"><title>${p[0]}: ${p[1].toFixed(dec)}</title></rect>`;
    out += `<text x="${(bx + bw / 2).toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="${AXIS}">${p[0]}</text>`;
  });
  out += `<text x="${L - 6}" y="${(y(max) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="${AXIS}">${max.toFixed(dec)}</text>`;
  return out + '</svg>';
}

// Horizontal share bars for [label, percent] rows.
export function shareBars(rows, opts = {}) {
  const W = 640, rowH = 34, L = 8, labelW = 230, R = 56;
  const H = rows.length * rowH + 8;
  const max = Math.max(...rows.map((r) => r[1]));
  let out = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(opts.label ?? 'Share chart')}">`;
  rows.forEach((r, i) => {
    const yy = 6 + i * rowH;
    const bw = ((W - L - labelW - R) * r[1]) / max;
    out += `<text x="${L}" y="${yy + 17}" font-size="13" fill="#14242b">${esc(r[0])}</text>`;
    out += `<rect x="${L + labelW}" y="${yy + 3}" width="${bw.toFixed(1)}" height="17" rx="4" fill="${i === rows.length - 1 ? '#9db8bd' : TEAL}"><title>${esc(r[0])}: ${r[1]}%</title></rect>`;
    out += `<text x="${(L + labelW + bw + 7).toFixed(1)}" y="${yy + 17}" font-size="13" font-weight="700" fill="${TEAL}">${r[1]}%</text>`;
  });
  return out + '</svg>';
}

// Population pyramid from [ageGroup, maleShare, femaleShare] rows (percent of total population).
export function pyramidChart(rows) {
  const W = 640, rowH = 26, mid = 320, half = 190, T = 24;
  const H = rows.length * rowH + T + 8;
  const max = Math.max(...rows.flatMap((r) => [r[1], r[2]])) * 1.15;
  const w = (v) => (v / max) * half;
  let out = `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Population pyramid by age and sex">`;
  out += `<text x="${mid - 8}" y="15" text-anchor="end" font-size="13" font-weight="700" fill="${TEAL}">Male</text>`;
  out += `<text x="${mid + 8}" y="15" font-size="13" font-weight="700" fill="#b97a1d">Female</text>`;
  [...rows].reverse().forEach((r, i) => {
    const yy = T + i * rowH;
    out += `<rect x="${(mid - w(r[1])).toFixed(1)}" y="${yy + 2}" width="${w(r[1]).toFixed(1)}" height="17" rx="3" fill="${TEAL}"><title>Men ${r[0]}: ${r[1]}%</title></rect>`;
    out += `<rect x="${mid}" y="${yy + 2}" width="${w(r[2]).toFixed(1)}" height="17" rx="3" fill="${AMBER}"><title>Women ${r[0]}: ${r[2]}%</title></rect>`;
    out += `<text x="${mid - half - 12}" y="${yy + 15}" text-anchor="end" font-size="12" fill="${AXIS}">${r[0]}</text>`;
  });
  return out + '</svg>';
}
