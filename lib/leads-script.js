/* eslint-disable */
// سلوك صفحة «الليد بكام؟» في المتصفح
export function runLeads(CONFIG, D, H) {
const C = CONFIG;
const DATA = D.projects;
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = v => Math.round(v).toLocaleString('en-US');
const N = t => `<bdi class="n">${esc(t)}</bdi>`;
const pct = v => N(+(v * 100).toFixed(1) + '%');
const rnd = (v, s) => Math.round(v / s) * s;
const rng = a => a[0] === a[1] ? pct(a[0]) : `${pct(a[0])} لـ ${pct(a[1])}`;
const LOGOS = D.logos;
const TOP = new Map(C.topDevelopers.map((d, i) => [d, i]));
const range = (lo, hi) => `${N(fmt(lo))} ل ${N(fmt(hi))} <em>جنيه</em>`;
const LRM = '‎', P = s => LRM + s + LRM;

const ICON = {
  google: '<svg viewBox="0 0 24 24"><path fill="#4285F4" d="M22.6 12.2c0-.7-.1-1.4-.2-2H12v3.9h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.8 3.3-7.9Z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23Z"/><path fill="#FBBC05" d="M5.8 14.2a6.6 6.6 0 0 1 0-4.3V7.1H2.1a11 11 0 0 0 0 9.9l3.7-2.8Z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4Z"/></svg>Google',
  meta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 12c-2-3.2-3.8-5.2-5.8-5.2C4 6.8 2.6 9.3 2.6 12.3c0 2.3 1 4.2 3 4.2 2.2 0 3.7-2.2 6.4-6.6 2.6-4.3 4-5.9 5.9-5.9-.1 0 0 0 0 0 2.1 0 3.5 3 3.5 6.6 0 3.2-1.2 5.9-3.2 5.9-1.9 0-3.4-1.8-6.2-6.5Z"/></svg>Meta'
};
const PNAME = { mix: 'كل المنصات (مزيج مقترح)', google: 'Google فقط', meta: 'Meta فقط' };

/* ---------- الثيم ---------- */
const root = document.documentElement;
const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/></svg>';
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
function paintToggle(){ const d = isDark(); $('theme').innerHTML = d ? SUN : MOON; $('theme').setAttribute('aria-label', d ? 'الوضع الفاتح' : 'الوضع الغامق'); }
try { const t = localStorage.getItem('oc-theme'); if (t) root.dataset.theme = t; } catch (e) {}
$('theme').addEventListener('click', () => { const t = isDark() ? 'light' : 'dark'; root.dataset.theme = t; try { localStorage.setItem('oc-theme', t); } catch (e) {} paintToggle(); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paintToggle);
paintToggle();

/* ---------- الحساب ---------- */
const tierOf = price => C.tiers.findIndex(t => price < t.max);
function calc(r, mode){
  const t = C.tiers[tierOf(r.price)];
  let g = C.googleShareBase;
  if (r.price > C.highPriceThreshold) g += C.highPriceBonus;
  if (r.a === C.coastArea) g -= C.coastPenalty;
  if (mode === 'google') g = 1; else if (mode === 'meta') g = 0;
  g = Math.min(1, Math.max(0, g)); const m = 1 - g;
  const conv = [0, 1].map(i => g * C.conv.google[i] + m * C.conv.meta[i]);
  const cpl = [0, 1].map(i => g * t.google[i] + m * t.meta[i]);
  const deal = [cpl[0] / conv[1], cpl[1] / conv[0]];   // أقل ليد ÷ أعلى تحويل ، أعلى ليد ÷ أقل تحويل
  const mid = (deal[0] + deal[1]) / 2;
  const roi = (r.price * C.commission) / mid;
  const score = Math.round(Math.min(100, Math.max(0, 100 * Math.log(roi / C.roiMin) / Math.log(C.roiMax / C.roiMin))));
  const v = C.verdicts.find(x => score >= x.min) || C.verdicts.at(-1);
  return { g, m, conv, roi, score, v,
    lead: cpl.map(x => rnd(x, C.round.lead)), deal: deal.map(x => rnd(x, C.round.deal)),
    plat: mode === 'mix' ? (g >= 0.5 ? 'google' : 'meta') : mode };
}

/* ---------- الفلاتر والكروت ---------- */
$('brandName').textContent = C.brand; $('brand2').textContent = C.brand;
[...new Set(DATA.map(r => r.a))].forEach(a => $('area').insertAdjacentHTML('beforeend', `<option value="${esc(a)}">${esc(a)}</option>`));
C.tiers.forEach((t, i) => $('tier').insertAdjacentHTML('beforeend', `<option value="${i}">${esc(t.label)}</option>`));
$('foot').innerHTML = `طريقة الحساب: سعر الليد حسب شريحة سعر الوحدة، وتكلفة البيعة = سعر الليد ÷ معدل التحويل (Google ${rng(C.conv.google)} · Meta ${rng(C.conv.meta)}). الحكم درجة من ${N(0)} لـ ${N(100)} على عائد العمولة (${pct(C.commission)}): ${N(C.roiMin+'×')} = ${N(0)} و ${N(C.roiMax+'×')} = ${N(100)}. بيانات المشاريع منقولة زي ما هي من Property Finder بتاريخ ${N(DATA[0]?.read || '')}.`;

const hue = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);
const initials = d => d.replace(/\(.*?\)/g, '').split(/[\s&-]+/).filter(w => w && !/^(developments?|development|developers?|group|company|real|estate|for|the|of)$/i.test(w)).slice(0, 2).map(w => w[0]).join('').toUpperCase() || d[0].toUpperCase();

let current = [], devSel = '';
function logo(d, cls = 'logo'){
  const L = LOGOS[d];
  return L ? `<div class="${cls} img" style="background:${esc(L.bg)}"><img src="${esc(L.src)}" alt="${esc(d)}" loading="lazy"></div>`
           : `<div class="${cls}" style="background:hsl(${hue(d)} 55% 42%)" aria-hidden="true">${esc(initials(d))}</div>`;
}
function renderDevs(){
  $('devs').innerHTML = C.topDevelopers.filter(d => DATA.some(r => r.d === d)).map(d =>
    `<button type="button" class="dv${devSel === d ? ' on' : ''}" data-d="${esc(d)}" aria-pressed="${devSel === d}">${logo(d, 'dl')}<span>${esc(d)}</span></button>`).join('');
}
function render(){
  const q = $('q').value.trim().toLowerCase(), area = $('area').value, tier = $('tier').value, mode = $('plat').value;
  current = DATA.filter(r => r.price != null)
    .filter(r => !q || `${r.p} ${r.d} ${r.s} ${r.a}`.toLowerCase().includes(q))
    .filter(r => !area || r.a === area)
    .filter(r => !devSel || r.d === devSel)
    .filter(r => tier === '' || tierOf(r.price) === +tier)
    .map(r => ({ r, k: calc(r, mode) }))
    .sort((a, b) => (TOP.has(a.r.d) ? 0 : 1) - (TOP.has(b.r.d) ? 0 : 1) || b.k.score - a.k.score || (TOP.get(a.r.d) ?? 99) - (TOP.get(b.r.d) ?? 99));
  $('count').innerHTML = `${N(current.length)} مشروع` + (devSel ? ` · ${esc(devSel)} <button type="button" class="clr" id="clr">إلغاء</button>` : '');
  renderDevs();
  $('list').innerHTML = current.length ? current.map(card).join('') :
    '<div class="empty">مفيش مشاريع مطابقة. جرّب تغيّر الفلتر أو كلمة البحث.</div>';
}
function card({ r, k }, i){
  const facts = [`${esc(r.d)}، ${esc(r.a)}`, esc(r.s), r.types && esc(r.types)].filter(Boolean).map(x => `<bdi dir="rtl">${x}</bdi>`).join(' · ');
  const extra = [`سعر الوحدة من ${N(fmt(r.price))} جنيه`, r.dp != null && `مقدم ${N(r.dp + '%')}`, r.yrs != null && `${N(r.yrs)} سنين`, r.del && `استلام ${esc(r.del)}`].filter(Boolean).map(x => `<bdi dir="rtl">${x}</bdi>`).join(' · ');
  return `<article class="c">
    <div class="top">
      ${logo(r.d)}
      <h2>${esc(r.p)}</h2>
      <span class="pl">${ICON[k.plat]}</span>
      <p>${facts}</p>
    </div>
    <div class="rw"><span>تكلفة الليد</span><b>${range(k.lead[0], k.lead[1])}</b></div>
    <div class="rw deal"><span>تكلفة البيعة</span><b>${range(k.deal[0], k.deal[1])}</b></div>
    <div class="ex"><span>جوجل ${pct(k.g)} · ميتا ${pct(k.m)}</span><span><span class="vd ${k.v.tone}">${esc(k.v.label)}</span> ${N(k.score)} من ${N(100)}</span></div>
    <div class="ex"><span>${extra}</span></div>
    <button class="cta" type="button" data-i="${i}">عايز أشغّل الكامبين دي</button>
    <div class="src"><a href="${esc(r.url)}" target="_blank" rel="noopener">مصدر بيانات المشروع</a></div>
  </article>`;
}

/* ---------- الفورم ---------- */
let sel = null, lastFocus = null;
function openForm(x){
  sel = x; lastFocus = document.activeElement;
  $('pinfo').innerHTML = x ? `${esc(x.r.p)} — ${esc(x.r.d)}` : 'سؤال عام أو طلب حملة لمشروع مش في القايمة';
  $('fPlat').value = $('plat').value;
  $('out').classList.remove('show'); $('frm').style.display = ''; $('ferr').textContent = ''; $('cmsg').textContent = '';
  $('ov').classList.add('open'); $('ov').setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  $('fName').focus();
}
function closeForm(){ $('ov').classList.remove('open'); $('ov').setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }
$('list').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) openForm(current[+b.dataset.i]); });
$('close').addEventListener('click', closeForm);
$('ov').addEventListener('click', e => { if (e.target === $('ov')) closeForm(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('ov').classList.contains('open')) closeForm(); });
$('fSolo').addEventListener('change', e => { $('fCo').disabled = e.target.checked; if (e.target.checked) $('fCo').value = ''; });
$('fBudget').addEventListener('input', e => { const d = e.target.value.replace(/\D/g, ''); e.target.value = d ? (+d).toLocaleString('en-US') : ''; });
$('wa').addEventListener('click', () => {
  H.track('whatsapp');
  if (C.whatsapp) { const a = document.createElement('a'); a.href = 'https://wa.me/' + C.whatsapp.replace(/\D/g, ''); a.target = '_blank'; a.rel = 'noopener'; a.click(); }
  else openForm(null);
});

