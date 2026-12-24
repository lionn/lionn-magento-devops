// app/code/Lionn/LTheme/view/frontend/web/js/algolia-lazy-load.js

define(['jquery', 'domReady!'], function($) {
    'use strict';
    
    return {
        init: function(config) {
            $(document).on('click focus', config.searchTrigger, function() {
                if (!window.algoliaLoaded) {
                    require([config.algoliaScript], function() {
                        // Inicialização do Algolia pode vir aqui
                        window.algoliaLoaded = true;
                    });
                }
            });
        }
    };
});