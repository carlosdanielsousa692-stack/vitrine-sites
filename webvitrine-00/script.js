(function () {
  'use strict';

  /**
   * Configurações Centrais do Projeto WebPro
   */
  var siteConfig = {
    brandName: 'WebPro',
    brandTagline: 'Modelos de sites que inspiram.',
    whatsappNumber: '5599982043544',
    defaultContactMessage: 'Olá! Gostaria de mais informações sobre os modelos de sites.',
    buildModelRequestMessage: function (modelNumber) {
      return 'Olá! Tenho interesse no Modelo ' + modelNumber + '. Poderia me passar mais informações?';
    }
  };

  function getWhatsAppUrl(message, customPhone) {
    var phone = String(customPhone || siteConfig.whatsappNumber || '').replace(/\D/g, '');
    if (phone.length === 11 && phone.indexOf('55') !== 0) {
      phone = '55' + phone;
    }
    if (!phone) {
      return '';
    }
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
  }

  /**
   * Capas dos modelos (caminhos relativos para funcionar no Chrome local e GitHub Pages)
   */
  var MODEL_COVER_IMAGES = {
    1: 'assets/images/binary_png-01_e27dd316.webp',
    2: 'assets/images/FlexStart_png-02_1ac13dee.webp',
    3: 'assets/images/Ayro_png-03_d6c314bd.webp',
    4: 'assets/images/impact_png-04_c925954f.webp',
    5: 'assets/images/acuas_png-05_39b68025.webp',
    6: 'assets/images/active_png-06_e7da1a65.webp',
    7: 'assets/images/agriCulture_png-07_0a7fb051.webp',
    8: 'assets/images/Flat_png-08_21dbf912.webp',
    9: 'assets/images/MediGrids_png-09_d1320dc4.webp',
    10: 'assets/images/Law_Firm_png-10_bfc0ee53.webp',
    11: 'assets/images/Smash_png-11_0c9d299a.webp',
    12: 'assets/images/Start_png-12_556630cc.webp',
    13: 'assets/images/Nova_png-13_6b47ca9a.webp',
    14: 'assets/images/Craft_png-14_09eac82c.webp',
    15: 'assets/images/bio_site-15_048062bf.webp'
  };

  /**
   * Links de demonstração configuráveis por modelo (adicione o link correspondente a cada número)
   */
  var MODEL_DEMO_URLS = {
    1: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/binary-01/',
    2: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/flexstart-02/',
    3: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/ayro-03/',
    4: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/impact-04/',
    5: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/acuas-05/',
    6: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/active-06/',
    7: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/agri-07/',
    8: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/flat-08/',
    9: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/medi-09/',
    10: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/law-10/',
    11: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/smash-11/',
    12: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/start-12/',
    13: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/nova-13/',
    14: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/craft-14/',
    15: 'https://carlosdanielsousa692-stack.github.io/vitrine-sites/bio-site-15/'
  };

  var TOTAL_MODELS = 15;
  var INITIAL_MODELS = [];
  for (var i = 0; i < TOTAL_MODELS; i++) {
    var id = i + 1;
    var formattedNumber = id < 10 ? '0' + id : String(id);
    var coverImage = MODEL_COVER_IMAGES[id] || '';
    INITIAL_MODELS.push({
      id: id,
      formattedNumber: formattedNumber,
      title: 'Modelo ' + formattedNumber,
      image: coverImage,
      fallbackImage: coverImage ? coverImage.replace(/\.webp$/, '.png') : '',
      demoUrl: MODEL_DEMO_URLS[id] || ''
    });
  }

  function getAllModels() {
    return INITIAL_MODELS.slice().sort(function (a, b) {
      return a.id - b.id;
    });
  }

  function getPaginatedModels(page, pageSize) {
    var size = pageSize || 10;
    var sorted = getAllModels();
    var totalItems = sorted.length;
    var totalPages = Math.max(1, Math.ceil(totalItems / size));
    var safePage = Math.min(Math.max(1, page), totalPages);
    var startIndex = (safePage - 1) * size;
    return {
      items: sorted.slice(startIndex, startIndex + size),
      totalItems: totalItems,
      totalPages: totalPages,
      currentPage: safePage
    };
  }

  /* Ícones SVG inline (compatíveis com abertura direta sem módulos externos) */
  var EYE_ICON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="btn-demo-icon" aria-hidden="true">' +
    '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/>' +
    '<circle cx="12" cy="12" r="3"/>' +
    '</svg>';

  var LAYOUT_ICON_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="placeholder-caption-icon" aria-hidden="true">' +
    '<rect width="18" height="18" x="3" y="3" rx="2"/>' +
    '<path d="M3 9h18"/>' +
    '<path d="M9 21V9"/>' +
    '</svg>';

  var WHATSAPP_ICON_SVG =
    '<svg viewBox="0 0 448 512" fill="currentColor" xmlns="http://www.w3.org/2000/svg" class="btn-request-icon" aria-hidden="true">' +
    '<path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.1 0-65.6-8.9-93.5-25.7l-6.7-4-69.5 18.2 18.8-67.7-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.2-8.5-44.2-27.1-16.4-14.6-27.4-32.6-30.6-38.2-3.2-5.6-.3-8.6 2.4-11.3 2.5-2.4 5.5-6.5 8.3-9.8 2.8-3.2 3.7-5.5 5.5-9.2 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.3-3.2 0-6.9-.5-10.6-.5-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>' +
    '</svg>';

  var CHEVRON_LEFT_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="page-nav-icon" aria-hidden="true">' +
    '<path d="m15 18-6-6 6-6"/>' +
    '</svg>';

  var CHEVRON_RIGHT_SVG =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="page-nav-icon" aria-hidden="true">' +
    '<path d="m9 18 6-6-6-6"/>' +
    '</svg>';

  var currentPage = 1;

  function handleDemoClick(model) {
    if (model.demoUrl) {
      window.open(model.demoUrl, '_blank', 'noopener,noreferrer');
    }
  }

  function handleRequestClick(model) {
    var message = siteConfig.buildModelRequestMessage(model.formattedNumber, model.demoUrl);
    var url = getWhatsAppUrl(message);
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  }

  function createPlaceholderElement(model) {
    var placeholder = document.createElement('div');
    placeholder.className = 'model-placeholder';

    var grid = document.createElement('div');
    grid.className = 'placeholder-grid';

    var wireframe = document.createElement('div');
    wireframe.className = 'placeholder-wireframe';
    wireframe.innerHTML =
      '<div class="wf-topbar">' +
        '<div class="wf-dots">' +
          '<div class="wf-dot"></div>' +
          '<div class="wf-dot"></div>' +
          '<div class="wf-dot"></div>' +
          '<div class="wf-logo-bar"></div>' +
        '</div>' +
        '<div class="wf-nav">' +
          '<div class="wf-nav-bar"></div>' +
          '<div class="wf-nav-bar"></div>' +
          '<div class="wf-nav-bar"></div>' +
        '</div>' +
      '</div>' +
      '<div class="wf-body">' +
        '<div class="wf-line-title"></div>' +
        '<div class="wf-line-sub"></div>' +
        '<div class="wf-line-short"></div>' +
      '</div>' +
      '<div class="wf-footer">' +
        '<div class="wf-cta-box"></div>' +
      '</div>';

    var caption = document.createElement('div');
    caption.className = 'placeholder-caption';
    caption.innerHTML = LAYOUT_ICON_SVG + '<span>Espaço para imagem do modelo</span>';

    var hoverOverlay = document.createElement('div');
    hoverOverlay.className = 'placeholder-hover-overlay';

    var hoverBtn = document.createElement('button');
    hoverBtn.type = 'button';
    hoverBtn.className = 'placeholder-hover-btn';
    hoverBtn.innerHTML = EYE_ICON_SVG + '<span>Ver Demonstração</span>';
    hoverBtn.addEventListener('click', function () {
      handleDemoClick(model);
    });
    hoverOverlay.appendChild(hoverBtn);

    placeholder.appendChild(grid);
    placeholder.appendChild(wireframe);
    placeholder.appendChild(caption);
    placeholder.appendChild(hoverOverlay);

    return placeholder;
  }

  function setLoadingState(el, loading) {
    if (!el) return;
    if (el.classList) {
      if (loading) {
        el.classList.add('is-loading');
      } else {
        el.classList.remove('is-loading');
      }
      return;
    }
    var base = String(el.className || '').replace(/\bis-loading\b/g, '').trim();
    el.className = loading ? base + ' is-loading' : base;
  }

  function createModelCard(model, indexOnPage) {
    var card = document.createElement('div');
    card.className = 'model-card';

    var badge = document.createElement('div');
    badge.className = 'model-number-badge';
    badge.textContent = model.formattedNumber;

    var coverWrap = document.createElement('div');
    coverWrap.className = 'model-cover-wrap';

    if (model.image) {
      var img = document.createElement('img');
      var triedFallback = false;
      img.alt = model.title;
      img.width = model.id === 15 ? 1407 : 1425;
      img.height = model.id === 15 ? 769 : 725;
      img.decoding = 'async';
      img.loading = indexOnPage < 6 ? 'eager' : 'lazy';
      if (indexOnPage < 3) {
        img.setAttribute('fetchpriority', 'high');
      }
      img.setAttribute('referrerpolicy', 'no-referrer');
      img.className = 'model-cover-img';

      img.addEventListener('load', function () {
        setLoadingState(coverWrap, false);
        setLoadingState(img, false);
      });

      img.addEventListener('error', function () {
        if (!triedFallback && model.fallbackImage && model.fallbackImage !== model.image) {
          triedFallback = true;
          img.src = model.fallbackImage;
          return;
        }
        setLoadingState(coverWrap, false);
        setLoadingState(img, false);
        coverWrap.innerHTML = '';
        coverWrap.appendChild(createPlaceholderElement(model));
      });

      img.src = model.image;

      if (!img.complete) {
        setLoadingState(coverWrap, true);
        setLoadingState(img, true);
      }
      coverWrap.appendChild(img);
    } else {
      coverWrap.appendChild(createPlaceholderElement(model));
    }

    var actionsBar = document.createElement('div');
    actionsBar.className = 'model-actions-bar';

    var actionsGrid = document.createElement('div');
    actionsGrid.className = 'model-actions-grid';

    var demoBtn = document.createElement('button');
    demoBtn.type = 'button';
    demoBtn.className = 'btn-demo';
    demoBtn.title = model.demoUrl ? 'Abrir demonstração do site' : 'Link de demonstração';
    demoBtn.innerHTML = EYE_ICON_SVG + '<span>Ver demonstração</span>';
    demoBtn.addEventListener('click', function () {
      handleDemoClick(model);
    });

    var requestBtn = document.createElement('button');
    requestBtn.type = 'button';
    requestBtn.className = 'btn-request';
    requestBtn.title = 'Solicitar este modelo no WhatsApp';
    requestBtn.innerHTML = WHATSAPP_ICON_SVG + '<span>Solicitar modelo</span>';
    requestBtn.addEventListener('click', function () {
      handleRequestClick(model);
    });

    actionsGrid.appendChild(demoBtn);
    actionsGrid.appendChild(requestBtn);
    actionsBar.appendChild(actionsGrid);

    card.appendChild(badge);
    card.appendChild(coverWrap);
    card.appendChild(actionsBar);

    return card;
  }

  function renderPagination(totalPages) {
    var paginationEl = document.getElementById('pagination');
    if (!paginationEl) return;
    paginationEl.innerHTML = '';

    if (totalPages <= 1) {
      paginationEl.style.display = 'none';
      return;
    }
    paginationEl.style.display = '';

    var prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.className = 'page-btn-nav';
    prevBtn.disabled = currentPage === 1;
    prevBtn.innerHTML = CHEVRON_LEFT_SVG + '<span>Anterior</span>';
    prevBtn.addEventListener('click', function () {
      if (currentPage > 1) {
        changePage(currentPage - 1);
      }
    });

    var numbersWrap = document.createElement('div');
    numbersWrap.className = 'page-numbers';

    var maxButtons = Math.min(5, totalPages);
    for (var p = 1; p <= maxButtons; p++) {
      (function (pageNumber) {
        var numBtn = document.createElement('button');
        numBtn.type = 'button';
        numBtn.className = 'page-btn-num' + (pageNumber === currentPage ? ' is-active' : '');
        numBtn.textContent = String(pageNumber);
        if (pageNumber === currentPage) {
          numBtn.setAttribute('aria-current', 'page');
        }
        numBtn.addEventListener('click', function () {
          changePage(pageNumber);
        });
        numbersWrap.appendChild(numBtn);
      })(p);
    }

    var nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'page-btn-nav';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.innerHTML = '<span>Próxima</span>' + CHEVRON_RIGHT_SVG;
    nextBtn.addEventListener('click', function () {
      if (currentPage < totalPages) {
        changePage(currentPage + 1);
      }
    });

    paginationEl.appendChild(prevBtn);
    paginationEl.appendChild(numbersWrap);
    paginationEl.appendChild(nextBtn);
  }

  var prefetchedUrls = {};

  function prefetchPageImages(page) {
    var next = getPaginatedModels(page, 10);
    if (next.currentPage !== page) return;

    var runPrefetch = function () {
      for (var j = 0; j < next.items.length; j++) {
        var src = next.items[j].image;
        if (src && !prefetchedUrls[src]) {
          prefetchedUrls[src] = true;
          if (typeof Image === 'function') {
            var preImg = new Image();
            preImg.decoding = 'async';
            preImg.src = src;
          }
        }
      }
    };

    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(runPrefetch, { timeout: 1500 });
    } else if (typeof setTimeout === 'function') {
      setTimeout(runPrefetch, 400);
    }
  }

  function renderGallery() {
    var gridEl = document.getElementById('models-grid');
    if (!gridEl) return;

    var result = getPaginatedModels(currentPage, 10);
    currentPage = result.currentPage;

    var fragment = typeof document.createDocumentFragment === 'function'
      ? document.createDocumentFragment()
      : null;

    gridEl.innerHTML = '';
    for (var idx = 0; idx < result.items.length; idx++) {
      var cardEl = createModelCard(result.items[idx], idx);
      if (fragment) {
        fragment.appendChild(cardEl);
      } else {
        gridEl.appendChild(cardEl);
      }
    }
    if (fragment) {
      gridEl.appendChild(fragment);
    }

    renderPagination(result.totalPages);

    if (currentPage < result.totalPages) {
      prefetchPageImages(currentPage + 1);
    }
  }

  function changePage(newPage) {
    currentPage = newPage;
    renderGallery();
    var galleryElement = document.getElementById('galeria-modelos');
    if (galleryElement && typeof galleryElement.scrollIntoView === 'function') {
      galleryElement.scrollIntoView({ behavior: 'smooth' });
    }
  }

  function initFloatingWhatsApp() {
    var floatingBtn = document.getElementById('floating-whatsapp-btn');
    if (!floatingBtn) return;

    floatingBtn.addEventListener('click', function () {
      var url = getWhatsAppUrl(siteConfig.defaultContactMessage);
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    });
  }

  function init() {
    renderGallery();
    initFloatingWhatsApp();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
