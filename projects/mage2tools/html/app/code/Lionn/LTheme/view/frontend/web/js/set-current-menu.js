require(['jquery'], function ($) {
  $(document).ready(function () {
    var currentPath = window.location.pathname.replace(/\/$/, '');

    function applyCurrentClass() {
      $('.ammenu-link').each(function () {
        var href = $(this).attr('href');
        if (!href) return;

        var linkPath = $('<a>').attr('href', href)[0].pathname.replace(/\/$/, '');

        if (currentPath.indexOf(linkPath) === 0 && linkPath !== '/') {
          $(this).addClass('-current');
        }
      });
    }

    // Aplica a classe uma vez no carregamento
    applyCurrentClass();

    // Observa mudanças no DOM do menu principal
    var menu = document.querySelector('.ammenu-items');
    if (menu) {
      var observer = new MutationObserver(function () {
        applyCurrentClass();
      });

      observer.observe(menu, {
        childList: true,
        subtree: true
      });
    }
  });
});
