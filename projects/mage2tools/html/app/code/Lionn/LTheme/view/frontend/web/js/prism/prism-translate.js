document.addEventListener('DOMContentLoaded', function () {
    const lang = document.documentElement.lang?.toLowerCase() || 'en-us';

    const traducoes = {
        'pt-br': { copy: 'Copiar', copied: 'Copiado!' },
        'en-us': { copy: 'Copy', copied: 'Copied!' },
        'es-es': { copy: 'Copiar', copied: '¡Copiado!' },
        'ja-jp': { copy: 'コピー', copied: 'コピーされました！' }
    };

    const t = traducoes[lang] || traducoes['en-us'];

    function traduzirBotoes() {
        const botoes = document.querySelectorAll('.toolbar-item button');

        botoes.forEach((botao) => {
            if (!botao.dataset.translated) {
                botao.textContent = t.copy;
                botao.dataset.translated = "true";

                // Substitui o texto ao clicar
                botao.addEventListener('click', () => {
                    setTimeout(() => {
                        botao.textContent = t.copied;
                        setTimeout(() => {
                            botao.textContent = t.copy;
                        }, 1500);
                    }, 50);
                });
            }
        });
    }

    // Espera o Prism carregar os botões
    setTimeout(traduzirBotoes, 600);
});
