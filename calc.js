// Calculator: floating button on every screen of a subject that has math (Nutrition, Biology, Chemistry)
(function () {
const SUBN = {'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9'};
const SUPN = {'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
const AW = {H:1.008, He:4.003, Li:6.94, Be:9.012, B:10.81, C:12.01, N:14.01, O:16.00, F:19.00, Ne:20.18, Na:22.99, Mg:24.31, Al:26.98, Si:28.09, P:30.97, S:32.06, Cl:35.45, Ar:39.95, K:39.10, Ca:40.08, Sc:44.96, Ti:47.87, V:50.94, Cr:52.00, Mn:54.94, Fe:55.85, Co:58.93, Ni:58.69, Cu:63.55, Zn:65.38, Ga:69.72, Ge:72.63, As:74.92, Se:78.97, Br:79.90, Kr:83.80, Rb:85.47, Sr:87.62, Ag:107.87, Sn:118.71, I:126.90, Xe:131.29, Cs:132.91, Ba:137.33, Pt:195.08, Au:196.97, Hg:200.59, Pb:207.2, U:238.03};
const NA = 6.022e23;

// ---------- number formatting ----------
function nice(x) {
  if (!isFinite(x)) return 'Error';
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a >= 1e9 || a < 1e-4) {
    const [m, e] = x.toExponential(4).split('e');
    return `${+m} × 10${String(+e).replace(/./g, c => SUPN[c] || c)}`;
  }
  return String(+x.toPrecision(10));
}
const plain = x => (Math.abs(x) >= 1e9 || (x !== 0 && Math.abs(x) < 1e-4)) ? x.toExponential(4).replace('e', 'E').replace('+', '') : String(+x.toPrecision(10));

// ---------- expression engine ----------
function evalExpr(s, ans) {
  s = s.replace(/(\d|\)|π|%)(?=\(|√|log|ln|π|Ans)/g, '$1×').replace(/(\)|π|Ans)(?=\d|\()/g, '$1×');
  let j = s.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/\^/g, '**')
    .replace(/√\(/g, 'Math.sqrt(').replace(/log\(/g, 'Math.log10(').replace(/ln\(/g, 'Math.log(')
    .replace(/π/g, '(Math.PI)').replace(/Ans/g, `(${ans})`).replace(/%/g, '/100')
    .replace(/(\d|\.)E(-?)(\d)/g, '$1e$2$3');
  if (!/^[\d+\-*/().e\sMathsqrtlog10PI]*$/.test(j)) throw 0;
  const open = (j.match(/\(/g) || []).length - (j.match(/\)/g) || []).length;
  if (open > 0) j += ')'.repeat(open);
  const v = Function('"use strict";return (' + j + ')')();
  if (typeof v !== 'number' || isNaN(v)) throw 0;
  return v;
}

// ---------- molar mass ----------
function parseFormula(f) {
  f = f.replace(/[₀-₉]/g, c => SUBN[c]).replace(/\s/g, '').replace(/[\[{]/g, '(').replace(/[\]}]/g, ')');
  const parts = f.split(/[·.*•]/);
  const total = {};
  for (let part of parts) {
    if (!part) continue;
    let mult = 1; const lead = part.match(/^(\d+)(.*)$/);
    if (lead) { mult = +lead[1]; part = lead[2]; }
    const stack = [{}]; let i = 0;
    while (i < part.length) {
      const ch = part[i];
      if (ch === '(') { stack.push({}); i++; continue; }
      if (ch === ')') {
        i++; let n = ''; while (/\d/.test(part[i] || '')) n += part[i++];
        const g = stack.pop(); if (!stack.length) throw 'Check the ( ) in the formula';
        for (const k in g) stack[stack.length - 1][k] = (stack[stack.length - 1][k] || 0) + g[k] * (n ? +n : 1);
        continue;
      }
      const m = part.slice(i).match(/^([A-Z][a-z]?)(\d*)/);
      if (!m) throw `I do not understand “${ch}”. Start each element with a capital letter, like NaCl.`;
      if (!AW[m[1]]) throw `“${m[1]}” is not in my element list.`;
      const top = stack[stack.length - 1]; top[m[1]] = (top[m[1]] || 0) + (m[2] ? +m[2] : 1);
      i += m[0].length;
    }
    if (stack.length !== 1) throw 'Check the ( ) in the formula';
    for (const k in stack[0]) total[k] = (total[k] || 0) + stack[0][k] * mult;
  }
  if (!Object.keys(total).length) throw '';
  return total;
}

// ---------- state ----------
let expr = '', ans = 0, hist = [], tab = 'calc', justDone = false;
const KEYS = [
  ['C', 'clear', 'fn'], ['(', '(', 'fn'], [')', ')', 'fn'], ['⌫', 'back', 'fn'],
  ['x²', '^2', 'fn'], ['√', '√(', 'fn'], ['xʸ', '^', 'fn'], ['÷', '÷', 'op'],
  ['7', '7'], ['8', '8'], ['9', '9'], ['×', '×', 'op'],
  ['4', '4'], ['5', '5'], ['6', '6'], ['−', '−', 'op'],
  ['1', '1'], ['2', '2'], ['3', '3'], ['+', '+', 'op'],
  ['0', '0'], ['.', '.'], ['×10ˣ', 'E', 'fn'], ['=', 'eq', 'eq'],
  ['log', 'log(', 'fn'], ['ln', 'ln(', 'fn'], ['%', '%', 'fn'], ['Ans', 'Ans', 'fn']
];
const TABS = [['calc', 'Calculator'], ['mm', 'Molar mass'], ['food', 'Calories'], ['bmi', 'BMI']];

const btn = document.createElement('button');
btn.id = 'calcbtn'; btn.type = 'button'; btn.setAttribute('aria-label', 'Open calculator');
btn.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="7" y="5" width="10" height="4" rx="1" fill="currentColor"/><g fill="currentColor"><circle cx="8.5" cy="13" r="1.3"/><circle cx="12" cy="13" r="1.3"/><circle cx="15.5" cy="13" r="1.3"/><circle cx="8.5" cy="17.5" r="1.3"/><circle cx="12" cy="17.5" r="1.3"/><circle cx="15.5" cy="17.5" r="1.3"/></g></svg>';
document.body.appendChild(btn);

const pane = document.createElement('div');
pane.id = 'calcpane'; pane.setAttribute('role', 'dialog'); pane.setAttribute('aria-label', 'Calculator');
document.body.appendChild(pane);

function subjNow() {
  try { if (typeof R !== 'undefined' && R && R.sid) return R.sid; } catch (e) {}
  return (location.hash || '').slice(1);
}
function refreshBtn() {
  const s = (window.SUBJECTS || {})[subjNow()];
  const on = !!(s && s.calc), inplay = document.getElementById('play').classList.contains('on');
  btn.classList.toggle('on', on); btn.classList.toggle('inplay', inplay);
  document.body.classList.toggle('hascalc', on && inplay);
}
new MutationObserver(refreshBtn).observe(document.getElementById('play'), {attributes:true, childList:true});
new MutationObserver(refreshBtn).observe(document.getElementById('app'), {childList:true});
addEventListener('hashchange', () => setTimeout(refreshBtn, 0));
setTimeout(refreshBtn, 0);

function preview() {
  if (!expr) return '';
  try { const v = evalExpr(expr, ans); return '= ' + nice(v); } catch (e) { return ''; }
}
function show(t) { tab = t; draw(); }
function draw() {
  const tabs = `<div class="ctabs">${TABS.map(([k, l]) => `<button class="${tab === k ? 'on' : ''}" data-ct="${k}">${l}</button>`).join('')}</div>`;
  let body = '';
  if (tab === 'calc') {
    body = `<div class="cdisp"><div class="cexpr" id="cexpr">${expr || '<span class="cph">Type with the keys</span>'}</div><div class="cres" id="cres">${justDone ? '' : preview()}</div></div>
    <div class="ckeys">${KEYS.map(([l, v, c]) => `<button class="ck ${c || ''}" data-ck="${v}" aria-label="${l}">${l}</button>`).join('')}</div>
    ${hist.length ? `<div class="chist"><small>Recent (tap to use)</small>${hist.map(h => `<button data-hv="${h.v}">${h.e} = <b>${nice(h.v)}</b></button>`).join('')}</div>` : ''}
    <p class="cnote">×10ˣ is for scientific notation: 6.02 ×10ˣ 23 means 6.02 × 10²³. For a negative power, press − after it.</p>`;
  } else if (tab === 'mm') {
    body = `<label class="cfield">Formula<input id="mmf" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="C6H12O6, Ca(OH)2, CuSO4·5H2O" value="${pane.dataset.mmf || ''}"></label>
    <div id="mmout" class="cout"></div>
    <div class="crow"><label class="cfield">Grams (g)<input id="mmg" inputmode="decimal" placeholder="e.g. 25"></label><label class="cfield">Moles (mol)<input id="mmn" inputmode="decimal" placeholder="e.g. 0.5"></label></div>
    <div id="mmconv" class="cout"></div>
    <p class="cnote">grams ÷ molar mass = moles · moles × molar mass = grams · moles × 6.022 × 10²³ = particles (Avogadro's number). Tap any blue number to send it to the calculator.</p>`;
  } else if (tab === 'food') {
    body = `<div class="crow"><label class="cfield">Carbohydrate (g)<input data-fd="carb" inputmode="decimal" placeholder="0"></label><label class="cfield">Protein (g)<input data-fd="pro" inputmode="decimal" placeholder="0"></label></div>
    <div class="crow"><label class="cfield">Fat (g)<input data-fd="fat" inputmode="decimal" placeholder="0"></label><label class="cfield">Alcohol (g)<input data-fd="alc" inputmode="decimal" placeholder="0"></label></div>
    <div id="fdout" class="cout"></div>
    <p class="cnote">Carbohydrate 4, protein 4, fat 9, alcohol 7 kilocalories (kcal) per gram. Percent of calories = that nutrient's kcal ÷ total kcal × 100.</p>`;
  } else {
    const met = pane.dataset.met === '1';
    body = `<div class="ctabs small"><button class="${met ? '' : 'on'}" data-met="0">Pounds and inches</button><button class="${met ? 'on' : ''}" data-met="1">Kilograms and meters</button></div>
    ${met ? `<div class="crow"><label class="cfield">Weight (kg)<input data-bm="w" inputmode="decimal"></label><label class="cfield">Height (m)<input data-bm="h" inputmode="decimal" placeholder="1.65"></label></div>`
      : `<div class="crow"><label class="cfield">Weight (lb)<input data-bm="w" inputmode="decimal"></label><label class="cfield">Height (in)<input data-bm="h" inputmode="decimal" placeholder="65"></label></div>`}
    <div id="bmout" class="cout"></div>
    <p class="cnote">BMI (Body Mass Index) = kg ÷ m², or lb ÷ in² × 703. Under 18.5 underweight · 18.5 to 24.9 healthy · 25 to 29.9 overweight · 30 or more obese.</p>`;
  }
  pane.innerHTML = `<div class="cbox"><div class="chead"><strong>Calculator</strong><button class="cx" data-cclose aria-label="Close calculator">×</button></div>${tabs}<div class="cbody">${body}</div></div>`;
  if (tab === 'mm') mmUpdate();
  if (tab === 'food') fdUpdate();
  if (tab === 'bmi') bmUpdate();
}
const num = el => { const v = parseFloat(String(el && el.value || '').replace(',', '.')); return isFinite(v) ? v : NaN; };
const cv = x => `<button class="cv" data-hv="${x}">${nice(x)}</button>`;

function mmUpdate() {
  const f = pane.querySelector('#mmf').value.trim(); pane.dataset.mmf = f;
  const out = pane.querySelector('#mmout'), conv = pane.querySelector('#mmconv');
  pane._M = 0;
  if (!f) { out.innerHTML = ''; conv.innerHTML = ''; return; }
  try {
    const t = parseFormula(f); let M = 0;
    const rows = Object.entries(t).map(([el, n]) => { const m = n * AW[el]; M += m; return `<div>${el}: ${n} × ${AW[el]} = ${+m.toFixed(3)}</div>`; }).join('');
    pane._M = M;
    out.innerHTML = `${rows}<div class="ctot">Molar mass = ${cv(+M.toFixed(2))} g/mol</div>`;
  } catch (e) { out.innerHTML = `<div class="cerr">${e || 'Type a formula like H2O'}</div>`; }
  mmConv();
}
function mmConv() {
  const conv = pane.querySelector('#mmconv'), M = pane._M;
  const g = num(pane.querySelector('#mmg')), n = num(pane.querySelector('#mmn'));
  if (!M) { conv.innerHTML = ''; return; }
  let h = '';
  if (isFinite(g)) { const mol = g / M; h += `<div>${g} g ÷ ${+M.toFixed(2)} g/mol = ${cv(mol)} mol</div><div>${nice(mol)} mol × 6.022 × 10²³ = ${cv(mol * NA)} particles</div>`; }
  if (isFinite(n)) h += `<div>${n} mol × ${+M.toFixed(2)} g/mol = ${cv(n * M)} g</div><div>${n} mol × 6.022 × 10²³ = ${cv(n * NA)} particles</div>`;
  conv.innerHTML = h;
}
function fdUpdate() {
  const v = k => { const x = num(pane.querySelector(`[data-fd=${k}]`)); return isFinite(x) ? x : 0; };
  const parts = [['Carbohydrate', v('carb'), 4], ['Protein', v('pro'), 4], ['Fat', v('fat'), 9], ['Alcohol', v('alc'), 7]];
  const tot = parts.reduce((s, p) => s + p[1] * p[2], 0);
  const out = pane.querySelector('#fdout');
  if (!tot) { out.innerHTML = ''; return; }
  out.innerHTML = parts.filter(p => p[1]).map(([n, g, k]) => `<div>${n}: ${g} g × ${k} = ${cv(g * k)} kcal (${cv(+(g * k / tot * 100).toFixed(1))}%)</div>`).join('') + `<div class="ctot">Total = ${cv(tot)} kcal</div>`;
}
function bmUpdate() {
  const met = pane.dataset.met === '1';
  const w = num(pane.querySelector('[data-bm=w]')), h = num(pane.querySelector('[data-bm=h]'));
  const out = pane.querySelector('#bmout');
  if (!(w > 0 && h > 0)) { out.innerHTML = ''; return; }
  const b = met ? w / (h * h) : w / (h * h) * 703;
  const cat = b < 18.5 ? 'underweight' : b < 25 ? 'healthy weight' : b < 30 ? 'overweight' : 'obese';
  out.innerHTML = `<div>${met ? `${w} ÷ (${h} × ${h})` : `${w} ÷ (${h} × ${h}) × 703`}</div><div class="ctot">BMI = ${cv(+b.toFixed(1))} · ${cat}</div>`;
}

function press(v) {
  if (v === 'clear') { expr = ''; justDone = false; }
  else if (v === 'back') { expr = expr.replace(/(Ans|log\(|ln\(|√\(|.)$/, ''); justDone = false; }
  else if (v === 'eq') {
    if (!expr) return;
    try { const r = evalExpr(expr, ans); hist.unshift({e:expr, v:r}); hist = hist.slice(0, 5); ans = r; expr = plain(r); justDone = true; }
    catch (e) { const c = pane.querySelector('#cres'); if (c) c.textContent = 'Check the math'; return; }
  } else {
    if (justDone && /^[\d.(√lπA]/.test(v) && v !== 'Ans') expr = '';
    justDone = false; expr += v;
  }
  draw();
}

btn.addEventListener('click', () => { pane.classList.add('on'); draw(); });
pane.addEventListener('click', e => {
  if (e.target === pane || e.target.closest('[data-cclose]')) { pane.classList.remove('on'); return; }
  const t = e.target.closest('[data-ct]'); if (t) return show(t.dataset.ct);
  const m = e.target.closest('[data-met]'); if (m) { pane.dataset.met = m.dataset.met; return draw(); }
  const k = e.target.closest('[data-ck]'); if (k) return press(k.dataset.ck);
  const h = e.target.closest('[data-hv]'); if (h) { const v = +h.dataset.hv; if (justDone || !expr) expr = ''; expr += plain(v); justDone = false; tab = 'calc'; return draw(); }
});
pane.addEventListener('input', e => {
  if (e.target.id === 'mmf') mmUpdate();
  else if (e.target.id === 'mmg' || e.target.id === 'mmn') mmConv();
  else if (e.target.dataset.fd) fdUpdate();
  else if (e.target.dataset.bm) bmUpdate();
});
addEventListener('keydown', e => {
  if (!pane.classList.contains('on')) return;
  if (e.key === 'Escape') return pane.classList.remove('on');
  if (tab !== 'calc' || /INPUT/.test(document.activeElement.tagName)) return;
  const map = {'*':'×', '/':'÷', '-':'−', Enter:'eq', '=':'eq', Backspace:'back'};
  const v = map[e.key] || (/^[\d.+()^%]$/.test(e.key) ? e.key : null);
  if (v) { e.preventDefault(); press(v); }
});
window.CALC = {evalExpr, parseFormula, nice};
})();
