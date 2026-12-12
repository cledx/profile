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

    const images = project.images.length ? project.images : [];
    const firstSrc = images[0] || "";
    mainImg.src = firstSrc;
    mainImg.alt = `${project.name} screenshot`;

    thumbsEl.innerHTML = "";
    images.forEach((src, index) => {
      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = `project-modal__thumb${index === 0 ? " is-active" : ""}`;
      thumb.setAttribute("role", "listitem");
      thumb.setAttribute("aria-label", `Screenshot ${index + 1}`);
      thumb.innerHTML = `<img src="${src}" alt="">`;

      thumb.addEventListener("click", () => {
        mainImg.src = src;
        thumbsEl.querySelectorAll(".project-modal__thumb").forEach((t) => {
          t.classList.remove("is-active");
        });
        thumb.classList.add("is-active");
      });

      thumbsEl.appendChild(thumb);
    });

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

    if (project.online) {
      const siteLink = document.createElement("a");
      siteLink.href = project.url;
      siteLink.target = "_blank";
      siteLink.rel = "noopener noreferrer";
      if (project.link_label) {
        siteLink.className = "project-modal__link project-modal__link--labeled";
        siteLink.innerHTML = '<i class="fas fa-sign-in-alt" aria-hidden="true"></i>';
        const label = document.createElement("span");
        label.textContent = project.link_label;
        siteLink.appendChild(label);
      } else {
        siteLink.className = "project-modal__link";
        siteLink.innerHTML = '<i class="fas fa-external-link-alt" aria-hidden="true"></i><span class="visually-hidden">Live site</span>';
      }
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
