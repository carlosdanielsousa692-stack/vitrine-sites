(function () {
  'use strict';

  function initLandingPage() {
    var navbar = document.querySelector('.navgition');
    var navbarToggler = document.querySelector('.navbar-toggler');
    var navbarCollapse = document.getElementById('navbarOne');
    var navItems = Array.prototype.slice.call(
      document.querySelectorAll('#navbarOne .nav-item')
    );
    var backToTopBtn = document.querySelector('.back-to-top');
    var scrollLinks = Array.prototype.slice.call(
      document.querySelectorAll('[data-scroll-target]')
    );
    var neutralLinks = Array.prototype.slice.call(
      document.querySelectorAll('.navbar-social a, .whatsapp-float')
    );

    // 1. Scroll state: sticky navbar, back-to-top button, active section indicator
    var sections = ['home', 'service', 'pricing', 'contact'];

    function updateOnScroll() {
      var scrollPosition = window.scrollY || window.pageYOffset || 0;

      if (navbar) {
        if (scrollPosition > 10) {
          navbar.classList.add('sticky');
        } else {
          navbar.classList.remove('sticky');
        }
      }

      if (backToTopBtn) {
        backToTopBtn.style.display = scrollPosition > 600 ? 'inline-block' : 'none';
      }

      var activeId = 'home';
      for (var i = sections.length - 1; i >= 0; i--) {
        var sectionEl = document.getElementById(sections[i]);
        if (sectionEl) {
          var rect = sectionEl.getBoundingClientRect();
          if (rect.top <= 140) {
            activeId = sections[i];
            break;
          }
        }
      }

      navItems.forEach(function (item) {
        var link = item.querySelector('a');
        var target = link ? link.getAttribute('data-scroll-target') : '';
        if (target === activeId) {
          item.classList.add('active');
        } else {
          item.classList.remove('active');
        }
      });
    }

    window.addEventListener('scroll', updateOnScroll, { passive: true });
    updateOnScroll();

    // 2. Mobile navigation menu toggle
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

    // 3. Smooth scroll for internal section links
    scrollLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        closeMobileNav();
        var targetId = link.getAttribute('data-scroll-target');
        var targetEl = targetId ? document.getElementById(targetId) : null;
        if (targetEl) {
          var yOffset = -80;
          var y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      });
    });

    // 4. Back to top click
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // 5. Neutral buttons without external links (social icons & WhatsApp placeholder)
    neutralLinks.forEach(function (el) {
      el.addEventListener('click', function (e) {
        e.preventDefault();
      });
    });

    // 6. Hero background crossfade (6000ms)
    var heroSlides = Array.prototype.slice.call(
      document.querySelectorAll('.hero-bg-media .hero-bg-img')
    );
    var activeHeroSlide = 0;

    if (heroSlides.length > 1) {
      setInterval(function () {
        heroSlides[activeHeroSlide].classList.remove('is-active');
        activeHeroSlide = (activeHeroSlide + 1) % heroSlides.length;
        heroSlides[activeHeroSlide].classList.add('is-active');
      }, 6000);
    }

    // 7. Infinite seamless 5-card services carousel
    var track = document.querySelector('.services-carousel-track');
    var prevBtn = document.querySelector('.services-carousel-prev');
    var nextBtn = document.querySelector('.services-carousel-next');
    var dots = Array.prototype.slice.call(
      document.querySelectorAll('.services-carousel-dot')
    );

    if (track) {
      var originalSlides = Array.prototype.slice.call(
        track.querySelectorAll('.service-carousel-slide')
      );
      var totalServiceCards = originalSlides.length;

      if (totalServiceCards > 0) {
        // Clone slides before and after (3x total = 15 slides) for seamless looping
        var beforeFragment = document.createDocumentFragment();
        var afterFragment = document.createDocumentFragment();

        originalSlides.forEach(function (slide) {
          beforeFragment.appendChild(slide.cloneNode(true));
          afterFragment.appendChild(slide.cloneNode(true));
        });

        track.insertBefore(beforeFragment, track.firstChild);
        track.appendChild(afterFragment);

        // Re-bind smooth scroll on any cloned card buttons ("SAIBA MAIS")
        var clonedScrollLinks = Array.prototype.slice.call(
          track.querySelectorAll('[data-scroll-target]')
        );
        clonedScrollLinks.forEach(function (link) {
          if (link.getAttribute('data-scroll-bound') === 'true') return;
          link.setAttribute('data-scroll-bound', 'true');
          link.addEventListener('click', function (e) {
            e.preventDefault();
            closeMobileNav();
            var targetId = link.getAttribute('data-scroll-target');
            var targetEl = targetId ? document.getElementById(targetId) : null;
            if (targetEl) {
              var yOffset = -80;
              var y = targetEl.getBoundingClientRect().top + window.pageYOffset + yOffset;
              window.scrollTo({ top: y, behavior: 'smooth' });
            }
          });
        });

        var serviceTrackIndex = totalServiceCards;
        var visibleServiceCards = 3;

        function computeVisibleCards() {
          if (window.innerWidth < 768) {
            visibleServiceCards = 1;
          } else if (window.innerWidth < 992) {
            visibleServiceCards = 2;
          } else {
            visibleServiceCards = 3;
          }
        }

        function updateDots() {
          var activeDot =
            ((serviceTrackIndex % totalServiceCards) + totalServiceCards) %
            totalServiceCards;
          dots.forEach(function (dot, idx) {
            if (idx === activeDot) {
              dot.classList.add('active');
            } else {
              dot.classList.remove('active');
            }
          });
        }

        function applyCarouselTransform(withTransition) {
          if (!withTransition) {
            track.style.transition = 'none';
          } else {
            track.style.transition = '';
          }
          var translatePct = serviceTrackIndex * (100 / visibleServiceCards);
          track.style.transform = 'translateX(-' + translatePct + '%)';
          updateDots();

          if (!withTransition) {
            requestAnimationFrame(function () {
              requestAnimationFrame(function () {
                track.style.transition = '';
              });
            });
          }
        }

        computeVisibleCards();
        applyCarouselTransform(false);

        window.addEventListener('resize', function () {
          var prevVisible = visibleServiceCards;
          computeVisibleCards();
          if (prevVisible !== visibleServiceCards) {
            applyCarouselTransform(false);
          }
        });

        if (prevBtn) {
          prevBtn.addEventListener('click', function () {
            if (serviceTrackIndex <= 1) {
              serviceTrackIndex = serviceTrackIndex + totalServiceCards - 1;
            } else {
              serviceTrackIndex = serviceTrackIndex - 1;
            }
            applyCarouselTransform(true);
          });
        }

        if (nextBtn) {
          nextBtn.addEventListener('click', function () {
            var maxThreshold =
              totalServiceCards * 2 + (totalServiceCards - visibleServiceCards);
            if (serviceTrackIndex >= maxThreshold) {
              serviceTrackIndex = serviceTrackIndex - totalServiceCards + 1;
            } else {
              serviceTrackIndex = serviceTrackIndex + 1;
            }
            applyCarouselTransform(true);
          });
        }

        track.addEventListener('transitionend', function (e) {
          if (e.target !== track || e.propertyName !== 'transform') return;
          if (serviceTrackIndex >= totalServiceCards * 2) {
            serviceTrackIndex = serviceTrackIndex - totalServiceCards;
            applyCarouselTransform(false);
          } else if (serviceTrackIndex < totalServiceCards) {
            serviceTrackIndex = serviceTrackIndex + totalServiceCards;
            applyCarouselTransform(false);
          }
        });

        dots.forEach(function (dot, idx) {
          dot.addEventListener('click', function () {
            serviceTrackIndex = totalServiceCards + idx;
            applyCarouselTransform(true);
          });
        });
      }
    }

    // 8. Contact form client-side validation (static page — no simulated backend submission)
    var contactForm = document.getElementById('contact-form');
    if (contactForm) {
      var fields = {
        name: contactForm.querySelector('input[name="name"]'),
        email: contactForm.querySelector('input[name="email"]'),
        subject: contactForm.querySelector('input[name="subject"]'),
        phone: contactForm.querySelector('input[name="phone"]'),
        message: contactForm.querySelector('textarea[name="message"]')
      };

      var errorEls = {
        name: document.getElementById('error-name'),
        email: document.getElementById('error-email'),
        subject: document.getElementById('error-subject'),
        phone: document.getElementById('error-phone'),
        message: document.getElementById('error-message')
      };

      var formMessageEl = document.getElementById('contact-form-message');

      function setFieldError(key, msg) {
        if (errorEls[key]) {
          errorEls[key].textContent = msg || '';
        }
      }

      function setFormStatus(type, msg) {
        if (!formMessageEl) return;
        formMessageEl.className = 'form-message';
        if (!type || !msg) {
          formMessageEl.classList.add('is-hidden');
          formMessageEl.textContent = '';
          return;
        }
        formMessageEl.classList.add(type);
        formMessageEl.textContent = msg;
      }

      Object.keys(fields).forEach(function (key) {
        var input = fields[key];
        if (input) {
          input.addEventListener('input', function () {
            setFieldError(key, '');
          });
        }
      });

      function validateForm() {
        var isValid = true;
        var nameVal = fields.name ? fields.name.value.trim() : '';
        var emailVal = fields.email ? fields.email.value.trim() : '';
        var subjectVal = fields.subject ? fields.subject.value.trim() : '';
        var phoneVal = fields.phone ? fields.phone.value.trim() : '';
        var messageVal = fields.message ? fields.message.value.trim() : '';

        if (!nameVal) {
          setFieldError('name', 'O nome é obrigatório.');
          isValid = false;
        } else {
          setFieldError('name', '');
        }

        if (!emailVal) {
          setFieldError('email', 'E-mail válido é obrigatório.');
          isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
          setFieldError('email', 'Por favor, insira um e-mail válido.');
          isValid = false;
        } else {
          setFieldError('email', '');
        }

        if (!subjectVal) {
          setFieldError('subject', 'O assunto é obrigatório.');
          isValid = false;
        } else {
          setFieldError('subject', '');
        }

        if (!phoneVal) {
          setFieldError('phone', 'O telefone é obrigatório.');
          isValid = false;
        } else {
          setFieldError('phone', '');
        }

        if (!messageVal) {
          setFieldError('message', 'Por favor, digite sua mensagem.');
          isValid = false;
        } else {
          setFieldError('message', '');
        }

        return isValid;
      }

      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        setFormStatus(null, '');

        if (!validateForm()) {
          setFormStatus(
            'error',
            'Por favor, preencha todos os campos obrigatórios corretamente antes de enviar.'
          );
          return;
        }

        setFormStatus(
          'info',
          'Os campos foram validados corretamente. Como esta é uma página estática (sem servidor backend conectado), configure um serviço externo de formulário (como Formspree, Web3Forms ou EmailJS) no atributo action para habilitar o recebimento real das mensagens.'
        );
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLandingPage);
  } else {
    initLandingPage();
  }
})();
