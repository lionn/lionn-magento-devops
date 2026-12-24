document.addEventListener('DOMContentLoaded', () => {
  const main = document.querySelector('main#maincontent');
  if (!main || main.querySelector('.anchor-menu-container')) return;

  const headings = Array.from(main.querySelectorAll('h1, h2, h3')).filter(h => {
    const isInCode = h.closest('pre, code, .highlight, .prism-code, .code-toolbar');
    return h.id && h.offsetParent && !isInCode;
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

  // Scroll suave
  menu.addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    const el = document.getElementById(a.dataset.id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 90, behavior: 'smooth' });
    }
  });

  // Atualização de âncora ativa
  function updateActive() {
    const scrollY = window.scrollY + 100;
    let activeId = '';
    for (const h of headings) {
      if (h.offsetTop <= scrollY) {
        activeId = h.id;
      }
    }
    menu.querySelectorAll('a').forEach(a => {
      a.classList.toggle('active', a.dataset.id === activeId);
    });
  }

  updateActive();
  window.addEventListener('scroll', updateActive, { passive: true });
});
