/* Demo-day mode: ?demo=1 (or #demo) keeps only the three features shown on stage:
   DHAFRAN, the real local partner, and Plan my day with Etihad Rail. Nothing is deleted. */
(() => {
  const on = /[?&]demo=1\b/.test(location.search) || location.hash === '#demo';
  if (!on) return;
  document.body.classList.add('demo');
  const css = document.createElement('style');
  css.textContent = `
    body.demo #agent, body.demo #discover, body.demo #mark, body.demo #ambassador, body.demo #passport,
    body.demo #landscape, body.demo #testing, body.demo #sources, body.demo #notice,
    body.demo .pt-card:not(.pt-real), body.demo #partners .notice, body.demo #partners .pt-calc, body.demo #partners .pt-plans { display: none !important; }
    body.demo #nav a:not([href="#rail"]):not([href="#planner"]):not([href="#map"]):not([href="#partners"]) { display: none !important; }
    body.demo .demo-line { font-size: clamp(18px, 2.4vw, 24px); color: #d9bc80; margin: 10px 0 0; font-weight: 600 }
    body.demo #partners .pt-grid { grid-template-columns: minmax(0, 720px) !important; }`;
  document.head.appendChild(css);
  const isAr = () => document.documentElement.lang === 'ar' || document.documentElement.dir === 'rtl';
  const LINE = ['DHAFRAN turns every visit to Al Dhafra into income that stays with its people, during the festival and after it.',
    'ظفران يحوّل كل زيارة للظفرة إلى دخل يبقى لأهلها، في المهرجان وبعده.'];
  function apply() {
    const intro = document.getElementById('intro');
    if (!intro) return;
    let p = document.querySelector('.demo-line');
    if (!p) { p = document.createElement('p'); p.className = 'demo-line'; intro.after(p); }
    p.textContent = LINE[+isAr()];
    const start = document.getElementById('start');
    if (start) { start.href = '#rail'; }
  }
  apply();
  document.getElementById('lang')?.addEventListener('click', () => setTimeout(apply, 60));
})();
