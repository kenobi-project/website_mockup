/* ── Shared Lightbox / Gallery ─────────────────────────────
   Usage:
   - Single image:  <img data-lightbox src="..." alt="caption">
   - Gallery group: <img data-lightbox data-gallery="name" src="..." alt="caption">
   - Programmatic:  window.LightBox.open(groupName, index)
──────────────────────────────────────────────────────────── */
(function () {
  'use strict';

  const galleries = {};
  let activeGroup = null;
  let activeIndex = 0;
  let touchStartX = 0;
  let lb, lbImg, lbTitle, lbCounter, lbPrev, lbNext;

  function buildDOM() {
    lb = document.createElement('div');
    lb.id = 'glb';
    lb.setAttribute('aria-hidden', 'true');
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-label', 'Visionneuse photo');
    lb.innerHTML = `
      <div class="glb-backdrop"></div>
      <div class="glb-stage">
        <button class="glb-close" aria-label="Fermer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
        <button class="glb-nav glb-prev" aria-label="Précédent">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"/>
          </svg>
        </button>
        <div class="glb-img-wrap">
          <img class="glb-img" src="" alt="" draggable="false"/>
        </div>
        <button class="glb-nav glb-next" aria-label="Suivant">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
        <div class="glb-footer">
          <span class="glb-title"></span>
          <span class="glb-counter"></span>
        </div>
      </div>
    `;
    document.body.appendChild(lb);

    lbImg     = lb.querySelector('.glb-img');
    lbTitle   = lb.querySelector('.glb-title');
    lbCounter = lb.querySelector('.glb-counter');
    lbPrev    = lb.querySelector('.glb-prev');
    lbNext    = lb.querySelector('.glb-next');

    lb.querySelector('.glb-backdrop').addEventListener('click', close);
    lb.querySelector('.glb-close').addEventListener('click', close);
    lbPrev.addEventListener('click', () => nav(-1));
    lbNext.addEventListener('click', () => nav(1));

    lb.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend',   e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 48) nav(dx < 0 ? 1 : -1);
    });

    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('glb-open')) return;
      if (e.key === 'ArrowLeft')  { e.preventDefault(); nav(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); nav(1);  }
      if (e.key === 'Escape')     close();
    });
  }

  function register() {
    document.querySelectorAll('[data-lightbox]').forEach(el => {
      const group  = el.dataset.gallery || ('__img__' + Math.random());
      const src    = el.dataset.lightbox || el.src || el.style.backgroundImage.replace(/url\(['"]?(.*?)['"]?\)/, '$1');
      const title  = el.dataset.caption  || el.alt || '';

      if (!galleries[group]) galleries[group] = [];
      const idx = galleries[group].length;
      galleries[group].push({ src, title });

      el.style.cursor = 'zoom-in';
      el.addEventListener('click', () => open(group, idx));
    });
  }

  function open(group, index) {
    activeGroup = group;
    activeIndex = index;
    render();
    lb.setAttribute('aria-hidden', 'false');
    lb.classList.add('glb-open');
    document.body.style.overflow = 'hidden';
  }

  function render() {
    const items = galleries[activeGroup];
    const item  = items[activeIndex];
    const multi = items.length > 1;

    lbImg.style.opacity = '0';
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbImg.onload = () => { lbImg.style.opacity = '1'; };

    lbTitle.textContent   = item.title;
    lbCounter.textContent = multi ? `${activeIndex + 1} / ${items.length}` : '';
    lbPrev.style.display  = multi ? '' : 'none';
    lbNext.style.display  = multi ? '' : 'none';
  }

  function nav(dir) {
    const total = galleries[activeGroup].length;
    activeIndex = (activeIndex + dir + total) % total;
    render();
  }

  function close() {
    lb.classList.remove('glb-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildDOM();
    register();
  });

  window.LightBox = { open };
})();
