
document.addEventListener("DOMContentLoaded", function () {

  // =================================
  // MOBILE NAVIGATION
  // =================================

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {
      navLinks.classList.toggle("nav-active");

      const isOpen = navLinks.classList.contains("nav-active");

      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("nav-active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      });
    });
  }


  // =================================
  // ACTIVE NAVIGATION LINK
  // =================================

  const currentPage = window.location.pathname
    .split("/")
    .pop() || "index.html";

  document.querySelectorAll(".nav-links a").forEach(function (link) {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
    }

  });


  // =================================
  // PHOTO LIGHTBOX
  // =================================

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");

  function closeLightbox() {

    if (!lightbox) return;

    lightbox.classList.remove("lightbox-active");
    document.body.style.overflow = "";

    if (lightboxImage) {
      lightboxImage.src = "";
    }

  }

  document.querySelectorAll(
    ".gallery-item img, .chapter-card img"
  ).forEach(function (img) {

    img.style.cursor = "zoom-in";

    img.addEventListener("click", function () {

      if (!lightbox || !lightboxImage) return;

      lightboxImage.src = img.currentSrc || img.src;
      lightboxImage.alt = img.alt || "Photograph";

      lightbox.classList.add("lightbox-active");
      document.body.style.overflow = "hidden";

    });

  });


  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {

    lightbox.addEventListener("click", function (event) {

      if (event.target === lightbox) {
        closeLightbox();
      }

    });

  }


  // Close lightbox using Escape key

  document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
      closeLightbox();
    }

  });


  // =================================
  // IMAGE ERROR DETECTION
  // =================================

  document.querySelectorAll("img").forEach(function (img) {

    img.addEventListener("error", function () {

      console.error("Image not found:", img.getAttribute("src"));

    });

  });

});
