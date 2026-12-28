const root = document.documentElement;
root.classList.add("js");

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const themeToggle = document.querySelector(".theme-toggle");
const themeColorMeta = document.querySelector("#theme-color-meta");
const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector("#nav-panel");
const scrollProgress = document.querySelector(".scroll-progress");

/* --------------------------------------------------------------------------
   Theme Toggle & Persistence
   -------------------------------------------------------------------------- */
function readSavedTheme() {
  try {
    return localStorage.getItem("portfolio-theme");
  } catch (error) {
    console.warn("Could not read the saved theme preference.", error);
    return null;
  }
}

function setTheme(theme) {
  const validTheme = theme === "light" ? "light" : "dark";
  root.dataset.theme = validTheme;
  if (themeColorMeta) {
    themeColorMeta.setAttribute("content", validTheme === "dark" ? "#050807" : "#f3f7f5");
  }
  if (themeToggle) {
    const nextTheme = validTheme === "dark" ? "light" : "dark";
    themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    themeToggle.innerHTML = `<i class="fa-solid fa-${nextTheme === "light" ? "sun" : "moon"}" aria-hidden="true"></i>`;
  }
  try {
    localStorage.setItem("portfolio-theme", validTheme);
  } catch (error) {
    console.warn("Could not save the theme preference.", error);
  }
}

setTheme(readSavedTheme() || "dark");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    setTheme(root.dataset.theme === "dark" ? "light" : "dark");
  });
}

/* --------------------------------------------------------------------------
   Mobile Navigation Menu
   -------------------------------------------------------------------------- */
function setMenuOpen(isOpen) {
  if (!navPanel || !menuToggle) return;
  navPanel.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  menuToggle.innerHTML = `<i class="fa-solid fa-${isOpen ? "xmark" : "bars"}" aria-hidden="true"></i>`;
}

if (menuToggle && navPanel) {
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
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      !navPanel.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      setMenuOpen(false);
    }
  });
}

/* --------------------------------------------------------------------------
   Navbar Glass Scroll State & Scroll Progress Indicator (lightweight rAF)
   -------------------------------------------------------------------------- */
const siteHeader = document.querySelector(".site-header");
if (siteHeader || (scrollProgress && !reducedMotion.matches)) {
  let ticking = false;
  function updateHeaderOnScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollTop > 18);
    }
    if (scrollProgress && !reducedMotion.matches) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));
      scrollProgress.style.transform = `scaleX(${ratio})`;
    }
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeaderOnScroll);
      ticking = true;
    }
  }, { passive: true });
  updateHeaderOnScroll();
}

/* --------------------------------------------------------------------------
   Hero Typing Role Animation
   -------------------------------------------------------------------------- */
const roleElement = document.querySelector(".typing-text");
const roles = [
  "Aspiring Security Researcher",
  "Vulnerability Research Learner",
  "OSINT & Network Security Student",
  "Ethical Hacking Learner"
];

if (roleElement) {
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
        window.setTimeout(animateRole, 1800);
        return;
      }
      if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
      characterIndex += deleting ? -1 : 1;
      window.setTimeout(animateRole, deleting ? 36 : 68);
    }

    window.setTimeout(() => {
      deleting = true;
      animateRole();
    }, 2200);
  }
}

/* --------------------------------------------------------------------------
   Project Category Filters
   -------------------------------------------------------------------------- */
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const emptyMessage = document.querySelector(".filter-empty");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    let visibleProjects = 0;

    filterButtons.forEach((filter) => {
      const isSelected = filter === button;
      filter.classList.toggle("is-selected", isSelected);
      filter.setAttribute("aria-pressed", String(isSelected));
    });

    projectCards.forEach((card) => {
      const tags = (card.dataset.tags || card.dataset.category || "").split(/\s+/).filter(Boolean);
      const isVisible = selected === "all" || card.dataset.category === selected || tags.includes(selected);
      card.hidden = !isVisible;
      if (isVisible) {
        card.classList.add("is-visible");
        visibleProjects += 1;
      }
    });

    if (emptyMessage) {
      emptyMessage.hidden = visibleProjects > 0;
    }
  });
});

/* --------------------------------------------------------------------------
   Scroll Reveal Observer
   -------------------------------------------------------------------------- */
const revealElements = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

/* --------------------------------------------------------------------------
   Active Navigation Section Spy
   -------------------------------------------------------------------------- */
const navigationLinks = [...document.querySelectorAll(".nav-links a")];
const observedSections = navigationLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length) {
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
  }, { rootMargin: "-18% 0px -68% 0px" });

  observedSections.forEach((section) => navigationObserver.observe(section));
}

/* --------------------------------------------------------------------------
   Contact Form (Formspree-ready)
   -------------------------------------------------------------------------- */
const contactForm = document.querySelector(".contact-form");
const formStatus = document.querySelector(".form-status");
const submitButton = contactForm ? contactForm.querySelector(".form-submit") : null;

if (contactForm && formStatus && submitButton) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    formStatus.classList.remove("is-error", "is-success");
    const endpoint = (contactForm.dataset.endpoint || "").trim();

    if (!endpoint) {
      formStatus.textContent = "This form is not connected yet. Add your Formspree endpoint in index.html, or contact me via LinkedIn.";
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
        formStatus.textContent = "Your message could not be sent. Please try again later or reach out on LinkedIn.";
        formStatus.classList.add("is-error");
        return;
      }
      contactForm.reset();
      formStatus.textContent = "Thanks — your message has been sent.";
      formStatus.classList.add("is-success");
    } catch (error) {
      formStatus.textContent = "A network error prevented sending. Please try again or reach out on LinkedIn.";
      formStatus.classList.add("is-error");
    } finally {
      submitButton.disabled = false;
    }
  });
}

/* --------------------------------------------------------------------------
   Dynamic Footer Year
   -------------------------------------------------------------------------- */
const yearEl = document.querySelector("#current-year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
