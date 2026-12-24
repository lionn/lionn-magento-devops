// Técnica avançada para evitar FOUC
document.addEventListener('readystatechange', (event) => {
    if (event.target.readyState === 'interactive') {
        // Esconde o conteúdo temporariamente
        document.documentElement.style.visibility = 'hidden';
    }
    
    if (event.target.readyState === 'complete') {
        // Carrega CSS não-crítico
        const loadCSS = (url) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = url;
            document.head.appendChild(link);
            return new Promise(res => link.onload = res);
        };

        // Lista de CSS a carregar (adaptar para seus arquivos)
       // const styles = [
       //     '{{view url="frontend/Lionn/lionn-theme/pt_BR/css/styles-m.css"}}',
      //      '{{view url="frontend/Lionn/lionn-theme/pt_BR/css/styles-l.css"}}'
     //   ];

        // Carrega sequencialmente e mostra o conteúdo
        styles.reduce((p, url) => p.then(() => loadCSS(url)), Promise.resolve())
            .then(() => {
                document.documentElement.style.visibility = 'visible';
                document.documentElement.classList.add('css-loaded');
            });
    }
});