$('frm').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('fName').value.trim(), phone = $('fPhone').value.replace(/\D/g, '');
  if (!name) { $('ferr').textContent = 'اكتب الاسم.'; $('fName').focus(); return; }
  if (phone.length < 7) { $('ferr').textContent = 'اكتب رقم موبايل صحيح.'; $('fPhone').focus(); return; }
  const mode = $('fPlat').value, budget = +$('fBudget').value.replace(/\D/g, '');
  const L = [`طلب كامبين — ${C.brand}`, `الاسم: ${name}`, `الموبايل: ${P($('fCode').value + ' ' + phone)}`,
    `الجهة: ${$('fSolo').checked ? 'فرد' : ($('fCo').value.trim() || '—')}`, `المنصة: ${PNAME[mode]}`];
  if (sel) {
    const r = sel.r, k = calc(r, mode);
    L.push('', `المشروع: ${r.p} — ${r.d}`, `المنطقة: ${r.a} · ${r.s}`, `سعر الوحدة من: ${P(fmt(r.price))} جنيه`,
      `التوزيع: Google ${P(Math.round(k.g*100)+'%')} / Meta ${P(Math.round(k.m*100)+'%')}`,
      `تكلفة الليد: ${P(fmt(k.lead[0]))} ل ${P(fmt(k.lead[1]))} جنيه`,
      `تكلفة البيعة: ${P(fmt(k.deal[0]))} ل ${P(fmt(k.deal[1]))} جنيه`,
      `الحكم: ${k.v.label} (${P(k.score + '/100')})`);
    if (budget) L.push(`الميزانية الشهرية: ${P(fmt(budget))} جنيه ≈ ${P(fmt(budget / k.lead[1]))} ل ${P(fmt(budget / k.lead[0]))} ليد`);
  } else if (budget) L.push(`الميزانية الشهرية: ${P(fmt(budget))} جنيه`);
  const notes = $('fNotes').value.trim(); if (notes) L.push(`ملاحظات: ${notes}`);
  $('req').value = L.join('\n');
  H.send('طلب كامبين — ' + (sel ? sel.r.p : 'عام'), $('req').value, name, $('fCode').value + phone); H.track('form');
  $('frm').style.display = 'none'; $('out').classList.add('show');
  $('req').focus(); $('req').select();
});
$('edit').addEventListener('click', () => { $('out').classList.remove('show'); $('frm').style.display = ''; $('fName').focus(); });
$('copy').addEventListener('click', async () => {
  const t = $('req');
  try { await navigator.clipboard.writeText(t.value); $('cmsg').textContent = 'اتنسخ ✓'; }
  catch (err) { t.focus(); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {} $('cmsg').textContent = ok ? 'اتنسخ ✓' : 'النص متحدد — انسخه يدويًا'; }
});

/* ---------- تشغيل ---------- */
const F = ['plat', 'tier', 'area'];
try { const s = JSON.parse(localStorage.getItem('oc-filters') || '{}'); F.forEach(id => { if (s[id] != null && [...$(id).options].some(o => o.value === s[id])) $(id).value = s[id]; }); } catch (e) {}
F.forEach(id => $(id).addEventListener('change', () => { render(); try { localStorage.setItem('oc-filters', JSON.stringify(Object.fromEntries(F.map(k => [k, $(k).value])))); } catch (e) {} }));
$('q').addEventListener('input', render);
$('start').addEventListener('click', () => openForm(null));
$('devs').addEventListener('click', e => { const b = e.target.closest('button[data-d]'); if (!b) return; devSel = devSel === b.dataset.d ? '' : b.dataset.d; render(); });
$('count').addEventListener('click', e => { if (e.target.id === 'clr') { devSel = ''; render(); } });
render();
}
