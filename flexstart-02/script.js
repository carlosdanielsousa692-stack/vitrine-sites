/**
 * FlexStart Landing Page - Scripts Principais
 * JavaScript puro (Vanilla JS) compatível com execução local (Chrome) e GitHub Pages.
 */
(function () {
  "use strict";

  /**
   * Aplica a classe .scrolled ao body durante a rolagem da página
   */
  function toggleScrolled() {
    var selectBody = document.querySelector("body");
    var selectHeader = document.querySelector("#header");
    if (!selectBody || !selectHeader) return;
    if (
      !selectHeader.classList.contains("scroll-up-sticky") &&
      !selectHeader.classList.contains("sticky-top") &&
      !selectHeader.classList.contains("fixed-top")
    ) {
      return;
    }
    if (window.scrollY > 100) {
      selectBody.classList.add("scrolled");
    } else {
      selectBody.classList.remove("scrolled");
    }
  }

  document.addEventListener("scroll", toggleScrolled);
  window.addEventListener("load", toggleScrolled);

  /**
   * Alternância do menu mobile
   */
  var mobileNavToggleBtn = document.querySelector(".mobile-nav-toggle");

  function mobileNavToggle() {
    var body = document.querySelector("body");
    if (!body || !mobileNavToggleBtn) return;
    body.classList.toggle("mobile-nav-active");
    mobileNavToggleBtn.classList.toggle("bi-list");
    mobileNavToggleBtn.classList.toggle("bi-x");
  }

  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener("click", mobileNavToggle);
  }

  /**
   * Fecha o menu mobile ao clicar em links da mesma página
   */
  document.querySelectorAll("#navmenu a").forEach(function (navLink) {
    navLink.addEventListener("click", function () {
      if (document.querySelector(".mobile-nav-active")) {
        mobileNavToggle();
      }
    });
  });

  /**
   * Alternância de dropdowns no menu mobile
   */
  document.querySelectorAll(".navmenu .toggle-dropdown").forEach(function (toggle) {
    toggle.addEventListener("click", function (e) {
      e.preventDefault();
      if (this.parentNode) {
        this.parentNode.classList.toggle("active");
        if (this.parentNode.nextElementSibling) {
          this.parentNode.nextElementSibling.classList.toggle("dropdown-active");
        }
      }
      e.stopImmediatePropagation();
    });
  });

  /**
   * Botão de voltar ao topo
   */
  var scrollTopBtn = document.querySelector(".scroll-top");

  function toggleScrollTop() {
    if (scrollTopBtn) {
      if (window.scrollY > 100) {
        scrollTopBtn.classList.add("active");
      } else {
        scrollTopBtn.classList.remove("active");
      }
    }
  }

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }

  window.addEventListener("load", toggleScrollTop);
  document.addEventListener("scroll", toggleScrollTop);

  /**
   * Inicialização das animações ao rolar (AOS)
   */
  function aosInit() {
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 600,
        easing: "ease-in-out",
        once: true,
        mirror: false
      });
    }
  }

  window.addEventListener("load", aosInit);

  /**
   * Inicialização dos carrosséis (Swiper)
   */
  function initSwiper() {
    if (typeof Swiper === "undefined") return;
    document.querySelectorAll(".init-swiper").forEach(function (swiperElement) {
      var configEl = swiperElement.querySelector(".swiper-config");
      if (!configEl) return;
      var config = JSON.parse(configEl.innerHTML.trim());
      new Swiper(swiperElement, config);
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Ajuste de rolagem ao carregar a página com âncora (#hash) na URL
   */
  window.addEventListener("load", function () {
    if (window.location.hash) {
      var targetSection = document.querySelector(window.location.hash);
      if (targetSection) {
        setTimeout(function () {
          var scrollMarginTop = parseInt(getComputedStyle(targetSection).scrollMarginTop, 10) || 0;
          window.scrollTo({
            top: targetSection.offsetTop - scrollMarginTop,
            behavior: "smooth"
          });
        }, 100);
      }
    }
  });

  /**
   * Destaque automático do item ativo no menu durante a rolagem (Scrollspy)
   */
  var navmenulinks = document.querySelectorAll(".navmenu a");

  function navmenuScrollspy() {
    navmenulinks.forEach(function (navmenulink) {
      if (!navmenulink.hash) return;
      var section = document.querySelector(navmenulink.hash);
      if (!section) return;
      var position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= section.offsetTop + section.offsetHeight) {
        document.querySelectorAll(".navmenu a.active").forEach(function (link) {
          link.classList.remove("active");
        });
        navmenulink.classList.add("active");
      } else {
        navmenulink.classList.remove("active");
      }
    });
  }

  window.addEventListener("load", navmenuScrollspy);
  document.addEventListener("scroll", navmenuScrollspy);

  /**
   * Botão flutuante do WhatsApp (sem número configurado ainda)
   */
  var whatsappBtn = document.getElementById("whatsapp-float");
  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", function (e) {
      if (whatsappBtn.getAttribute("href") === "#") {
        e.preventDefault();
      }
    });
  }

  /**
   * Validação e envio do formulário de contato
   * Preserva compatibilidade com Netlify Forms ou endpoint externo configurado em action.
   * Não simula envios quando executado localmente (file://) ou sem serviço de backend.
   */
  function displayFormError(formEl, message) {
    var loadingEl = formEl.querySelector(".loading");
    var errorEl = formEl.querySelector(".error-message");
    if (loadingEl) loadingEl.classList.remove("d-block");
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add("d-block");
    }
  }

  document.querySelectorAll(".php-email-form").forEach(function (formEl) {
    formEl.addEventListener("submit", function (event) {
      event.preventDefault();

      var thisForm = this;
      var action = thisForm.getAttribute("action") || ".";
      var isNetlify = thisForm.hasAttribute("data-netlify");
      var loadingEl = thisForm.querySelector(".loading");
      var errorEl = thisForm.querySelector(".error-message");
      var sentEl = thisForm.querySelector(".sent-message");

      if (loadingEl) loadingEl.classList.add("d-block");
      if (errorEl) errorEl.classList.remove("d-block");
      if (sentEl) sentEl.classList.remove("d-block");

      if (window.location.protocol === "file:" && (!action || action === "/" || action === ".")) {
        displayFormError(
          thisForm,
          "O envio de formulário requer publicação com serviço externo de processamento (ex.: Netlify Forms, Formspree ou API configurada no atributo action)."
        );
        return;
      }

      var formData = new FormData(thisForm);

      if (isNetlify) {
        var params = new URLSearchParams();
        formData.forEach(function (value, key) {
          params.append(key, String(value));
        });

        fetch(action, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: params.toString()
        })
          .then(function (response) {
            if (response.ok) {
              return response.text();
            }
            throw new Error(
              "Não foi possível enviar a mensagem (" +
                response.status +
                "). Em hospedagem estática como GitHub Pages, configure um serviço externo de formulário no atributo action."
            );
          })
          .then(function () {
            if (loadingEl) loadingEl.classList.remove("d-block");
            if (sentEl) sentEl.classList.add("d-block");
            thisForm.reset();
          })
          .catch(function (error) {
            displayFormError(
              thisForm,
              error && error.message ? error.message : "Falha ao enviar o formulário. Tente novamente."
            );
          });
      } else {
        fetch(action, {
          method: "POST",
          body: formData,
          headers: { "X-Requested-With": "XMLHttpRequest" }
        })
          .then(function (response) {
            if (response.ok) {
              return response.text();
            }
            throw new Error(response.status + " " + response.statusText);
          })
          .then(function (data) {
            if (loadingEl) loadingEl.classList.remove("d-block");
            if (data.trim() === "OK") {
              if (sentEl) sentEl.classList.add("d-block");
              thisForm.reset();
            } else {
              throw new Error(data || "Falha ao enviar o formulário. Tente novamente.");
            }
          })
          .catch(function (error) {
            displayFormError(
              thisForm,
              error && error.message ? error.message : "Falha ao enviar o formulário. Tente novamente."
            );
          });
      }
    });
  });
})();
