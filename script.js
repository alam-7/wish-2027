
/* =========================================
   DEAR TALAA — WEBSITE INTERACTIONS
   Happy New Year 2027
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      navLinks.classList.toggle("show");

      const isOpen = navLinks.classList.contains("show");

      menuToggle.textContent = isOpen ? "✕" : "☰";
      menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close menu after selecting a page

    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

      });

    });

  }

  // ACTIVE NAVIGATION LINK

  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-links a").forEach(link => {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }

  });

  // PHOTO GALLERY LIGHTBOX

  const galleryImages = document.querySelectorAll(".gallery-item img");

  if (galleryImages.length > 0) {

    const lightbox = document.createElement("div");

    lightbox.className = "lightbox";

    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="Close photo">×</button>
      <img class="lightbox-image" src="" alt="Enlarged photo">
    `;

    document.body.appendChild(lightbox);

    const enlargedImage = lightbox.querySelector(".lightbox-image");
    const closeButton = lightbox.querySelector(".lightbox-close");

    galleryImages.forEach(photo => {

      photo.addEventListener("click", () => {

        enlargedImage.src = photo.src;
        enlargedImage.alt = photo.alt;

        lightbox.classList.add("lightbox-active");
        document.body.style.overflow = "hidden";

      });

    });

    function closeLightbox() {

      lightbox.classList.remove("lightbox-active");
      document.body.style.overflow = "";

    }

    closeButton.addEventListener("click", closeLightbox);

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

});
