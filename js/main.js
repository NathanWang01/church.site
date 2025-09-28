// Inject header/footer (note: pages live in /site)
async function inject(id, url){
  const host = document.getElementById(id);
  if(!host) return;
  const html = await (await fetch(url)).text();
  host.innerHTML = html;
}

(async function init(){
  await inject('site-header', '../partials/header.html');
  await inject('site-footer', '../partials/footer.html');

  // After injection, wire behaviors
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if(toggle && nav){
    toggle.addEventListener('click', ()=>{
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // Sticky shadow on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => { header.classList.toggle('scrolled', window.scrollY > 4); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Active nav link highlight
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('#site-nav a').forEach(a=>{
    const target = (a.getAttribute('href')||'').split('/').pop();
    if (target === path) a.classList.add('active');
  });

  // Hero parallax (gentle background shift)
  const hero = document.querySelector('.hero.has-bg');
  if (hero) {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      const onScrollParallax = () => {
        const y = Math.min(80, window.scrollY * 0.2); // cap at ~80px
        hero.style.setProperty('--hero-shift', y + 'px');
      };
      onScrollParallax();
      window.addEventListener('scroll', onScrollParallax, { passive: true });
    }
  }
})();
