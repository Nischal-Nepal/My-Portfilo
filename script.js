
const root = document.documentElement;
root.classList.add("js");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector("#nav-panel");

function readSavedTheme() {
  try {
    return localStorage.getItem("portfolio-theme");
  } catch (error) {
    console.warn("Could not read the saved theme preference.", error);
    return null;
  }
}

function setTheme(theme) {
  root.dataset.theme = theme;
  const nextTheme = theme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
  themeToggle.innerHTML = `<i class="fa-solid fa-${nextTheme === "light" ? "sun" : "moon"}" aria-hidden="true"></i>`;
  try {
    localStorage.setItem("portfolio-theme", theme);
  } catch (error) {
    console.warn("Could not save the theme preference.", error);
  }
}

setTheme(readSavedTheme() || "dark");
themeToggle.addEventListener("click", () => {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

function setMenuOpen(isOpen) {
  navPanel.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  menuToggle.innerHTML = `<i class="fa-solid fa-${isOpen ? "xmark" : "bars"}" aria-hidden="true"></i>`;
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});
navPanel.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});
document.addEventListener("click", (event) => {
  if (menuToggle.getAttribute("aria-expanded") === "true" && !navPanel.contains(event.target) && !menuToggle.contains(event.target)) {
    setMenuOpen(false);
  }
});

const roleElement = document.querySelector(".typing-text");
const roles = ["Cybersecurity Enthusiast", "Security Researcher in Training", "Network Security Learner"];
if (reducedMotion.matches) {
  roleElement.textContent = roles[0];
} else {
  let roleIndex = 0;
  let characterIndex = roles[0].length;
  let deleting = false;

  function animateRole() {
    const role = roles[roleIndex];
    roleElement.textContent = role.slice(0, characterIndex);

    if (!deleting && characterIndex === role.length) {
      deleting = true;
      window.setTimeout(animateRole, 1500);
      return;
    }
    if (deleting && characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
    characterIndex += deleting ? -1 : 1;
    window.setTimeout(animateRole, deleting ? 42 : 75);
  }

  window.setTimeout(() => {
    deleting = true;
    animateRole();
  }, 2200);
}

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const emptyMessage = document.querySelector(".filter-empty");
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    let visibleProjects = 0;
    filterButtons.forEach((filter) => {
      const isSelected = filter === button;
      filter.classList.toggle("is-selected", isSelected);
      filter.setAttribute("aria-pressed", String(isSelected));
    });
    projectCards.forEach((card) => {
      const isVisible = category === "all" || card.dataset.category === category;
      card.hidden = !isVisible;
      visibleProjects += Number(isVisible);
    });
    emptyMessage.hidden = visibleProjects > 0;
  });
});

const revealElements = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

const navigationLinks = [...document.querySelectorAll(".nav-links a")];
const observedSections = navigationLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);
if ("IntersectionObserver" in window) {
  const navigationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigationLinks.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${entry.target.id}`;
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  observedSections.forEach((section) => navigationObserver.observe(section));
}

const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const submitButton = contactForm.querySelector(".form-submit");
contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.classList.remove("is-error", "is-success");
  const endpoint = contactForm.dataset.endpoint.trim();
  if (!endpoint) {
    formStatus.textContent = "The form is not connected yet. Add your Formspree endpoint in index.html, or contact me on LinkedIn.";
    formStatus.classList.add("is-error");
    return;
  }

  if (!endpoint.startsWith("https://formspree.io/")) {
    formStatus.textContent = "The form endpoint must be a valid HTTPS Formspree URL.";
    formStatus.classList.add("is-error");
    return;
  }

  submitButton.disabled = true;
  formStatus.textContent = "Sending your message…";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" }
    });
    if (!response.ok) {
      formStatus.textContent = "Your message could not be sent. Please try again later or contact me on LinkedIn.";
      formStatus.classList.add("is-error");
      return;
    }
    contactForm.reset();
    formStatus.textContent = "Thanks—your message has been sent.";
    formStatus.classList.add("is-success");
  } catch (error) {
    formStatus.textContent = "A network error prevented sending. Please try again or contact me on LinkedIn.";
    formStatus.classList.add("is-error");
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
