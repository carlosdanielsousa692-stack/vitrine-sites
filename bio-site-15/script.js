(function () {
  'use strict';

  function initLandingPage() {
    var scrollButton = document.getElementById('hero-scroll-btn');
    var servicesSection = document.getElementById('servicos');

    if (scrollButton && servicesSection) {
      scrollButton.addEventListener('click', function (event) {
        event.preventDefault();
        servicesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    var cardButtons = document.querySelectorAll('.service-btn');
    for (var i = 0; i < cardButtons.length; i++) {
      cardButtons[i].addEventListener('click', function (event) {
        event.stopPropagation();
      });
    }

    function setupMiniPage(triggerId, overlayId) {
      var triggerBtn = document.getElementById(triggerId);
      var miniPage = document.getElementById(overlayId);

      if (!triggerBtn || !miniPage) {
        return;
      }

      var closeBtn = miniPage.querySelector('.mini-page-close');
      var scrollArea = miniPage.querySelector('.mini-page-scroll-area');
      var sheet = miniPage.querySelector('.mini-page-sheet');
      var closeTriggers = miniPage.querySelectorAll('.mini-page-backdrop, .mini-page-close, .mini-page-action-btn');
      var closeTimer = null;

      function openMiniPage() {
        if (closeTimer) {
          clearTimeout(closeTimer);
          closeTimer = null;
        }
        miniPage.removeAttribute('hidden');
        document.body.classList.add('mini-page-lock');
        if (scrollArea) {
          scrollArea.scrollTop = 0;
        }
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            miniPage.classList.add('is-open');
          });
        });
        if (closeBtn) {
          closeBtn.focus();
        }
      }

      function closeMiniPage() {
        if (!miniPage.classList.contains('is-open') && miniPage.hasAttribute('hidden')) {
          return;
        }
        miniPage.classList.remove('is-open');
        document.body.classList.remove('mini-page-lock');
        closeTimer = setTimeout(function () {
          miniPage.setAttribute('hidden', '');
          closeTimer = null;
        }, 240);
        triggerBtn.focus();
      }

      triggerBtn.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        openMiniPage();
      });

      for (var j = 0; j < closeTriggers.length; j++) {
        closeTriggers[j].addEventListener('click', function (event) {
          event.stopPropagation();
          closeMiniPage();
        });
      }

      if (scrollArea && sheet) {
        scrollArea.addEventListener('click', function (event) {
          if (event.target === scrollArea) {
            closeMiniPage();
          }
        });
        sheet.addEventListener('click', function (event) {
          event.stopPropagation();
        });
      }

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !miniPage.hasAttribute('hidden')) {
          closeMiniPage();
        }
      });
    }

    setupMiniPage('btn-conhecer-atuacao', 'mini-page-atuacao');
    setupMiniPage('btn-ver-especialidades', 'mini-page-especialidades');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLandingPage);
  } else {
    initLandingPage();
  }
})();
