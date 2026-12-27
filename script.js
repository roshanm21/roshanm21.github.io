const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");
const contactDialog = document.querySelector(".contact-dialog");
const openContactButton = document.querySelector("[data-open-contact]");
const closeContactButton = document.querySelector(".contact-close");
const githubLink = document.querySelector("[data-github-link]");
const projectDialog = document.querySelector(".project-dialog");
const projectDialogClose = document.querySelector(".project-dialog-close");
const projectDialogLink = document.querySelector(".project-dialog-link");
const projectDialogTitle = document.querySelector("#project-dialog-title");
const projectDialogType = document.querySelector(".project-dialog-type");

menuButton.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.querySelector("span").textContent = isOpen ? "Close" : "Menu";
  document.body.classList.toggle("menu-open", isOpen);
});

openContactButton.addEventListener("click", () => {
  contactDialog.showModal();

  mainNav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.querySelector("span").textContent = "Menu";
  document.body.classList.remove("menu-open");
});

closeContactButton.addEventListener("click", () => contactDialog.close());

contactDialog.addEventListener("click", (event) => {
  if (event.target === contactDialog) contactDialog.close();
});

// githubLink.addEventListener("click", (event) => event.preventDefault());

// PROJECT LINK CONFIGURATION:
// Set data-project-url on each <article> above. data-project-type controls the dialog label.
const projects = document.querySelectorAll(".project");
const projectGrid = document.querySelector(".project-grid");

function openProject(project) {
  const title = project.querySelector("h3").textContent;
  const type = project.dataset.projectType;
  const url = project.dataset.projectUrl;

  projectDialogTitle.textContent = title;
  projectDialogType.textContent = type === "repo" ? "Repository" : "Project website";
  projectDialogLink.querySelector("span").textContent = type === "repo" ? "View repository" : "Visit website";
  projectDialogLink.href = url;
  projectDialog.showModal();
}

projects.forEach((project) => {
  project.addEventListener("click", () => openProject(project));

  project.addEventListener("mouseenter", () => {
    if (window.matchMedia("(max-width: 760px)").matches) return;

    project.classList.add("project-hovered");
    const projectIndex = Array.from(projects).indexOf(project) + 1;
    projectGrid.className = `project-grid hover-project-${projectIndex}`;
  });

  project.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openProject(project);
    }
  });

  project.addEventListener("mousemove", (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = project.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateX = (0.5 - y) * 12;
    const rotateY = (x - 0.5) * 12;

    project.style.setProperty("--rotate-x", `${rotateX}deg`);
    project.style.setProperty("--rotate-y", `${rotateY}deg`);
  });

  project.addEventListener("mouseleave", () => {
    project.classList.remove("project-hovered");
    projectGrid.className = "project-grid";
    project.style.setProperty("--rotate-x", "0deg");
    project.style.setProperty("--rotate-y", "0deg");
  });
});

projectDialogClose.addEventListener("click", () => projectDialog.close());

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

mainNav.addEventListener("click", (event) => {
  if (!event.target.matches("a") && !event.target.matches(".contact-button")) return;

  mainNav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.querySelector("span").textContent = "Menu";
  document.body.classList.remove("menu-open");
});
const artBoxes = document.querySelectorAll(".project-art[data-bg]");

const loadArtImage = (el) => {
  const url = el.getAttribute("data-bg");
  if (!url || el.dataset.bgStarted) return;
  el.dataset.bgStarted = "true";

  const img = new Image();
  img.src = url;

  const done = () => {
    el.style.backgroundImage = `url("${url}")`;
    el.classList.remove("is-loading");
    el.classList.add("is-loaded");
  };

  img.addEventListener("load", done, { once: true });
  img.addEventListener("error", done, { once: true });
};

if ("IntersectionObserver" in window) {
  const artObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          loadArtImage(entry.target);
          artObserver.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "200px 0px" }
  );

  artBoxes.forEach((el) => artObserver.observe(el));
} else {
  artBoxes.forEach(loadArtImage);
}