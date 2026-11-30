(function () {
  'use strict';

  function init() {
    var headerNavbar = document.querySelector('.header_navbar');
    var backToTopBtn = document.querySelector('.back-to-top');
    var navToggler = document.querySelector('.navbar-toggler');
    var navCollapse = document.getElementById('navbarSupportedContent');
    var navItems = document.querySelectorAll('#nav .nav-item');
    var sectionIds = ['home', 'about', 'practice', 'contact'];

    function closeMobileMenu() {
      if (navToggler) {
        navToggler.classList.remove('active');
        navToggler.setAttribute('aria-expanded', 'false');
      }
      if (navCollapse) {
        navCollapse.classList.remove('show');
      }
    }

    // Sticky navbar, back-to-top visibility & active section highlight
    function handleScroll() {
      var scrollPos = window.scrollY || window.pageYOffset || 0;

      if (headerNavbar) {
        if (scrollPos > 20) {
          headerNavbar.classList.add('sticky');
        } else {
          headerNavbar.classList.remove('sticky');
        }
      }

      if (backToTopBtn) {
        backToTopBtn.style.display = scrollPos > 600 ? 'block' : 'none';
      }

      var activeId = null;
      for (var i = 0; i < sectionIds.length; i++) {
        var sectionEl = document.getElementById(sectionIds[i]);
        if (sectionEl) {
          var top = sectionEl.offsetTop - 85;
          var height = sectionEl.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            activeId = sectionIds[i];
            break;
          }
        }
      }

      if (activeId) {
        for (var j = 0; j < navItems.length; j++) {
          var link = navItems[j].querySelector('a');
          var href = link ? link.getAttribute('href') : '';
          if (href === '#' + activeId) {
            navItems[j].classList.add('active');
          } else {
            navItems[j].classList.remove('active');
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Mobile navbar toggle
    if (navToggler && navCollapse) {
      navToggler.addEventListener('click', function () {
        var isOpen = navToggler.classList.toggle('active');
        navCollapse.classList.toggle('show', isOpen);
        navToggler.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    // Smooth scroll for internal anchor links
    var anchorLinks = document.querySelectorAll('a[href^="#"]');
    for (var k = 0; k < anchorLinks.length; k++) {
      (function (anchor) {
        anchor.addEventListener('click', function (e) {
          var href = anchor.getAttribute('href');
          if (!href || href === '#') {
            return;
          }

          if (anchor.classList.contains('back-to-top')) {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }

          var targetId = href.slice(1);
          var targetEl = document.getElementById(targetId);
          if (targetEl) {
            e.preventDefault();
            closeMobileMenu();
            window.scrollTo({
              top: targetEl.offsetTop - 70,
              behavior: 'smooth'
            });
          }
        });
      })(anchorLinks[k]);
    }

    // Hero Slider (autoplay every 5s + dot indicators)
    var slides = document.querySelectorAll('#home .single_slider');
    var dotItems = document.querySelectorAll('#home .slick-dots li');
    var dotButtons = document.querySelectorAll('#home .slick-dots button');
    var currentSlide = 0;
    var sliderTimer = null;

    function goToSlide(index) {
      if (!slides.length) {
        return;
      }
      currentSlide = ((index % slides.length) + slides.length) % slides.length;

      for (var s = 0; s < slides.length; s++) {
        var isActive = s === currentSlide;
        var slide = slides[s];
        slide.classList.toggle('active', isActive);
        slide.setAttribute('aria-hidden', isActive ? 'false' : 'true');

        var animatedEls = slide.querySelectorAll('.slider_title, .slider_content p, .slider_content .main-btn');
        for (var a = 0; a < animatedEls.length; a++) {
          animatedEls[a].classList.toggle('animated', isActive);
          animatedEls[a].classList.toggle('fadeInUp', isActive);
        }
      }

      for (var d = 0; d < dotItems.length; d++) {
        dotItems[d].classList.toggle('slick-active', d === currentSlide);
      }
    }

    function startSliderAutoplay() {
      if (slides.length < 2) {
        return;
      }
      if (sliderTimer) {
        clearInterval(sliderTimer);
      }
      sliderTimer = setInterval(function () {
        goToSlide(currentSlide + 1);
      }, 5000);
    }

    for (var b = 0; b < dotButtons.length; b++) {
      (function (idx) {
        dotButtons[idx].addEventListener('click', function () {
          goToSlide(idx);
          startSliderAutoplay();
        });
      })(b);
    }

    if (slides.length > 0) {
      goToSlide(0);
      startSliderAutoplay();
    }

    // Contact Form Validation & Submission (preserves Netlify Forms / external endpoint support)
    var contactForm = document.getElementById('contact-form');
    var statusWrapper = document.getElementById('form-status-wrapper');
    var statusMessage = document.getElementById('form-status-message');
    var submitButton = contactForm ? contactForm.querySelector('button[type="submit"]') : null;

    function showFormStatus(type, message) {
      if (!statusWrapper || !statusMessage) {
        return;
      }
      statusMessage.className = 'form-message ' + type;
      statusMessage.textContent = message;
      statusWrapper.hidden = false;
    }

    function clearFormStatus() {
      if (!statusWrapper || !statusMessage) {
        return;
      }
      statusMessage.className = 'form-message';
      statusMessage.textContent = '';
      statusWrapper.hidden = true;
    }

    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var nameInput = contactForm.querySelector('input[name="name"]');
        var phoneInput = contactForm.querySelector('input[name="phone"]');
        var messageInput = contactForm.querySelector('textarea[name="message"]');

        var nameVal = nameInput ? nameInput.value.trim() : '';
        var phoneVal = phoneInput ? phoneInput.value.trim() : '';
        var messageVal = messageInput ? messageInput.value.trim() : '';

        if (!nameVal || !phoneVal || !messageVal) {
          showFormStatus(
            'error',
            'Por favor, preencha todos os campos obrigatórios (Nome, Número e Mensagem).'
          );
          return;
        }

        var phoneDigits = phoneVal.replace(/\D/g, '');
        if (phoneDigits.length < 8) {
          showFormStatus(
            'error',
            'Por favor, insira um número de telefone válido com DDD.'
          );
          return;
        }

        if (window.location.protocol === 'file:') {
          showFormStatus(
            'error',
            'Envio indisponível ao abrir localmente via arquivo. Em hospedagem estática (como GitHub Pages), configure um serviço externo de formulários (ex.: Formspree) ou publique na Netlify.'
          );
          return;
        }

        clearFormStatus();
        if (submitButton) {
          submitButton.disabled = true;
          submitButton.textContent = 'Enviando...';
        }

        var encoded = new URLSearchParams({
          'form-name': 'contato',
          name: nameVal,
          phone: phoneVal,
          message: messageVal
        }).toString();

        var endpoint = contactForm.getAttribute('action') || window.location.pathname || '/';

        fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Accept: 'application/json'
          },
          body: encoded
        })
          .then(function (response) {
            if (!response.ok) {
              throw new Error('HTTP ' + response.status);
            }
            showFormStatus(
              'success',
              'Obrigado! Sua mensagem foi enviada com sucesso. Nossa equipe entrará em contato em breve.'
            );
            contactForm.reset();
          })
          .catch(function () {
            showFormStatus(
              'error',
              'Não foi possível enviar sua mensagem agora. Em hospedagem estática como GitHub Pages, é necessário integrar um serviço externo (ex.: Formspree) no atributo action do formulário.'
            );
          })
          .finally(function () {
            if (submitButton) {
              submitButton.disabled = false;
              submitButton.textContent = 'Enviar Mensagem';
            }
          });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
