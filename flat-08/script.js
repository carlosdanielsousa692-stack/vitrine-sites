(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var preloader = document.getElementById("preloader");
    var header = document.getElementById("mainHeader");
    var scrollTopBtn = document.getElementById("scrollTopBtn");
    var navbarToggler = document.getElementById("navbarToggler");
    var navbarCollapse = document.getElementById("navbarSupportedContent2");
    var navLinks = document.querySelectorAll("#nav2 .page-scroll");
    var scrollLinks = document.querySelectorAll("[data-scroll-target]");
    var whatsappFloat = document.getElementById("whatsappFloat");
    var placeholderLinks = document.querySelectorAll('a[href="#0"]');
    var currentYearEl = document.getElementById("currentYear");

    var contactForm = document.getElementById("contactForm");
    var formError = document.getElementById("formError");
    var formErrorText = document.getElementById("formErrorText");
    var formSuccess = document.getElementById("formSuccess");
    var successName = document.getElementById("successName");
    var successPhone = document.getElementById("successPhone");
    var resetFormBtn = document.getElementById("resetFormBtn");

    var nameInput = document.getElementById("name");
    var phoneInput = document.getElementById("number");
    var messageInput = document.getElementById("message");

    // Copyright year
    if (currentYearEl) {
      currentYearEl.textContent = String(new Date().getFullYear());
    }

    // Fade out preloader
    if (preloader) {
      window.setTimeout(function () {
        preloader.style.opacity = "0";
        window.setTimeout(function () {
          preloader.style.display = "none";
        }, 300);
      }, 350);
    }

    function setActiveNav(sectionId) {
      navLinks.forEach(function (link) {
        var target = link.getAttribute("data-scroll-target");
        if (target === sectionId) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    }

    function closeMobileNav() {
      if (navbarCollapse) {
        navbarCollapse.classList.remove("show");
      }
      if (navbarToggler) {
        navbarToggler.classList.remove("active");
        navbarToggler.setAttribute("aria-expanded", "false");
      }
    }

    function scrollToSection(id) {
      closeMobileNav();
      var element = document.getElementById(id);
      if (element) {
        var topOffset = 70;
        var elementPosition = element.getBoundingClientRect().top;
        var offsetPosition = elementPosition + window.pageYOffset - topOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
        setActiveNav(id);
      }
    }

    // Sticky header, scroll-to-top visibility, and scroll spy
    function handleScroll() {
      var scrollPos = window.scrollY || document.documentElement.scrollTop || 0;

      if (header) {
        if (scrollPos > 30) {
          header.classList.add("sticky");
        } else {
          header.classList.remove("sticky");
        }
      }

      if (scrollTopBtn) {
        scrollTopBtn.style.display = scrollPos > 120 ? "flex" : "none";
      }

      var sections = ["home", "services", "about", "contact"];
      for (var i = sections.length - 1; i >= 0; i--) {
        var sectionEl = document.getElementById(sections[i]);
        if (sectionEl) {
          var top = sectionEl.offsetTop - 120;
          if (scrollPos >= top) {
            setActiveNav(sections[i]);
            break;
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    // Mobile navbar toggle
    if (navbarToggler && navbarCollapse) {
      navbarToggler.addEventListener("click", function () {
        var isOpen = navbarCollapse.classList.toggle("show");
        navbarToggler.classList.toggle("active", isOpen);
        navbarToggler.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }

    // Smooth scroll links
    scrollLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        var targetId = link.getAttribute("data-scroll-target");
        if (targetId) {
          e.preventDefault();
          scrollToSection(targetId);
        }
      });
    });

    // Scroll to top button
    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Prevent jump on placeholder links (#0) and WhatsApp float button (no phone configured yet)
    placeholderLinks.forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
      });
    });

    if (whatsappFloat) {
      whatsappFloat.addEventListener("click", function (e) {
        e.preventDefault();
      });
    }

    // Contact form validation and client-side feedback (no simulated backend requests)
    function showError(message) {
      if (formError && formErrorText) {
        formErrorText.textContent = message;
        formError.style.display = "block";
      }
    }

    function clearError() {
      if (formError && formErrorText) {
        formError.style.display = "none";
        formErrorText.textContent = "";
      }
    }

    [nameInput, phoneInput, messageInput].forEach(function (input) {
      if (input) {
        input.addEventListener("input", clearError);
      }
    });

    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        var nameVal = nameInput ? nameInput.value.trim() : "";
        var phoneVal = phoneInput ? phoneInput.value.trim() : "";
        var messageVal = messageInput ? messageInput.value.trim() : "";

        if (!nameVal || !phoneVal || !messageVal) {
          showError("Por favor, preencha todos os campos obrigatórios.");
          return;
        }

        clearError();

        if (successName) {
          successName.textContent = nameVal;
        }
        if (successPhone) {
          successPhone.textContent = phoneVal;
        }

        contactForm.style.display = "none";
        if (formSuccess) {
          formSuccess.style.display = "block";
        }
      });
    }

    if (resetFormBtn && contactForm) {
      resetFormBtn.addEventListener("click", function () {
        contactForm.reset();
        clearError();
        if (formSuccess) {
          formSuccess.style.display = "none";
        }
        contactForm.style.display = "block";
      });
    }
  });
})();
