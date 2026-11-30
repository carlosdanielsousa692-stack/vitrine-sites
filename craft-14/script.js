(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    // 1. Preloader
    var preloader = document.getElementById("preloader");
    if (preloader) {
      setTimeout(function () {
        preloader.style.opacity = "0";
        preloader.style.pointerEvents = "none";
        setTimeout(function () {
          preloader.style.display = "none";
        }, 500);
      }, 600);
    }

    // 2. Hero crossfade between the two matching portraits
    var heroImages = document.querySelectorAll("#home .hero-bg-img");
    if (heroImages.length > 1) {
      var activeHeroIdx = 0;
      setInterval(function () {
        heroImages[activeHeroIdx].classList.remove("is-active");
        activeHeroIdx = (activeHeroIdx + 1) % heroImages.length;
        heroImages[activeHeroIdx].classList.add("is-active");
      }, 5000);
    }

    // 3. Sticky header, scroll-top button, and active nav section tracking
    var header = document.getElementById("mainHeader");
    var scrollTopBtn = document.getElementById("scrollTopBtn");
    var navLinks = document.querySelectorAll("#nav .nav-link-scroll");
    var sectionIds = ["home", "services", "about", "consultoria"];

    function updateActiveSection(currentId) {
      navLinks.forEach(function (link) {
        var target = link.getAttribute("data-target");
        if (target === currentId) {
          link.classList.add("active");
        } else {
          link.classList.remove("active");
        }
      });
    }

    function onScroll() {
      var scrollY = window.pageYOffset || document.documentElement.scrollTop;

      if (header) {
        if (scrollY > 50) {
          header.classList.add("sticky");
        } else {
          header.classList.remove("sticky");
        }
      }

      if (scrollTopBtn) {
        scrollTopBtn.style.display = scrollY > 50 ? "flex" : "none";
      }

      var aboutEl = document.getElementById("about");
      var servicesEl = document.getElementById("services");
      var consultoriaEl = document.getElementById("consultoria");

      if (consultoriaEl && scrollY >= consultoriaEl.offsetTop - 140) {
        updateActiveSection("consultoria");
      } else if (aboutEl && scrollY >= aboutEl.offsetTop - 140) {
        updateActiveSection("about");
      } else if (servicesEl && scrollY >= servicesEl.offsetTop - 140) {
        updateActiveSection("services");
      } else {
        updateActiveSection("home");
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 4. Mobile menu toggle
    var mobileMenuBtn = document.getElementById("mobileMenuBtn");
    var navbarCollapse = document.getElementById("navbarSupportedContent");

    function closeMobileMenu() {
      if (mobileMenuBtn) {
        mobileMenuBtn.classList.remove("active");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
      if (navbarCollapse) {
        navbarCollapse.classList.remove("show");
      }
    }

    if (mobileMenuBtn && navbarCollapse) {
      mobileMenuBtn.addEventListener("click", function () {
        var isOpen = navbarCollapse.classList.toggle("show");
        mobileMenuBtn.classList.toggle("active", isOpen);
        mobileMenuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      });
    }

    // 5. Smooth scrolling for internal section links
    var scrollTriggers = document.querySelectorAll("[data-scroll-to]");
    scrollTriggers.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        var targetId = el.getAttribute("data-scroll-to");
        if (targetId && sectionIds.indexOf(targetId) !== -1) {
          var targetEl = document.getElementById(targetId);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth" });
          }
        }
        closeMobileMenu();
      });
    });

    if (scrollTopBtn) {
      scrollTopBtn.addEventListener("click", function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    // Prevent hash jump on placeholder social links
    var deadLinks = document.querySelectorAll("[data-prevent-default]");
    deadLinks.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
      });
    });

    // 6. Consultancy Section Form (client-side validation & feedback)
    var consultancyForm = document.getElementById("consultancyForm");
    var consultancySuccess = document.getElementById("consultancySuccess");
    var consultancyError = document.getElementById("consultancyError");
    var consultancyErrorText = document.getElementById("consultancyErrorText");
    var consultancyResetBtn = document.getElementById("consultancyResetBtn");
    var consultancyName = document.getElementById("consultancyName");
    var consultancyPhone = document.getElementById("consultancyPhone");
    var consultancyMessage = document.getElementById("consultancyMessage");

    if (consultancyForm) {
      consultancyForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var nameVal = consultancyName ? consultancyName.value.trim() : "";
        var phoneVal = consultancyPhone ? consultancyPhone.value.trim() : "";
        var msgVal = consultancyMessage ? consultancyMessage.value.trim() : "";

        if (!nameVal || !phoneVal || !msgVal) {
          if (consultancyErrorText) {
            consultancyErrorText.textContent = "Por favor, preencha todos os campos obrigatórios (*).";
          }
          if (consultancyError) {
            consultancyError.style.display = "block";
          }
          return;
        }

        if (consultancyError) {
          consultancyError.style.display = "none";
        }
        consultancyForm.style.display = "none";
        if (consultancySuccess) {
          consultancySuccess.style.display = "block";
        }
        consultancyForm.reset();
      });
    }

    if (consultancyResetBtn) {
      consultancyResetBtn.addEventListener("click", function () {
        if (consultancySuccess) {
          consultancySuccess.style.display = "none";
        }
        if (consultancyForm) {
          consultancyForm.style.display = "block";
        }
      });
    }

    // 7. Contact Modal open/close & form validation
    var contactModal = document.getElementById("contactModal");
    var openContactTriggers = document.querySelectorAll("[data-open-contact-modal]");
    var closeContactTriggers = document.querySelectorAll("[data-close-contact-modal]");
    var contactForm = document.getElementById("contactForm");
    var contactSuccess = document.getElementById("contactSuccess");
    var contactError = document.getElementById("contactError");
    var contactErrorText = document.getElementById("contactErrorText");
    var contactSuccessCloseBtn = document.getElementById("contactSuccessCloseBtn");
    var contactName = document.getElementById("contactName");
    var contactPhone = document.getElementById("contactPhone");
    var contactMessage = document.getElementById("contactMessage");

    function openContactModal() {
      if (contactModal) {
        contactModal.style.display = "block";
        document.body.style.overflow = "hidden";
      }
      closeMobileMenu();
    }

    function closeContactModal() {
      if (contactModal) {
        contactModal.style.display = "none";
        document.body.style.overflow = "";
      }
    }

    function resetContactModalView() {
      if (contactSuccess) {
        contactSuccess.style.display = "none";
      }
      if (contactError) {
        contactError.style.display = "none";
      }
      if (contactForm) {
        contactForm.style.display = "block";
      }
    }

    openContactTriggers.forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        openContactModal();
      });
    });

    closeContactTriggers.forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeContactModal();
      });
    });

    if (contactModal) {
      contactModal.addEventListener("click", function (e) {
        if (e.target === contactModal) {
          closeContactModal();
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && contactModal && contactModal.style.display === "block") {
        closeContactModal();
      }
    });

    if (contactForm) {
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var nameVal = contactName ? contactName.value.trim() : "";
        var phoneVal = contactPhone ? contactPhone.value.trim() : "";
        var msgVal = contactMessage ? contactMessage.value.trim() : "";

        if (!nameVal || !phoneVal || !msgVal) {
          if (contactErrorText) {
            contactErrorText.textContent = "Por favor, preencha todos os campos obrigatórios (*).";
          }
          if (contactError) {
            contactError.style.display = "block";
          }
          return;
        }

        if (contactError) {
          contactError.style.display = "none";
        }
        contactForm.style.display = "none";
        if (contactSuccess) {
          contactSuccess.style.display = "block";
        }
        contactForm.reset();
      });
    }

    if (contactSuccessCloseBtn) {
      contactSuccessCloseBtn.addEventListener("click", function () {
        resetContactModalView();
        closeContactModal();
      });
    }
  });
})();
