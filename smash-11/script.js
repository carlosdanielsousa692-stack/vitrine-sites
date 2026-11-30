(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    /* ====== 1. PRELOADER ====== */
    var preloaderEl = document.getElementById('preloader');
    if (preloaderEl) {
      window.setTimeout(function () {
        preloaderEl.classList.add('is-hidden');
      }, 450);
    }

    /* ====== 2. ANO ATUAL NO RODAPÉ ====== */
    var yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }

    /* ====== 3. MENU FIXO, SEÇÃO ATIVA E BOTÃO VOLTAR AO TOPO ====== */
    var navbarArea = document.querySelector('.navbar-area');
    var navbarToggler = document.querySelector('.navbar-toggler');
    var navbarCollapse = document.getElementById('navbarTwo');
    var navItems = document.querySelectorAll('.navbar-nav .nav-item');
    var backToTopBtn = document.getElementById('back-to-top');
    var sectionIds = ['home', 'about', 'services', 'contact'];

    function setActiveNavItem(sectionId) {
      navItems.forEach(function (item) {
        if (item.getAttribute('data-section') === sectionId) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    }

    function setNavOpen(open) {
      if (!navbarToggler || !navbarCollapse) return;
      if (open) {
        navbarToggler.classList.add('active');
        navbarToggler.setAttribute('aria-expanded', 'true');
        navbarCollapse.classList.add('show');
      } else {
        navbarToggler.classList.remove('active');
        navbarToggler.setAttribute('aria-expanded', 'false');
        navbarCollapse.classList.remove('show');
      }
    }

    if (navbarToggler && navbarCollapse) {
      navbarToggler.addEventListener('click', function () {
        var isOpen = navbarCollapse.classList.contains('show');
        setNavOpen(!isOpen);
      });
    }

    function handleScroll() {
      var scrollPos = window.scrollY || window.pageYOffset || 0;

      if (navbarArea) {
        if (scrollPos >= 20) {
          navbarArea.classList.add('sticky');
        } else {
          navbarArea.classList.remove('sticky');
        }
      }

      if (backToTopBtn) {
        if (scrollPos > 600) {
          backToTopBtn.classList.add('is-visible');
        } else {
          backToTopBtn.classList.remove('is-visible');
        }
      }

      for (var i = 0; i < sectionIds.length; i++) {
        var id = sectionIds[i];
        var el = document.getElementById(id);
        if (el) {
          var top = el.offsetTop - 85;
          var height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveNavItem(id);
            break;
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    /* ====== 4. ROLAGEM SUAVE DE ÂNCORAS ====== */
    var scrollLinks = document.querySelectorAll('[data-scroll-target]');
    scrollLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        var targetId = link.getAttribute('data-scroll-target');
        setNavOpen(false);
        if (!targetId) return;

        var targetEl = document.getElementById(targetId);
        if (targetEl) {
          var topOffset = targetId === 'home' ? 0 : targetEl.offsetTop - 70;
          window.scrollTo({
            top: topOffset,
            behavior: 'smooth',
          });
          setActiveNavItem(targetId);
        }
      });
    });

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function () {
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        });
      });
    }

    /* ====== 5. SLIDER HERO (#carouselThree) ====== */
    var heroSlides = document.querySelectorAll('#carouselThree .carousel-item');
    var heroIndicators = document.querySelectorAll('#carouselThree .carousel-indicators li');
    var heroPrevBtn = document.getElementById('hero-prev');
    var heroNextBtn = document.getElementById('hero-next');
    var currentSlide = 0;
    var heroTimer = null;

    function showHeroSlide(index) {
      if (!heroSlides.length) return;
      currentSlide = (index + heroSlides.length) % heroSlides.length;

      heroSlides.forEach(function (slide, idx) {
        slide.classList.toggle('active', idx === currentSlide);
      });

      heroIndicators.forEach(function (dot, idx) {
        dot.classList.toggle('active', idx === currentSlide);
      });
    }

    function resetHeroAutoplay() {
      if (heroTimer) {
        window.clearInterval(heroTimer);
      }
      heroTimer = window.setInterval(function () {
        showHeroSlide(currentSlide + 1);
      }, 5500);
    }

    if (heroPrevBtn) {
      heroPrevBtn.addEventListener('click', function () {
        showHeroSlide(currentSlide - 1);
        resetHeroAutoplay();
      });
    }

    if (heroNextBtn) {
      heroNextBtn.addEventListener('click', function () {
        showHeroSlide(currentSlide + 1);
        resetHeroAutoplay();
      });
    }

    heroIndicators.forEach(function (dot, idx) {
      dot.addEventListener('click', function () {
        showHeroSlide(idx);
        resetHeroAutoplay();
      });
    });

    if (heroSlides.length > 1) {
      resetHeroAutoplay();
    }

    /* ====== 6. CARROSSEL CIRCULAR DE SERVIÇOS ====== */
    var servicesWrapper = document.querySelector('.services-marquee-wrapper');
    var servicesTrack = document.getElementById('services-track');
    var servicesPrevBtn = document.getElementById('services-prev');
    var servicesNextBtn = document.getElementById('services-next');
    var animatingDirection = null;
    var clickQueue = [];
    var transitionTimer = null;
    var touchStartX = null;

    function getCardStepWidth() {
      if (!servicesTrack || servicesTrack.children.length < 2) return 364;
      var first = servicesTrack.children[0];
      var second = servicesTrack.children[1];
      var step = second.offsetLeft - first.offsetLeft;
      return step > 0 ? step : 364;
    }

    function finishServiceSlide() {
      var dir = animatingDirection;
      if (!dir || !servicesTrack) return;

      animatingDirection = null;
      if (transitionTimer) {
        window.clearTimeout(transitionTimer);
        transitionTimer = null;
      }

      servicesTrack.style.transition = 'none';
      if (dir === 'right') {
        servicesTrack.style.transform = 'translateX(0px)';
        if (servicesTrack.firstElementChild) {
          servicesTrack.appendChild(servicesTrack.firstElementChild);
        }
      }

      if (clickQueue.length > 0) {
        var nextDir = clickQueue.shift();
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () {
            runServiceSlide(nextDir);
          });
        });
      }
    }

    function runServiceSlide(direction) {
      if (!servicesTrack) return;
      var stepPx = getCardStepWidth();
      animatingDirection = direction;

      if (direction === 'right') {
        servicesTrack.style.transition = 'transform 0.32s cubic-bezier(0.25, 0.8, 0.25, 1)';
        servicesTrack.style.transform = 'translateX(-' + stepPx + 'px)';
      } else {
        servicesTrack.style.transition = 'none';
        servicesTrack.style.transform = 'translateX(-' + stepPx + 'px)';
        if (servicesTrack.lastElementChild) {
          servicesTrack.insertBefore(servicesTrack.lastElementChild, servicesTrack.firstElementChild);
        }

        window.requestAnimationFrame(function () {
          void servicesTrack.offsetWidth;
          window.requestAnimationFrame(function () {
            if (animatingDirection !== 'left') return;
            servicesTrack.style.transition = 'transform 0.32s cubic-bezier(0.25, 0.8, 0.25, 1)';
            servicesTrack.style.transform = 'translateX(0px)';
          });
        });
      }

      if (transitionTimer) {
        window.clearTimeout(transitionTimer);
      }
      transitionTimer = window.setTimeout(finishServiceSlide, 440);
    }

    function scrollServices(direction) {
      if (animatingDirection) {
        if (clickQueue.length < 3) {
          clickQueue.push(direction);
        }
        return;
      }
      runServiceSlide(direction);
    }

    if (servicesTrack) {
      servicesTrack.addEventListener('transitionend', function (e) {
        if (e.target === servicesTrack && e.propertyName === 'transform') {
          finishServiceSlide();
        }
      });
    }

    if (servicesPrevBtn) {
      servicesPrevBtn.addEventListener('click', function () {
        scrollServices('left');
      });
    }

    if (servicesNextBtn) {
      servicesNextBtn.addEventListener('click', function () {
        scrollServices('right');
      });
    }

    if (servicesWrapper) {
      servicesWrapper.addEventListener(
        'touchstart',
        function (e) {
          if (e.touches && e.touches.length > 0) {
            touchStartX = e.touches[0].clientX;
          }
        },
        { passive: true }
      );

      servicesWrapper.addEventListener(
        'touchend',
        function (e) {
          if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
          var diff = touchStartX - e.changedTouches[0].clientX;
          touchStartX = null;
          if (Math.abs(diff) > 40) {
            scrollServices(diff > 0 ? 'right' : 'left');
          }
        },
        { passive: true }
      );
    }

    /* ====== 7. VALIDAÇÃO DO FORMULÁRIO DE CONTATO ====== */
    var contactForm = document.getElementById('contact-form');
    var formFeedback = document.getElementById('form-feedback');

    function setFormFeedback(type, message) {
      if (!formFeedback) return;
      formFeedback.className = 'form-message' + (type ? ' ' + type : '');
      formFeedback.textContent = message || '';
    }

    if (contactForm) {
      var formFields = contactForm.querySelectorAll('input, textarea');
      formFields.forEach(function (field) {
        field.addEventListener('input', function () {
          if (formFeedback && formFeedback.textContent) {
            setFormFeedback('', '');
          }
        });
      });

      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        var nameInput = contactForm.querySelector('input[name="name"]');
        var phoneInput = contactForm.querySelector('input[name="phone"]');
        var messageInput = contactForm.querySelector('textarea[name="massage"]');

        var nameVal = nameInput ? nameInput.value.trim() : '';
        var phoneVal = phoneInput ? phoneInput.value.trim() : '';
        var messageVal = messageInput ? messageInput.value.trim() : '';

        if (!nameVal || !phoneVal || !messageVal) {
          setFormFeedback('error', 'Por favor, preencha todos os campos obrigatórios.');
          return;
        }

        var phoneDigits = phoneVal.replace(/\D/g, '');
        if (phoneDigits.length < 8) {
          setFormFeedback('error', 'Por favor, informe um número de telefone válido.');
          return;
        }

        setFormFeedback(
          'info',
          'Dados validados! Para concluir o envio automático de mensagens em site estático, conecte um serviço externo de formulário (ex.: Formspree ou Web3Forms) ou um servidor de backend ao formulário.'
        );
      });
    }
  });
})();
