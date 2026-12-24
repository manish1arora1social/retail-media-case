// Checks the model inside index.html. Run: node tools/check.mjs
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const model = html.match(/<script>\s*(\/\* ---- MODEL[\s\S]*?)<\/script>/)[1];
const { run, flip, topDown, bottomUp } = new Function(model + ';return {run,flip,topDown,bottomUp}')();
const b = run(), y5 = b.rows[4];
const near = (name, got, want, tol = 0.6) => {
  if (Math.abs(got - want) > tol) { console.error(`FAIL ${name}: ${got}, expected ${want}`); process.exitCode = 1; }
  else console.log(`ok   ${name}: ${got.toFixed(1)}`);
};
b.rows.forEach(r => near(`year ${r.year} lines add up to profit`, r.search + r.display + r.offsite + r.instore + r.moved + r.media + r.people + r.tech + r.data + r.shopper - r.profit, 0, 1e-9));
near('year 5 ad revenue', y5.gross, 365);
near('year 5 profit', y5.profit, 114);
near('payback in years', b.payback, 3.3, 0.05);
near('five-year value', b.npv, 69);
near('top-down', topDown(), 405);
near('bottom-up', bottomUp(), 348);
near('new money flip point', flip('newMoney', 10, 70), 58);
