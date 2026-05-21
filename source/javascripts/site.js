document.addEventListener("DOMContentLoaded", () => {
  const banner = document.querySelector(".banner");
  const navbar = document.getElementById("site-navbar");

  if (!banner || !navbar) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      navbar.classList.toggle("site-navbar--visible", !entry.isIntersecting);
    },
    { threshold: 0 }
  );

  observer.observe(banner);
});
