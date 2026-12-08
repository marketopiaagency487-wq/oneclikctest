/* eslint-disable */
// سلوك الصفحة الرئيسية في المتصفح
export function runSite(CONFIG, D, H) {
const C = CONFIG, $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SHOTS = D.shots, LOGOS = D.logos;
const root = document.documentElement;

/* الثيم */
const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"/></svg>';
const dark = () => root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
const paint = () => { $('tg').innerHTML = dark() ? SUN : MOON; $('tg').setAttribute('aria-label', dark() ? 'الوضع الفاتح' : 'الوضع الغامق'); };
try { const t = localStorage.getItem('oc-theme'); if (t) root.dataset.theme = t; } catch (e) {}
$('tg').addEventListener('click', () => { const t = dark() ? 'light' : 'dark'; root.dataset.theme = t; try { localStorage.setItem('oc-theme', t); } catch (e) {} paint(); });
paint();

/* إعلان الهيرو */
const ADS = [
  { tab: 'زد إيست', q: 'زد ايست ليفورا تاور', d: 'orazed.org', h: 'زد إيست — ليفورا تاور | الطرح الجديد من أورا', p: 'شقق فندقية في التجمع الخامس. سجّل دلوقتي واعرف الأسعار وأنظمة السداد.' },
  { tab: 'ماونتن فيو', q: 'ماونتن فيو تشيل اوت بارك', d: 'mountainviewpropertie.com', h: 'ماونتن فيو تشيل أوت بارك أكتوبر | أسعار 2026', p: 'شقق وفيلات في 6 أكتوبر. احجز معاينة وتعرّف على العروض الحالية.' },
  { tab: 'تطوير مصر', q: 'تطوير مصر استلام فوري', d: 'tatweerprojects.org', h: 'تطوير مصر | وحدات جاهزة للاستلام الفوري', p: 'مشروعات في مستقبل سيتي والساحل والجلالة. اعرف الوحدات المتاحة.' },
  { tab: 'لافيستا', q: 'الباتيو فيدا لافيستا', d: 'lavistaelpatio.org', h: 'الباتيو فيدا من لافيستا | التجمع السادس', p: 'الطرح الجديد من لافيستا. سجّل واستلم قائمة الأسعار.' }
];
let ai = 0, typer = null;
function showAd(i){
  ai = i; const a = ADS[i];
  [...$('serpt').children].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  $('su').textContent = a.d; $('sh').textContent = a.h; $('sp').textContent = a.p;
  clearInterval(typer); let k = 0; $('sq').textContent = '';
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { $('sq').textContent = a.q; return; }
  typer = setInterval(() => { $('sq').textContent = a.q.slice(0, ++k); if (k >= a.q.length) clearInterval(typer); }, 70);
}
$('serpt').innerHTML = ADS.map((a, i) => `<button type="button" data-i="${i}">${esc(a.tab)}</button>`).join('');
$('serpt').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { showAd(+b.dataset.i); clearInterval(rot); } });
showAd(0);
const rot = setInterval(() => showAd((ai + 1) % ADS.length), 6000);

/* اللوجوهات */
const lg = Object.entries(LOGOS).map(([n, L]) => `<div class="lg" style="background:${esc(L.bg)}"><img src="${esc(L.src)}" alt="${esc(n)}"></div>`).join('');
$('track').innerHTML = lg + lg.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');

/* صفحات المشروعات */
$('pcount').innerHTML = `<bdi class="n">${SHOTS.length}</bdi>`;
const LBL = ['أول شاشة', 'الوحدات والأسعار', 'التسجيل'];
$('phrow').innerHTML = SHOTS.map((s, i) => `<article class="pj"><div class="pjv"><div class="phone"><img id="pm${i}" src="${esc(s.imgs[0])}" alt="صفحة ${esc(s.n)} على الموبايل" loading="lazy"></div><div class="th" role="group" aria-label="أجزاء الصفحة">${s.imgs.map((m, k) => `<button type="button" data-p="${i}" data-k="${k}" aria-pressed="${k === 0}"><img src="${esc(m)}" alt="" loading="lazy">${LBL[k]}</button>`).join('')}</div></div><h3>${esc(s.n)}</h3><p>${esc(s.dev)} · ${esc(s.a)}</p><div class="pjf"><span class="d">${esc(s.d.replace(/^www\./, ''))}</span><a href="https://${esc(s.d)}" target="_blank" rel="noopener">افتح الصفحة ↗</a></div></article>`).join('');
$('phrow').addEventListener('click', e => { const b = e.target.closest('button[data-p]'); if (!b) return; const i = +b.dataset.p, k = +b.dataset.k; $('pm' + i).src = SHOTS[i].imgs[k]; b.parentElement.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); });
const step = dir => $('phrow').scrollBy({ left: dir * 348, behavior: 'smooth' });
$('nx').addEventListener('click', () => step(-1)); $('pv').addEventListener('click', () => step(1));
$('phrow').addEventListener('keydown', e => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });
$('miniimg').src = SHOTS[0]?.imgs[0] || '';

