document.addEventListener('DOMContentLoaded', function () {
    // Remove a classe de loading do <html> e adiciona a classe js-loaded
    document.documentElement.classList.remove('js-loading');
    document.documentElement.classList.add('js-loaded');
});
