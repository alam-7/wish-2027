
document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("nav-active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("nav-active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // PHOTO LIGHTBOX
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxClose = document.getElementById("lightboxClose");

  if (lightbox && lightboxImage) {

    const galleryImages = document.querySelectorAll(".gallery-item img");

    galleryImages.forEach(image => {
      image.style.cursor = "zoom-in";

      image.addEventListener("click", () => {
        lightboxImage.src = image.currentSrc || image.src;
        lightboxImage.alt = image.alt || "Gallery photograph";

        lightbox.classList.add("active");
        document.body.classList.add("lightbox-open");
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove("active");
      document.body.classList.remove("lightbox-open");
      lightboxImage.src = "";
    };

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeLightbox();
      }
    });
  }

  // UPDATE COPYRIGHT YEAR IF ELEMENT EXISTS
  const yearElement = document.querySelector("[data-current-year]");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

});
