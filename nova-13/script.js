(function () {
  'use strict';

  /**
   * Opcional: para envio real do formulário em hospedagem estática (GitHub Pages),
   * informe o endpoint de um serviço externo (ex.: Formspree, Getform, Basin).
   * Exemplo: 'https://formspree.io/f/seu-id-aqui'
   */
  var FORM_ENDPOINT = '';

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Preloader fade-out
    var preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.style.transition = 'opacity 0.3s ease-out';
      setTimeout(function () {
        preloader.style.opacity = '0';
        setTimeout(function () {
          preloader.style.display = 'none';
        }, 300);
      }, 350);
    }

    // 2. Inicialização segura do WOW.js
    setTimeout(function () {
      if (typeof window.WOW === 'function') {
        try {
          new window.WOW().init();
        } catch (err) {
          // Ignora se já inicializado
        }
      }
    }, 300);

    // 3. Navbar sticky, botão voltar ao topo e scrollspy ativo
    var header = document.getElementById('main-header');
    var scrollTopBtn = document.getElementById('scroll-top');
    var navLinks = document.querySelectorAll('#nav6 .page-scroll');
    var sectionIds = ['home', 'feature', 'about', 'contact'];

    function setActiveNav(sectionId) {
      for (var i = 0; i < navLinks.length; i++) {
        var link = navLinks[i];
        if (link.getAttribute('href') === '#' + sectionId) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    }

    function handleScroll() {
      var scrollPos =
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;

      if (header) {
        if (scrollPos > 20) {
          header.classList.add('sticky');
        } else {
          header.classList.remove('sticky');
        }
      }

      if (scrollTopBtn) {
        scrollTopBtn.style.display = scrollPos > 80 ? 'flex' : 'none';
      }

      for (var i = 0; i < sectionIds.length; i++) {
        var id = sectionIds[i];
        var el = document.getElementById(id);
        if (el) {
          var offsetTop = el.offsetTop - 120;
          var offsetBottom = offsetTop + el.offsetHeight;
          if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
            setActiveNav(id);
            break;
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // 4. Menu mobile toggle e fechamento ao navegar
    var navbarToggler = document.getElementById('navbar-toggler');
    var navbarCollapse = document.getElementById('navbarSupportedContent6');

    function closeMobileNav() {
      if (navbarToggler) {
        navbarToggler.classList.remove('active');
        navbarToggler.setAttribute('aria-expanded', 'false');
      }
      if (navbarCollapse) {
        navbarCollapse.classList.remove('show');
      }
    }

    if (navbarToggler && navbarCollapse) {
      navbarToggler.addEventListener('click', function () {
        var isOpen = navbarCollapse.classList.toggle('show');
        navbarToggler.classList.toggle('active', isOpen);
        navbarToggler.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    }

    var sectionAnchors = document.querySelectorAll('a[href^="#"]');
    for (var j = 0; j < sectionAnchors.length; j++) {
      sectionAnchors[j].addEventListener('click', function () {
        var href = this.getAttribute('href');
        if (href && href.length > 1) {
          var targetId = href.slice(1);
          if (sectionIds.indexOf(targetId) !== -1) {
            closeMobileNav();
            setActiveNav(targetId);
          }
        }
      });
    }

    // 5. Carrossel automático de imagens do Hero (crossfade a cada 4,5s)
    var heroSlides = document.querySelectorAll('.hero-slide-img');
    var heroDots = document.querySelectorAll('.hero-slide-dot');
    var currentSlide = 0;
    var heroInterval = null;

    function showHeroSlide(index) {
      if (!heroSlides.length) return;
      currentSlide = (index + heroSlides.length) % heroSlides.length;

      for (var i = 0; i < heroSlides.length; i++) {
        heroSlides[i].classList.toggle('is-active', i === currentSlide);
      }
      for (var k = 0; k < heroDots.length; k++) {
        var isActive = k === currentSlide;
        heroDots[k].classList.toggle('active', isActive);
        heroDots[k].setAttribute('aria-pressed', isActive ? 'true' : 'false');
      }
    }

    function startHeroSlider() {
      if (heroSlides.length <= 1) return;
      if (heroInterval) clearInterval(heroInterval);
      heroInterval = setInterval(function () {
        showHeroSlide(currentSlide + 1);
      }, 4500);
    }

    for (var d = 0; d < heroDots.length; d++) {
      (function (dotIndex) {
        heroDots[dotIndex].addEventListener('click', function () {
          showHeroSlide(dotIndex);
          startHeroSlider();
        });
      })(d);
    }

    startHeroSlider();

    // 6. Botão Voltar ao Topo
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // 7. Botão Flutuante do WhatsApp (sem número vinculado ainda)
    var whatsappBtn = document.getElementById('whatsapp-float');
    if (whatsappBtn) {
      whatsappBtn.addEventListener('click', function (e) {
        if (whatsappBtn.getAttribute('href') === '#whatsapp') {
          e.preventDefault();
        }
      });
    }

    // 8. Formulário de Contato (validação local + suporte opcional a endpoint externo)
    var contactForm = document.getElementById('contact-form');
    var formErrorBox = document.getElementById('contact-form-error');
    var formInfoBox = document.getElementById('contact-form-info');
    var formSuccessBox = document.getElementById('contact-form-success');
    var formSuccessTitle = document.getElementById('contact-success-title');
    var formSubmitBtn = document.getElementById('contact-submit-btn');
    var formSubmitText = document.getElementById('contact-submit-text');
    var resetSuccessBtn = document.getElementById('contact-reset-btn');

    function hideAlerts() {
      if (formErrorBox) {
        formErrorBox.classList.add('d-none');
        formErrorBox.textContent = '';
      }
      if (formInfoBox) {
        formInfoBox.classList.add('d-none');
        formInfoBox.textContent = '';
      }
    }

    function showError(msg) {
      hideAlerts();
      if (formErrorBox) {
        formErrorBox.textContent = msg;
        formErrorBox.classList.remove('d-none');
      }
    }

    function showInfo(msg) {
      hideAlerts();
      if (formInfoBox) {
        formInfoBox.textContent = msg;
        formInfoBox.classList.remove('d-none');
      }
    }

    if (resetSuccessBtn && contactForm && formSuccessBox) {
      resetSuccessBtn.addEventListener('click', function () {
        formSuccessBox.classList.add('d-none');
        contactForm.classList.remove('d-none');
        hideAlerts();
      });
    }

    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        hideAlerts();

        var nameInput = document.getElementById('name');
        var emailInput = document.getElementById('email');
        var numberInput = document.getElementById('number');
        var subjectInput = document.getElementById('subject');
        var messageInput = document.getElementById('message');

        var nameVal = nameInput ? nameInput.value.trim() : '';
        var emailVal = emailInput ? emailInput.value.trim() : '';
        var numberVal = numberInput ? numberInput.value.trim() : '';
        var subjectVal = subjectInput ? subjectInput.value.trim() : '';
        var messageVal = messageInput ? messageInput.value.trim() : '';

        if (!nameVal || !emailVal || !messageVal) {
          showError('Por favor, preencha os campos obrigatórios (Nome, E-mail e Mensagem).');
          return;
        }

        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailVal)) {
          showError('Por favor, informe um endereço de e-mail válido.');
          return;
        }

        if (!FORM_ENDPOINT) {
          showInfo(
            'Formulário validado! Como este site é 100% estático (HTML/CSS/JS), configure um serviço externo (ex.: Formspree ou EmailJS) em script.js para habilitar o envio real de mensagens.'
          );
          return;
        }

        if (formSubmitBtn) {
          formSubmitBtn.disabled = true;
          formSubmitBtn.classList.add('is-submitting');
        }
        if (formSubmitText) {
          formSubmitText.textContent = 'Enviando...';
        }

        var payload = {
          name: nameVal,
          email: emailVal,
          number: numberVal,
          subject: subjectVal,
          message: messageVal,
        };

        fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        })
          .then(function (response) {
            if (!response.ok) {
              throw new Error('Falha ao enviar');
            }
            contactForm.reset();
            contactForm.classList.add('d-none');
            if (formSuccessTitle) {
              formSuccessTitle.textContent =
                'Mensagem enviada com sucesso! Nossa equipe entrará em contato em breve.';
            }
            if (formSuccessBox) {
              formSuccessBox.classList.remove('d-none');
            }
          })
          .catch(function () {
            showError(
              'Não foi possível enviar a mensagem no momento. Verifique o endpoint configurado ou tente novamente mais tarde.'
            );
          })
          .finally(function () {
            if (formSubmitBtn) {
              formSubmitBtn.disabled = false;
              formSubmitBtn.classList.remove('is-submitting');
            }
            if (formSubmitText) {
              formSubmitText.textContent = 'Enviar Mensagem';
            }
          });
      });
    }
  });
})();
