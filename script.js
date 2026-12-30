
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-links a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  const lightbox = document.querySelector(".lightbox");

  document.querySelectorAll(".photo-grid img").forEach(photo => {
    photo.addEventListener("click", () => {
      if (!lightbox) return;
      lightbox.innerHTML = "";
      const enlarged = document.createElement("img");
      enlarged.src = photo.src;
      enlarged.alt = photo.alt;
      lightbox.appendChild(enlarged);
      lightbox.classList.add("show");
    });
  });

  if (lightbox) {
    lightbox.addEventListener("click", () => {
      lightbox.classList.remove("show");
    });
  }
});
