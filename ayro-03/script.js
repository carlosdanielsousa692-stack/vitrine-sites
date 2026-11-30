(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var navbarArea = document.querySelector('.navbar-area.navbar-nine');
    var navbarToggler = document.getElementById('navbarToggler');
    var navbarCollapse = document.getElementById('navbarNine');
    var desktopMenuContainer = document.getElementById('desktopMenuContainer');
    var desktopMenuBtn = document.getElementById('desktopMenuBtn');
    var desktopMenuIcon = document.getElementById('desktopMenuIcon');
    var desktopMenuDropdown = document.getElementById('desktopMenuDropdown');
    var scrollTopBtn = document.getElementById('scrollTopBtn');
    var heroImages = document.querySelectorAll('#hero-area .hero-bg-img');
    var navLinks = document.querySelectorAll('a.page-scroll[data-section]');
    var brandLink = document.querySelector('.navbar-brand[data-section]');
    var heroCtaBtn = document.querySelector('#hero-area .primary-btn[data-section]');
    var aboutTabButtons = document.querySelectorAll('.about-five-tab .nav-link[data-tab]');
    var aboutTabPanes = document.querySelectorAll('#nav-tabContent .tab-pane[data-tab-panel]');
    var contactForm = document.getElementById('contactForm');
    var formNotice = document.getElementById('formStaticNotice');
    var formResetNoticeBtn = document.getElementById('formResetNoticeBtn');
    var placeholderLinks = document.querySelectorAll('.js-prevent-default');

    var desktopMenuOpen = false;
    var heroImageIndex = 0;

    /* ----------------------------------------------------------
       1. Carrossel suave das imagens de fundo do Hero (6 segundos)
    ---------------------------------------------------------- */
    if (heroImages.length > 1) {
      setInterval(function () {
        heroImages[heroImageIndex].classList.remove('active');
        heroImageIndex = (heroImageIndex + 1) % heroImages.length;
        heroImages[heroImageIndex].classList.add('active');
      }, 6000);
    }

    /* ----------------------------------------------------------
       2. Controle dos menus (Mobile e Desktop Dropdown)
    ---------------------------------------------------------- */
    function closeMobileMenu() {
      if (navbarToggler) {
        navbarToggler.classList.remove('active');
        navbarToggler.setAttribute('aria-expanded', 'false');
      }
      if (navbarCollapse) {
        navbarCollapse.classList.remove('show');
      }
    }

    function setDesktopMenuState(isOpen) {
      desktopMenuOpen = isOpen;
      if (desktopMenuDropdown) {
        desktopMenuDropdown.hidden = !isOpen;
      }
      if (desktopMenuBtn) {
        desktopMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      }
      if (desktopMenuIcon) {
        desktopMenuIcon.className = isOpen ? 'lni lni-close' : 'lni lni-menu';
      }
    }

    if (navbarToggler && navbarCollapse) {
      navbarToggler.addEventListener('click', function () {
        var willOpen = !navbarCollapse.classList.contains('show');
        navbarToggler.classList.toggle('active', willOpen);
        navbarCollapse.classList.toggle('show', willOpen);
        navbarToggler.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    }

    if (desktopMenuBtn && desktopMenuDropdown) {
      desktopMenuBtn.addEventListener('click', function (e) {
        e.preventDefault();
        setDesktopMenuState(!desktopMenuOpen);
      });

      document.addEventListener('mousedown', function (event) {
        if (
          desktopMenuOpen &&
          desktopMenuContainer &&
          !desktopMenuContainer.contains(event.target)
        ) {
          setDesktopMenuState(false);
        }
      });
    }

    /* ----------------------------------------------------------
       3. Navegação ativa e Scroll Suave
    ---------------------------------------------------------- */
    function setActiveNav(sectionId) {
      navLinks.forEach(function (link) {
        if (link.getAttribute('data-section') === sectionId) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }

    function scrollToSection(e, sectionId) {
      e.preventDefault();
      closeMobileMenu();
      setDesktopMenuState(false);
      setActiveNav(sectionId);
      var targetEl = document.getElementById(sectionId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
    }

    navLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        var sectionId = link.getAttribute('data-section');
        if (sectionId) {
          scrollToSection(e, sectionId);
        }
      });
    });

    if (brandLink) {
      brandLink.addEventListener('click', function (e) {
        var sectionId = brandLink.getAttribute('data-section');
        if (sectionId) {
          scrollToSection(e, sectionId);
        }
      });
    }

    if (heroCtaBtn) {
      heroCtaBtn.addEventListener('click', function (e) {
        var sectionId = heroCtaBtn.getAttribute('data-section');
        if (sectionId) {
          scrollToSection(e, sectionId);
        }
      });
    }

    /* ----------------------------------------------------------
       4. Eventos de Scroll: Navbar fixa, Botão topo, Seção ativa
    ---------------------------------------------------------- */
    var sections = ['hero-area', 'services', 'contact'];

    function handleScroll() {
      var scrollY =
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;

      if (navbarArea) {
        if (scrollY > 50) {
          navbarArea.classList.add('sticky');
        } else {
          navbarArea.classList.remove('sticky');
        }
      }

      if (scrollTopBtn) {
        scrollTopBtn.style.display = scrollY > 150 ? 'flex' : 'none';
      }

      var scrollPosWithOffset = scrollY + 120;
      for (var i = 0; i < sections.length; i++) {
        var sectionId = sections[i];
        var el = document.getElementById(sectionId);
        if (el) {
          var top = el.offsetTop;
          var height = el.offsetHeight;
          if (scrollPosWithOffset >= top && scrollPosWithOffset < top + height) {
            setActiveNav(sectionId);
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener('click', function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* ----------------------------------------------------------
       5. Abas da seção Sobre (Quem Somos / Visão / História)
    ---------------------------------------------------------- */
    aboutTabButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var targetTab = btn.getAttribute('data-tab');

        aboutTabButtons.forEach(function (otherBtn) {
          var isSelected = otherBtn === btn;
          otherBtn.classList.toggle('active', isSelected);
          otherBtn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        });

        aboutTabPanes.forEach(function (pane) {
          var matches = pane.getAttribute('data-tab-panel') === targetTab;
          pane.hidden = !matches;
          pane.classList.toggle('show', matches);
          pane.classList.toggle('active', matches);
        });
      });
    });

    /* ----------------------------------------------------------
       6. Formulário de Contato (Validação HTML5 sem simulação)
    ---------------------------------------------------------- */
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        if (!contactForm.checkValidity()) {
          contactForm.reportValidity();
          return;
        }

        if (formNotice) {
          contactForm.hidden = true;
          formNotice.hidden = false;
        }
      });
    }

    if (formResetNoticeBtn && contactForm && formNotice) {
      formResetNoticeBtn.addEventListener('click', function () {
        formNotice.hidden = true;
        contactForm.hidden = false;
      });
    }

    /* ----------------------------------------------------------
       7. Links sem destino definido (WhatsApp / Rodapé)
    ---------------------------------------------------------- */
    placeholderLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
      });
    });
  });
})();
