define(['jquery', 'mage/translate'], function ($) {
    'use strict';

    return function (Component) {
        return Component.extend({

            renderAutocomplete: function (params, root) {
                this._super(params, root);

                // Traduz imediatamente a palavra PAGES (resolve a primeira vez)
                this.translatePages();

                // Continua observando (resolve o re-render)
                this.observePagesHeader();
            },

            translatePages: function () {
                $('.aa-SourceHeader').each(function () {
                    let text = $(this).text().trim().toLowerCase();

                    if (text.includes('pages')) {
                        $(this).text($.mage.__('Pages'));
                    }
                });
            },

            observePagesHeader: function () {
                if (this._observerInitialized) return;

                this._observerInitialized = true;

                const observer = new MutationObserver(() => {
                    this.translatePages();
                });

                observer.observe(document.body, {
                    childList: true,
                    subtree: true
                });
            }

        });
    };
});