define([
    'jquery',
    'slick'
], function($) {
    'use strict';

    $.widget('ltheme.slickSlider', {
        options: {
            slidesToShow: 4,
            responsive: [
                {
                    breakpoint: 1024,
                    settings: {
                        slidesToShow: 3
                    }
                },
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 2
                    }
                }
            ]
        },

        _create: function() {
            this._initSlider();
            this._bindEvents();
        },

        _initSlider: function() {
            var $slider = this.element.find('[data-role="product-list"]');
            
            $slider.slick({
                slidesToShow: this.options.slidesToShow,
                responsive: this.options.responsive,
                accessibility: true,
                arrows: false,
                dots: false,
                infinite: false,
                onInit: this._handleSliderInit.bind(this),
                beforeChange: this._handleBeforeChange.bind(this),
                afterChange: this._handleAfterChange.bind(this)
            });
        },

        _handleSliderInit: function(event, slick) {
            this._updateSlideAccessibility(slick);
            this._updateArrowStates(slick);
        },

        _handleBeforeChange: function(event, slick, currentSlide, nextSlide) {
            $(slick.$slides).attr('aria-hidden', 'true')
                           .find('[tabindex]').attr('tabindex', '-1');
        },

        _handleAfterChange: function(event, slick, currentSlide) {
            this._updateSlideAccessibility(slick);
            this._updateArrowStates(slick);
        },

        _updateSlideAccessibility: function(slick) {
            var $slides = $(slick.$slides);
            var $currentSlide = $slides.eq(slick.currentSlide);
            
            $slides.attr('aria-hidden', 'true')
                  .find('[tabindex]').attr('tabindex', '-1');
                  
            $currentSlide.attr('aria-hidden', 'false')
                        .find('[tabindex]').attr('tabindex', '0');
        },

        _updateArrowStates: function(slick) {
            var $prev = this.element.find('.ltheme-carousel-prev');
            var $next = this.element.find('.ltheme-carousel-next');
            
            $prev.attr('disabled', slick.currentSlide === 0);
            $next.attr('disabled', slick.currentSlide >= slick.slideCount - slick.options.slidesToShow);
        },

        _bindEvents: function() {
            var self = this;
            var $slider = this.element.find('[data-role="product-list"]');
            
            this.element.on('click', '.ltheme-carousel-prev', function() {
                $slider.slick('slickPrev');
            });
            
            this.element.on('click', '.ltheme-carousel-next', function() {
                $slider.slick('slickNext');
            });
            
            // Keyboard navigation
            this.element.on('keydown', '[tabindex="0"]', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    $(this).trigger('click');
                }
            });
        }
    });

    return $.ltheme.slickSlider;
});