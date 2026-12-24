document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelector('main#maincontent');
  if (!main || main.querySelector('.anchor-menu-container')) return;

  // título CMS (se houver)
  const cmsTitleEl = document.querySelector('[data-ui-id="page-title-wrapper"]');
  const cmsTitleText = cmsTitleEl ? cmsTitleEl.textContent.trim() : '';

  const headings = Array.from(main.querySelectorAll('h1, h2, h3')).filter(h => {
    const isInCode = h.closest('pre, code, .highlight, .prism-code, .code-toolbar');
    const isBlogTitle = h.classList.contains('amblog-title');
    const isSameAsCmsTitle = h.textContent.trim() === cmsTitleText;
    return h.id && h.offsetParent && !isInCode && !isBlogTitle && !isSameAsCmsTitle;
  });

  if (headings.length === 0) return;

  const wrapper = document.createElement('div');
  wrapper.className = 'anchor-wrapper';

  const contentDiv = document.createElement('div');
  contentDiv.className = 'anchor-content';

  while (main.firstChild) {
    contentDiv.appendChild(main.firstChild);
  }

  const menuContainer = document.createElement('div');
  menuContainer.className = 'anchor-menu-container';

  const menu = document.createElement('ul');
  menu.className = 'anchor-menu';

  headings.forEach(h => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = `#${h.id}`;
    a.textContent = h.textContent.trim();
    a.className = h.tagName.toLowerCase();
    a.dataset.id = h.id;
    li.appendChild(a);
    menu.appendChild(li);
  });

  menuContainer.appendChild(menu);
  wrapper.appendChild(contentDiv);
  wrapper.appendChild(menuContainer);
  main.appendChild(wrapper);

  // -------- detectar altura do header fixo/sticky --------
  function detectHeaderHeight() {
    const headerSelectors = ['header', '.header', '.site-header', '.sticky-header', '.page-header', '.topbar', '.page-top'];
    for (const sel of headerSelectors) {
      const el = document.querySelector(sel);
      if (!el) continue;
      const cs = getComputedStyle(el);
      if ((cs.position === 'fixed' || cs.position === 'sticky') && parseFloat(cs.top) === 0) {
        return el.getBoundingClientRect().height;
      }
    }
    // fallback: procura qualquer elemento fixo no topo
    const children = Array.from(document.body.children);
    for (const el of children) {
      const cs = getComputedStyle(el);
      if ((cs.position === 'fixed' || cs.position === 'sticky') && parseFloat(cs.top) === 0) {
        return el.getBoundingClientRect().height;
      }
    }
    return 0;
  }

  // ajuste extra (respiro abaixo do menu fixo)
  let extraOffset = 65;
  let headerHeight = detectHeaderHeight();

  // aplica scroll-margin-top nos headings (fallback para links nativos)
  headings.forEach(h => {
    h.style.scrollMarginTop = `${Math.max(0, headerHeight + extraOffset)}px`;
  });

  // re-calcula headerHeight em resize
  window.addEventListener('resize', () => {
    headerHeight = detectHeaderHeight();
    headings.forEach(h => {
      h.style.scrollMarginTop = `${Math.max(0, headerHeight + extraOffset)}px`;
    });
  }, { passive: true });

  // Scroll suave ao clicar no menu
  menu.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    const el = document.getElementById(a.dataset.id);
    if (el) {
      const rect = el.getBoundingClientRect();
      const targetY = window.pageYOffset + rect.top - headerHeight - extraOffset;
      window.scrollTo({ top: Math.max(0, Math.round(targetY)), behavior: 'smooth' });
      history.replaceState(null, '', `#${a.dataset.id}`);
    }
  });

  // Corrige hash ao carregar a página
  if (location.hash) {
    const id = location.hash.substring(1);
    const el = document.getElementById(id);
    if (el) {
      setTimeout(() => {
        const rect = el.getBoundingClientRect();
        const targetY = window.pageYOffset + rect.top - headerHeight - extraOffset;
        window.scrollTo({ top: Math.max(0, Math.round(targetY)), behavior: 'smooth' });
      }, 60);
    }
  }

  // Atualização de âncora ativa (considera intervalo entre headings)
  function updateActive() {
    const detectionOffset = 100; // quanto antes ativar o heading
    const scrollY = window.scrollY + headerHeight - detectionOffset; // SUBTRAIR o offset
    let activeId = '';

    for (let i = 0; i < headings.length; i++) {
      const current = headings[i];
      const next = headings[i + 1];
      const currentTop = current.offsetTop;
      const nextTop = next ? next.offsetTop : Infinity;

      if (scrollY >= currentTop && scrollY < nextTop) {
        activeId = current.id;
        break;
      }
    }

    menu.querySelectorAll('a').forEach(a => {
      a.classList.toggle('active', a.dataset.id === activeId);
    });
  }

  updateActive();
  window.addEventListener('scroll', updateActive, { passive: true });
});