'use strict';

(function () {
  var ARTICLES = {
    one: {
      id: 'one',
      title: 'Elegância e Clareza no Design Editorial',
      author: 'Jane Doe',
      date: 'Publicado há 3 dias',
      fullContent:
        'O equilíbrio entre espaços vazios, tipografia marcante e fotografia autêntica cria uma experiência de leitura agradável e memorável. Cada seção foi projetada para conduzir o olhar do visitante com harmonia e fluidez natural. A estrutura visual divide o espaço em proporções harmônicas de 50%, valorizando a imagem e proporcionando uma leitura confortável.',
    },
    two: {
      id: 'two',
      title: 'Experiências Digitais com Propósito',
      author: 'Jane Doe',
      date: 'Publicado há 3 dias',
      fullContent:
        'Projetos digitais ganham força quando combinam estética refinada com usabilidade transparente. Cores contrastantes e ritmos visuais alternados destacam o conteúdo essencial e engajam os visitantes em todos os dispositivos. A inversão de paleta gera dinamismo sem poluição visual, mantendo a sobriedade.',
    },
    three: {
      id: 'three',
      title: 'Arquitetura Visual e Equilíbrio',
      author: 'Jane Doe',
      date: 'Publicado há 3 dias',
      fullContent:
        'A estrutura de blocos alternados permite uma narrativa fluida, onde cada artigo ganha seu próprio destaque visual. Linhas limpas e contrastes precisos elevam o nível de qualquer publicação online. A paleta azul suave traz confiabilidade e tranquilidade ao leitor durante toda a navegação.',
    },
    four: {
      id: 'four',
      title: 'Composição Tipográfica e Espaço',
      author: 'Jane Doe',
      date: 'Publicado há 3 dias',
      fullContent:
        'A tipografia com a família Lato oferece leitura nítida e confortável em qualquer resolução. Elementos contornados e detalhes geométricos reforçam o aspecto contemporâneo do layout. A leitura flui sem fadiga ocular graças à hierarquia bem calibrada de tamanhos e entrelinhas.',
    },
    five: {
      id: 'five',
      title: 'Harmonia entre Imagem e Texto',
      author: 'Jane Doe',
      date: 'Publicado há 3 dias',
      fullContent:
        'Fotografias de alta definição combinadas com seções de texto bem espaçadas criam uma cadência dinâmica. O resultado é um site que respira sofisticação e profissionalismo em cada detalhe. O roxo expressivo do estilo 3 cria um momento de destaque antes do encerramento da página.',
    },
    six: {
      id: 'six',
      title: 'Soluções Criativas para a Web Moderna',
      author: 'Jane Doe',
      date: 'Publicado há 3 dias',
      fullContent:
        'Desenvolvido com tecnologias modernas e padrões acessíveis, o design responsivo se adapta naturalmente a smartphones, tablets e computadores de alta resolução sem perder sua essência. O código limpo e modular permite expansões futuras com total estabilidade.',
    },
  };

  var menuOverlay = document.getElementById('menu-overlay');
  var menuDrawer = document.getElementById('menu');
  var menuOpenBtn = document.getElementById('menu-open-btn');
  var menuCloseBtn = document.getElementById('menu-close-btn');

  var articleModal = document.getElementById('article-modal');
  var articleModalCard = document.getElementById('article-modal-card');
  var articleModalTitle = document.getElementById('article-modal-title');
  var articleModalDate = document.getElementById('article-modal-date');
  var articleModalAuthor = document.getElementById('article-modal-author');
  var articleModalContent = document.getElementById('article-modal-content');
  var articleModalCloseX = document.getElementById('article-modal-close-x');
  var articleModalCloseBtn = document.getElementById('article-modal-close-btn');
  var articleModalScrollBtn = document.getElementById('article-modal-scroll-btn');

  var elementsModal = document.getElementById('elements-modal');
  var elementsModalCard = document.getElementById('elements-modal-card');
  var elementsModalCloseX = document.getElementById('elements-modal-close-x');
  var elementsModalCloseBtn = document.getElementById('elements-modal-close-btn');

  var heroImg0 = document.getElementById('hero-img-0');
  var heroImg1 = document.getElementById('hero-img-1');

  var contactForm = document.getElementById('contact-form');
  var formError = document.getElementById('form-error');
  var formSuccess = document.getElementById('form-success');
  var formResetBtn = document.getElementById('form-reset-btn');
  var formNameInput = document.getElementById('formName');
  var formPhoneInput = document.getElementById('formPhone');
  var formMessageInput = document.getElementById('formMessage');

  var activeArticleId = null;
  var heroIndex = 0;

  function scrollToSection(id) {
    if (!id) return;
    var el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openMenu() {
    if (!menuOverlay || !menuDrawer) return;
    menuOverlay.classList.remove('opacity-0', 'pointer-events-none');
    menuOverlay.classList.add('opacity-100', 'pointer-events-auto');
    menuDrawer.classList.remove('translate-x-full');
    menuDrawer.classList.add('translate-x-0');
  }

  function closeMenu() {
    if (!menuOverlay || !menuDrawer) return;
    menuOverlay.classList.remove('opacity-100', 'pointer-events-auto');
    menuOverlay.classList.add('opacity-0', 'pointer-events-none');
    menuDrawer.classList.remove('translate-x-0');
    menuDrawer.classList.add('translate-x-full');
  }

  function openArticleModal(articleId) {
    var article = ARTICLES[articleId];
    if (!article || !articleModal) return;
    activeArticleId = article.id;
    if (articleModalTitle) articleModalTitle.textContent = article.title;
    if (articleModalDate) articleModalDate.textContent = article.date;
    if (articleModalAuthor) articleModalAuthor.textContent = article.author;
    if (articleModalContent) articleModalContent.textContent = article.fullContent;
    articleModal.classList.remove('hidden');
  }

  function closeArticleModal() {
    if (!articleModal) return;
    articleModal.classList.add('hidden');
    activeArticleId = null;
  }

  function openElementsModal() {
    if (!elementsModal) return;
    elementsModal.classList.remove('hidden');
  }

  function closeElementsModal() {
    if (!elementsModal) return;
    elementsModal.classList.add('hidden');
  }

  if (menuOpenBtn) {
    menuOpenBtn.addEventListener('click', openMenu);
  }
  if (menuCloseBtn) {
    menuCloseBtn.addEventListener('click', closeMenu);
  }
  if (menuOverlay) {
    menuOverlay.addEventListener('click', closeMenu);
  }

  document.querySelectorAll('[data-scroll-top="true"]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      scrollToTop();
    });
  });

  document.querySelectorAll('[data-scroll-target]').forEach(function (el) {
    el.addEventListener('click', function () {
      var target = el.getAttribute('data-scroll-target');
      scrollToSection(target);
    });
  });

  document.querySelectorAll('[data-menu-top="true"]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      closeMenu();
      scrollToTop();
    });
  });

  document.querySelectorAll('[data-menu-article]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var articleId = el.getAttribute('data-menu-article');
      closeMenu();
      openArticleModal(articleId);
    });
  });

  document.querySelectorAll('[data-menu-elements="true"]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      closeMenu();
      openElementsModal();
    });
  });

  document.querySelectorAll('[data-menu-scroll]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var target = el.getAttribute('data-menu-scroll');
      closeMenu();
      scrollToSection(target);
    });
  });

  document.querySelectorAll('[data-open-article]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      var articleId = el.getAttribute('data-open-article');
      openArticleModal(articleId);
    });
  });

  if (articleModal) {
    articleModal.addEventListener('click', closeArticleModal);
  }
  if (articleModalCard) {
    articleModalCard.addEventListener('click', function (e) {
      e.stopPropagation();
    });
  }
  if (articleModalCloseX) {
    articleModalCloseX.addEventListener('click', closeArticleModal);
  }
  if (articleModalCloseBtn) {
    articleModalCloseBtn.addEventListener('click', closeArticleModal);
  }
  if (articleModalScrollBtn) {
    articleModalScrollBtn.addEventListener('click', function () {
      var targetId = activeArticleId;
      closeArticleModal();
      scrollToSection(targetId);
    });
  }

  if (elementsModal) {
    elementsModal.addEventListener('click', closeElementsModal);
  }
  if (elementsModalCard) {
    elementsModalCard.addEventListener('click', function (e) {
      e.stopPropagation();
    });
  }
  if (elementsModalCloseX) {
    elementsModalCloseX.addEventListener('click', closeElementsModal);
  }
  if (elementsModalCloseBtn) {
    elementsModalCloseBtn.addEventListener('click', closeElementsModal);
  }

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeMenu();
      closeArticleModal();
      closeElementsModal();
    }
  });

  if (
    heroImg0 &&
    heroImg1 &&
    !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  ) {
    window.setInterval(function () {
      heroIndex = (heroIndex + 1) % 2;
      if (heroIndex === 0) {
        heroImg0.classList.remove('opacity-0');
        heroImg0.classList.add('opacity-100');
        heroImg1.classList.remove('opacity-100');
        heroImg1.classList.add('opacity-0');
      } else {
        heroImg0.classList.remove('opacity-100');
        heroImg0.classList.add('opacity-0');
        heroImg1.classList.remove('opacity-0');
        heroImg1.classList.add('opacity-100');
      }
    }, 6000);
  }

  function formatBrazilianPhone(value) {
    var raw = value.replace(/\D/g, '');
    if (raw.length > 11) {
      raw = raw.slice(0, 11);
    }

    if (raw.length > 6) {
      return '(' + raw.slice(0, 2) + ') ' + raw.slice(2, 7) + '-' + raw.slice(7);
    }
    if (raw.length > 2) {
      return '(' + raw.slice(0, 2) + ') ' + raw.slice(2);
    }
    if (raw.length > 0) {
      return '(' + raw;
    }
    return '';
  }

  if (formPhoneInput) {
    formPhoneInput.addEventListener('input', function (e) {
      e.target.value = formatBrazilianPhone(e.target.value);
    });
  }

  function showFormError(message) {
    if (!formError) return;
    formError.textContent = message;
    formError.classList.remove('hidden');
  }

  function hideFormError() {
    if (!formError) return;
    formError.textContent = '';
    formError.classList.add('hidden');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      hideFormError();

      var name = formNameInput ? formNameInput.value.trim() : '';
      var phone = formPhoneInput ? formPhoneInput.value.trim() : '';
      var message = formMessageInput ? formMessageInput.value.trim() : '';

      if (!name) {
        showFormError('Por favor, informe seu nome completo.');
        return;
      }

      if (!phone || phone.replace(/\D/g, '').length < 10) {
        showFormError('Por favor, informe um número de telefone com DDD válido.');
        return;
      }

      if (!message) {
        showFormError('Por favor, digite sua mensagem.');
        return;
      }

      contactForm.classList.add('hidden');
      if (formSuccess) {
        formSuccess.classList.remove('hidden');
      }
      if (formNameInput) formNameInput.value = '';
      if (formPhoneInput) formPhoneInput.value = '';
      if (formMessageInput) formMessageInput.value = '';
    });
  }

  if (formResetBtn) {
    formResetBtn.addEventListener('click', function () {
      if (formSuccess) {
        formSuccess.classList.add('hidden');
      }
      if (contactForm) {
        contactForm.classList.remove('hidden');
      }
      hideFormError();
    });
  }
})();