/* فيد العملاء */
const FEED = [['مكالمة','#0B3C44','بحث · زد إيست','10:24'],['واتساب','#25a55f','بحث · تطوير مصر','10:41'],['تسجيل','#FF5B1A','إعادة استهداف · ماونتن فيو','11:05'],['واتساب','#25a55f','بحث · الباتيو فيدا','11:18']];
$('feed').innerHTML = FEED.map(f => `<div class="fd"><i style="background:${f[1]}">${f[0]}</i><span>${f[2]}</span><small><bdi class="n">${f[3]}</bdi></small></div>`).join('');
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { [...$('feed').children].forEach((d, i) => setTimeout(() => d.classList.add('on'), i * 350)); io.disconnect(); } }), { threshold: .4 });
io.observe($('feed'));
if (matchMedia('(prefers-reduced-motion: reduce)').matches) [...$('feed').children].forEach(d => d.classList.add('on'));

/* التواصل */
const waLink = C.whatsapp ? 'https://wa.me/' + C.whatsapp.replace(/\D/g, '') : '';
const infoHtml = [
  ...C.phones.map(p => `<div><small>تليفون وواتساب</small><a href="tel:${esc(p.replace(/\s/g, ''))}">${esc(p)}</a></div>`),
  C.email && `<div><small>البريد</small><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></div>`,
  `<div><small>من القاهرة</small>بنخدم المطورين وشركات التسويق في مصر والسعودية</div>`
].filter(Boolean).join('');
$('info').innerHTML = infoHtml;
$('finfo').innerHTML = C.phones.map(p => `<a href="tel:${esc(p.replace(/\s/g, ''))}" dir="ltr" style="text-align:right">${esc(p)}</a>`).join('') + (C.email ? `<a href="mailto:${esc(C.email)}">${esc(C.email)}</a>` : '');
$('toolA').href = C.leadsTool;
document.addEventListener('click', e => { const a = e.target.closest('a[href^="tel:"]'); if (a) H.track('call'); });
$('yr').textContent = new Date().getFullYear();
$('wa').addEventListener('click', () => {
  H.track('whatsapp');
  if (waLink) { const a = document.createElement('a'); a.href = waLink; a.target = '_blank'; a.rel = 'noopener'; a.click(); }
  else { location.hash = 'contact'; $('fn').focus(); }
});

$('wait').addEventListener('click', () => {
  const txt = 'عايز أسجّل في قايمة انتظار كورس إعلانات جوجل للعقارات';
  if (waLink) { const a = document.createElement('a'); a.href = waLink + '?text=' + encodeURIComponent(txt); a.target = '_blank'; a.rel = 'noopener'; a.click(); }
  else { location.hash = 'contact'; $('fno').value = txt; $('fn').focus(); }
});
$('fm').addEventListener('submit', e => {
  e.preventDefault();
  const n = $('fn').value.trim(), p = $('fp').value.replace(/\D/g, '');
  if (!n) { $('fe').textContent = 'اكتب الاسم.'; $('fn').focus(); return; }
  if (p.length < 7) { $('fe').textContent = 'اكتب رقم موبايل صحيح.'; $('fp').focus(); return; }
  $('fe').textContent = '';
  const L = ['طلب استشارة مجانية — one click', `الاسم: ${n}`, `الموبايل: ‎${$('fc').value} ${p}‎`, `الشركة: ${$('fco').value.trim() || '—'}`, `المشروع: ${$('fpr').value.trim() || '—'}`, `المنطقة: ${$('far').value}`];
  const no = $('fno').value.trim(); if (no) L.push(`ملاحظات: ${no}`);
  const txt = L.join('\n');
  H.send('طلب استشارة — ' + ($('fpr').value.trim() || 'بدون مشروع'), txt, n, $('fc').value + p); H.track('form');
  $('msg').value = txt; $('outbox').classList.add('show');
  if (waLink) { const a = document.createElement('a'); a.href = waLink + '?text=' + encodeURIComponent(txt); a.target = '_blank'; a.rel = 'noopener'; a.click(); }
  $('msg').focus(); $('msg').select();
});
$('cp').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('msg').value); $('cm').textContent = 'اتنسخ ✓'; }
  catch (err) { $('msg').select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e2) {} $('cm').textContent = ok ? 'اتنسخ ✓' : 'النص متحدد، انسخه يدويًا'; }
});
}
