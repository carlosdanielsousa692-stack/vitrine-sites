document.addEventListener('DOMContentLoaded', function () {
    'use strict';

    // Spinner
    var spinner = document.getElementById('spinner');
    if (spinner) {
        setTimeout(function () {
            spinner.classList.remove('show');
        }, 1);
    }

    // Initiate WOW.js
    if (typeof window.WOW === 'function') {
        new window.WOW().init();
    }

    // Sticky Navbar & Back-to-Top Visibility
    var navbar = document.querySelector('.navbar');
    var backToTop = document.querySelector('.back-to-top');

    function handleScroll() {
        var scrollY = window.scrollY || window.pageYOffset;

        if (navbar) {
            if (scrollY > 45) {
                navbar.classList.add('sticky-top', 'shadow-sm');
            } else {
                navbar.classList.remove('sticky-top', 'shadow-sm');
            }
        }

        if (backToTop) {
            if (scrollY > 300) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Fast Smooth Back-to-Top Click
    if (backToTop) {
        backToTop.addEventListener('click', function (e) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Contact Form Submission Feedback
    var form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var feedback = document.getElementById('formFeedback');
            if (feedback) {
                feedback.style.display = 'block';
            }
            form.reset();
        });
    }

    // Auto-Collapse Mobile Navbar on Click
    var navCollapse = document.getElementById('navbarCollapse');
    if (navCollapse && window.bootstrap) {
        var navLinks = navCollapse.querySelectorAll('.nav-link, .btn');
        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                if (navCollapse.classList.contains('show')) {
                    var bsCollapse = bootstrap.Collapse.getInstance(navCollapse) || new bootstrap.Collapse(navCollapse, { toggle: false });
                    bsCollapse.hide();
                }
            });
        });
    }

    // Prevent Jump on Placeholder Links (#)
    var placeholderLinks = document.querySelectorAll('a[href="#"]');
    placeholderLinks.forEach(function (link) {
        if (!link.classList.contains('back-to-top')) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
            });
        }
    });
});
