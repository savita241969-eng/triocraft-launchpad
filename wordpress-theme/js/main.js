/**
 * Triocraft Media Theme Scripts
 */

(function($) {
    'use strict';

    // Smooth Scroll for anchor links
    $('a[href*="#"]:not([href="#"])').click(function() {
        if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
            var target = $(this.hash);
            target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
            if (target.length) {
                $('html, body').animate({
                    scrollTop: target.offset().top - 80
                }, 1000);
                return false;
            }
        }
    });

    // Sticky Header
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $('.site-header').addClass('scrolled');
        } else {
            $('.site-header').removeClass('scrolled');
        }
    });

    // Mobile Menu Toggle
    $('.mobile-menu-toggle').click(function() {
        $('.mobile-menu').slideToggle();
        $(this).toggleClass('active');
    });

    // Close mobile menu when link clicked
    $('.mobile-menu a').click(function() {
        $('.mobile-menu').slideUp();
        $('.mobile-menu-toggle').removeClass('active');
    });

    // Animation on Scroll
    function checkVisibility() {
        $('.fade-in-up').each(function() {
            var elementTop = $(this).offset().top;
            var viewportBottom = $(window).scrollTop() + $(window).height();
            
            if (elementTop < viewportBottom - 100) {
                $(this).addClass('visible');
            }
        });
    }

    $(window).scroll(checkVisibility);
    checkVisibility();

    // Contact Form Success Message
    if (window.location.href.indexOf('contact=success') > -1) {
        alert('Thank you for your message! We will get back to you soon.');
        // Remove the query parameter
        window.history.replaceState({}, document.title, window.location.pathname);
    }

})(jQuery);
