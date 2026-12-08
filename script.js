(() => {
  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Enable progressive reveal animations only when JS is running
  if (!prefersReducedMotion) {
    root.classList.add("has-reveal");
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  const navLinks = Array.from(document.querySelectorAll(".site-nav .nav-link"));

  const closeMenu = () => {
    if (!siteNav || !navToggle) return;
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        siteNav.classList.contains("is-open") &&
        !siteNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  // Scroll reveal observer
  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // Active section link highlight
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  if ("IntersectionObserver" in window && sections.length > 0) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", matches);
          });
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sections.forEach((section) => navObserver.observe(section));
  }

  // Skills category filter
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const skillCards = Array.from(document.querySelectorAll("#skills-grid .skill-card"));

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      skillCards.forEach((card) => {
        const matches = selected === "all" || card.dataset.category === selected;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Copy email address
  const copyBtn = document.getElementById("copy-email-btn");
  const copyFeedback = document.getElementById("copy-feedback");

  if (copyBtn) {
    let feedbackTimer;

    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "arishwaran27102007@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied";
        if (copyFeedback) {
          copyFeedback.textContent = `Copied ${email} to clipboard.`;
        }
      } catch {
        if (copyFeedback) {
          copyFeedback.textContent = `Copy manually: ${email}`;
        }
      }

      clearTimeout(feedbackTimer);
      feedbackTimer = setTimeout(() => {
        copyBtn.textContent = "Copy";
        if (copyFeedback) {
          copyFeedback.textContent = "";
        }
      }, 2600);
    });
  }

  // Quick email draft launcher via mailto:
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("sender-name")?.value.trim() || "";
      const subject = document.getElementById("mail-subject")?.value.trim() || "Portfolio Inquiry";
      const message = document.getElementById("mail-message")?.value.trim() || "";

      const body = `Hi Arishwaran,\n\n${message}\n\n— ${name}`;
      const mailtoUrl =
        `mailto:arishwaran27102007@gmail.com` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoUrl;
    });
  }

  // Keep footer year current
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
