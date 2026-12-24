define(['jquery', 'mage/translate'], function ($) {
    'use strict';

    return function (target) {
        target.getHeaderHtml = function ({html, items}) {
            return html`<div class="aa-SourceHeader">${$.mage.__('Pages')}</div>`;
        };

        return target;
    };
});