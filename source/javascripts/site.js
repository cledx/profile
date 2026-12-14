document.addEventListener("DOMContentLoaded", () => {
  const banner = document.querySelector(".banner");
  const navbar = document.getElementById("site-navbar");

  if (banner && navbar) {
    const observer = new IntersectionObserver(
      ([entry]) => {
        navbar.classList.toggle("site-navbar--visible", !entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(banner);
  }

  initProjectModal();
});

function initProjectModal() {
  const dataEl = document.getElementById("projects-data");
  const modalEl = document.getElementById("projectModal");
  if (!dataEl || !modalEl || typeof bootstrap === "undefined") return;

  const projects = JSON.parse(dataEl.textContent);
  const modal = new bootstrap.Modal(modalEl);
  const mainImg = document.getElementById("projectModalMain");
  const thumbsEl = document.getElementById("projectModalThumbs");
  const titleEl = document.getElementById("projectModalTitle");
  const descriptionEl = document.getElementById("projectModalDescription");
  const highlightsEl = document.getElementById("projectModalHighlights");
  const linksEl = document.getElementById("projectModalLinks");
  const zoomBtn = document.getElementById("projectModalZoom");
  const lightbox = document.getElementById("projectLightbox");
  const lightboxImg = document.getElementById("projectLightboxImg");
  const lightboxCount = document.getElementById("projectLightboxCount");

  let images = [];
  let imageAlt = "";
  let current = 0;

  const showImage = (index) => {
    if (!images.length) {
      mainImg.removeAttribute("src");
      return;
    }
    current = (index + images.length) % images.length;
    mainImg.src = images[current];
    thumbsEl.querySelectorAll(".project-modal__thumb").forEach((t, i) => {
      t.classList.toggle("is-active", i === current);
    });
    if (!lightbox.hidden) {
      lightboxImg.src = images[current];
      lightboxImg.alt = `${imageAlt} ${current + 1} of ${images.length}`;
      lightboxCount.textContent = `${current + 1} / ${images.length}`;
    }
  };

  // Full-size view: the screenshot without the CRT scanlines (hidden via body.lightbox-open).
  const openLightbox = () => {
    if (!images.length) return;
    lightbox.hidden = false;
    lightbox.classList.toggle("is-single", images.length < 2);
    document.body.classList.add("lightbox-open");
    showImage(current);
    lightbox.querySelector(".lightbox__close").focus();
  };

  const closeLightbox = () => {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    zoomBtn.focus();
  };

  zoomBtn.addEventListener("click", openLightbox);
  lightbox.querySelector(".lightbox__close").addEventListener("click", closeLightbox);
  lightbox.querySelector(".lightbox__nav--prev").addEventListener("click", () => showImage(current - 1));
  lightbox.querySelector(".lightbox__nav--next").addEventListener("click", () => showImage(current + 1));
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox || event.target.classList.contains("lightbox__stage")) closeLightbox();
  });

  // Capture phase, so Escape closes only the full-size view and not the Bootstrap modal under it.
  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") {
      event.stopPropagation();
      event.preventDefault();
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      showImage(current - 1);
    } else if (event.key === "ArrowRight") {
      showImage(current + 1);
    }
  }, true);

  modalEl.addEventListener("hidden.bs.modal", closeLightbox);

  const openProject = (project) => {
    titleEl.textContent = project.name;
    descriptionEl.textContent = project.description;

    highlightsEl.innerHTML = "";
    (project.highlights || []).forEach((text) => {
      const item = document.createElement("li");
      item.textContent = text;
      highlightsEl.appendChild(item);
    });
    highlightsEl.hidden = !highlightsEl.children.length;

    images = project.images.length ? project.images : [];
    imageAlt = `${project.name} screenshot`;
    mainImg.alt = imageAlt;

    thumbsEl.innerHTML = "";
    images.forEach((src, index) => {
      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = "project-modal__thumb";
      thumb.setAttribute("role", "listitem");
      thumb.setAttribute("aria-label", `Screenshot ${index + 1}`);
      thumb.innerHTML = `<img src="${src}" alt="">`;
      thumb.addEventListener("click", () => showImage(index));
      thumbsEl.appendChild(thumb);
    });
    showImage(0);

    linksEl.innerHTML = "";
    if (project.github) {
      const githubLink = document.createElement("a");
      githubLink.href = project.github;
      githubLink.className = "project-modal__link";
      githubLink.target = "_blank";
      githubLink.rel = "noopener noreferrer";
      githubLink.innerHTML = '<i class="fa-brands fa-github" aria-hidden="true"></i><span class="visually-hidden">GitHub</span>';
      linksEl.appendChild(githubLink);
    }

    if (project.online && project.links && project.links.length) {
      // Labeled buttons (e.g. "Try the demo", "Tester log in"), in the order listed in projects.yml.
      project.links.forEach((link) => {
        const button = document.createElement("a");
        button.href = link.url;
        button.target = "_blank";
        button.rel = "noopener noreferrer";
        button.className = `project-modal__link project-modal__link--labeled${link.primary ? " is-primary" : ""}`;
        if (link.icon) {
          const icon = document.createElement("i");
          icon.className = link.icon;
          icon.setAttribute("aria-hidden", "true");
          button.appendChild(icon);
        }
        const label = document.createElement("span");
        label.textContent = link.label;
        button.appendChild(label);
        linksEl.appendChild(button);
      });
    } else if (project.online) {
      const siteLink = document.createElement("a");
      siteLink.href = project.url;
      siteLink.target = "_blank";
      siteLink.rel = "noopener noreferrer";
      siteLink.className = "project-modal__link";
      siteLink.innerHTML = '<i class="fas fa-external-link-alt" aria-hidden="true"></i><span class="visually-hidden">Live site</span>';
      linksEl.appendChild(siteLink);
    }
  };

  document.querySelectorAll(".project-crt-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const index = Number.parseInt(trigger.dataset.projectIndex, 10);
      const project = projects[index];
      if (!project) return;
      openProject(project);
      modal.show();
    });
  });
}
