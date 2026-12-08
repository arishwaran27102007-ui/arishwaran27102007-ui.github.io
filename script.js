(() => {
  "use strict";

  const PROJECTS = [
    {
      id: "ajv-collegeconnect",
      title: "AJV CollegeConnect",
      subtitle: "Containerized Full-Stack Campus Portal with 3D Interactive UI",
      category: "Full-Stack",
      badge: "Live Web App",
      summary:
        "A containerized full-stack college portal built with Next.js, TypeScript, Prisma, PostgreSQL, and Three.js 3D UI, deployed live on Render.",
      problem:
        "Students and campus teams often juggle fragmented notices, schedules, and portal tools across disconnected pages without a unified, responsive campus hub.",
      architecture: [
        "App Router full-stack architecture in Next.js + TypeScript styled with Tailwind CSS and interactive Three.js 3D UI elements.",
        "Relational data modeling and type-safe queries backed by PostgreSQL and Prisma ORM.",
        "Multi-stage Docker containerization built for reproducible deployment and hosted on Render.",
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "PostgreSQL",
        "Prisma",
        "Docker",
        "Render",
        "Three.js",
      ],
      repoUrl: "https://github.com/arishwaran27102007-ui/ajv-collegeconnect",
      isDirectRepo: true,
      liveUrl: "https://ajv-collegeconnect-1.onrender.com",
      supportsIframe: true,
      previewTitle: "Live Web Deployment",
      previewLines: [
        "URL: https://ajv-collegeconnect-1.onrender.com",
        "Stack: Next.js · TypeScript · Prisma · PostgreSQL · Three.js",
      ],
    },
    {
      id: "local-android-ai-assistant",
      title: "Local Android AI Personal Assistant",
      subtitle: "Offline-First Mobile Assistant via Termux, Qwen 2.5 & Tamil Edge TTS",
      category: "AI & GenAI",
      badge: "Offline-First AI",
      summary:
        "Privacy-first personal assistant running directly on Android using Termux (db_vault.py, assistant.py), PocketPal AI local GGUF inference, and Tamil Edge TTS.",
      problem:
        "Cloud-hosted assistants require constant internet access and send personal notes and queries to external servers.",
      architecture: [
        "Termux runtime orchestrating assistant.py and db_vault.py for local persistent storage and structured assistant memory.",
        "On-device LLM inference powered by PocketPal AI running quantized qwen2.5-1.5b-instruct-q4_k_m.gguf.",
        "Natural bilingual/regional voice synthesis integrated via Tamil Edge TTS (ta-IN-PallaviNeural).",
      ],
      stack: [
        "Python",
        "Termux",
        "PocketPal AI",
        "Qwen 2.5 1.5B (GGUF)",
        "Edge TTS",
        "Local Vault DB",
      ],
      repoUrl: "https://github.com/arishwaran27102007-ui?tab=repositories",
      isDirectRepo: false,
      supportsIframe: false,
      previewTitle: "Local Runtime Console Preview",
      previewLines: [
        "$ python assistant.py --vault db_vault.py",
        "[vault] Loaded local persistent context store",
        "[llm]   Connected to PocketPal AI -> qwen2.5-1.5b-instruct-q4_k_m.gguf",
        "[tts]   Voice profile active: ta-IN-PallaviNeural",
        "[ready] Offline Android PA listening for local commands...",
      ],
    },
    {
      id: "sih-mine-safety-rover",
      title: "AI-Powered Underground Mine Safety & Rescue Rover",
      subtitle: "Multi-Sensor Hazard Telemetry & Long-Range LoRa Rescue Architecture",
      category: "Robotics & IoT",
      badge: "SIH 2026 · PS 26039",
      summary:
        "Autonomous hazard-monitoring rover designed for underground mine safety using ESP32/Arduino, MQ-4/MQ-7 gas sensors, MLX90640 thermal imaging, DHT22, and LoRa telemetry.",
      problem:
        "Underground mine rescues expose human teams to toxic gases, thermal hotspots, and collapsed tunnels where Wi-Fi and cellular links fail.",
      architecture: [
        "ESP32 and Arduino sensor-fusion node polling MQ-4 (methane), MQ-7 (carbon monoxide), DHT22 (temperature/humidity), and MLX90640 thermal array.",
        "Sub-GHz LoRa SX1276/SX1278 transceiver pipeline transmitting real-time hazard packets through underground interference.",
        "Autonomous mobility platform built for pre-entry tunnel scouting and survivor thermal hotspot flagging.",
      ],
      stack: [
        "ESP32",
        "Arduino",
        "MQ-4 / MQ-7",
        "MLX90640 Thermal",
        "DHT22",
        "LoRa SX1276/SX1278",
      ],
      repoUrl: "https://github.com/arishwaran27102007-ui?tab=repositories",
      isDirectRepo: false,
      supportsIframe: false,
      previewTitle: "Embedded Hardware & Telemetry Blueprint",
      previewLines: [
        "[NODE]   ESP32 + Arduino Sensor Controller",
        "[GAS]    MQ-4 (CH4) & MQ-7 (CO) Threshold Polling",
        "[THERM]  MLX90640 32x24 IR Heatmap Stream",
        "[ENV]    DHT22 Ambient Temp & Humidity",
        "[LINK]   LoRa SX1276/SX1278 -> Surface Rescue Base",
      ],
    },
    {
      id: "sofdiff-sar-optical-fusion",
      title: "SoFDiff",
      subtitle: "Generative AI SAR-Optical Image Fusion Diffusion Pipeline",
      category: "AI & GenAI",
      badge: "ISRO BAH 2026",
      summary:
        "Generative diffusion pipeline engineered for the ISRO Bharatiya Antariksh Hackathon 2026 to fuse LISS-IV optical and Sentinel-1 SAR satellite imagery.",
      problem:
        "Optical Earth-observation imagery (LISS-IV) suffers from cloud occlusion, while Sentinel-1 SAR penetrates clouds but lacks intuitive spectral interpretability.",
      architecture: [
        "Multi-modal conditioning pipeline aligning Sentinel-1 SAR structural backscatter with LISS-IV optical spectral bands.",
        "Diffusion-based generative reconstruction producing cloud-free, high-clarity fused surface representations.",
        "Designed for downstream Earth-observation analysis in agriculture, terrain mapping, and disaster response.",
      ],
      stack: [
        "Python",
        "Diffusion Models",
        "Generative AI",
        "LISS-IV",
        "Sentinel-1 SAR",
        "Image Fusion",
      ],
      repoUrl: "https://github.com/arishwaran27102007-ui?tab=repositories",
      isDirectRepo: false,
      supportsIframe: false,
      previewTitle: "Generative AI Pipeline Overview",
      previewLines: [
        "Input A: Sentinel-1 SAR (All-weather backscatter)",
        "Input B: LISS-IV Optical (High-res multispectral)",
        "Stage 1: Spatial Co-Registration & Feature Conditioning",
        "Stage 2: Iterative Diffusion Denoising (SoFDiff)",
        "Output : Cloud-Resilient SAR-Optical Fused Imagery",
      ],
    },
    {
      id: "autonomous-obstacle-robot",
      title: "Autonomous Obstacle Detection Robot",
      subtitle: "Ultrasonic 4WD Rover + ESP32-CAM & Arduino Mega Prototype",
      category: "Robotics & IoT",
      badge: "Embedded Hardware",
      summary:
        "Hardware rover built with Arduino UNO, L298N motor driver, HC-SR04 ultrasonic sensor, and 4WD chassis, paired with an ESP32-CAM & Arduino Mega expansion prototype.",
      problem:
        "Building reliable real-time collision avoidance on resource-constrained microcontrollers requires deterministic sensor timing and clean motor control.",
      architecture: [
        "Arduino UNO reads pulse-echo distances from the HC-SR04 ultrasonic sensor and triggers real-time steering decisions.",
        "Dual H-bridge L298N driver controls differential thrust across the 4WD motor chassis.",
        "Extended prototype integrates ESP32-CAM vision streaming with Arduino Mega I/O expansion for richer telemetry.",
      ],
      stack: [
        "Arduino UNO",
        "Arduino Mega",
        "ESP32-CAM",
        "L298N Driver",
        "HC-SR04",
        "C / C++",
      ],
      repoUrl: "https://github.com/arishwaran27102007-ui?tab=repositories",
      isDirectRepo: false,
      supportsIframe: false,
      previewTitle: "Embedded Hardware & Telemetry Blueprint",
      previewLines: [
        "[MCU]    Arduino UNO / Mega Control Loop",
        "[SENSE]  HC-SR04 Ultrasonic Echo Distance Scan",
        "[DRIVE]  L298N H-Bridge -> 4WD Differential Steering",
        "[VISION] ESP32-CAM Auxiliary Telemetry Prototype",
      ],
    },
  ];

  // ---------- Click-to-Switch View Navigation (No Page Scrolling) ----------
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");
  const iconOpen = document.getElementById("nav-icon-open");
  const iconClose = document.getElementById("nav-icon-close");
  const viewPanels = Array.from(document.querySelectorAll(".view-panel[data-view]"));
  const navButtons = Array.from(document.querySelectorAll(".nav-link[data-view-target]"));
  const viewTriggers = Array.from(document.querySelectorAll("[data-view-target]"));
  const validViews = new Set(viewPanels.map((panel) => panel.dataset.view));

  function setDrawerOpen(open) {
    if (!mobileDrawer || !navToggle || !iconOpen || !iconClose) return;
    mobileDrawer.classList.toggle("is-hidden", !open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    iconOpen.classList.toggle("is-hidden", open);
    iconClose.classList.toggle("is-hidden", !open);
  }

  function setActiveView(targetView, updateHash = true) {
    const viewName = validViews.has(targetView) ? targetView : "home";

    viewPanels.forEach((panel) => {
      const isMatch = panel.dataset.view === viewName;
      panel.classList.toggle("is-hidden", !isMatch);
    });

    navButtons.forEach((btn) => {
      const isMatch = btn.dataset.viewTarget === viewName;
      btn.classList.toggle("active", isMatch);
      if (isMatch) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });

    if (updateHash) {
      const nextHash = `#${viewName}`;
      if (window.location.hash !== nextHash) {
        history.replaceState(null, "", nextHash);
      }
    }
  }

  viewTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const targetView = trigger.dataset.viewTarget;
      if (!targetView) return;
      event.preventDefault();
      setActiveView(targetView, true);
    });
  });

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = !mobileDrawer.classList.contains("is-hidden");
      setDrawerOpen(!currentlyOpen);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileDrawer.classList.contains("is-hidden")) {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener("mousedown", (event) => {
      if (
        !mobileDrawer.classList.contains("is-hidden") &&
        header &&
        !header.contains(event.target)
      ) {
        setDrawerOpen(false);
      }
    });
  }

  const initialHash = window.location.hash.replace("#", "").trim();
  setActiveView(validViews.has(initialHash) ? initialHash : "home", false);

  window.addEventListener("hashchange", () => {
    const hashView = window.location.hash.replace("#", "").trim();
    if (validViews.has(hashView)) {
      setActiveView(hashView, false);
    }
  });

  // ---------- Projects Rendering & Filtering ----------
  const projectsGrid = document.getElementById("projects-grid");
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  let selectedCategory = "All";

  function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.textContent = "";

    const list =
      selectedCategory === "All"
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === selectedCategory);

    list.forEach((project) => {
      const card = document.createElement("article");
      card.className = "project-card";

      const top = document.createElement("div");
      top.className = "project-card-top";

      const catBadge = document.createElement("span");
      catBadge.className = "project-cat-badge";
      catBadge.textContent = project.category;

      const subBadge = document.createElement("span");
      subBadge.className = "project-sub-badge";
      subBadge.textContent = project.badge;

      top.append(catBadge, subBadge);

      const title = document.createElement("h3");
      title.className = "project-card-title";
      title.textContent = project.title;

      const summary = document.createElement("p");
      summary.className = "project-card-summary";
      summary.textContent = project.summary;

      const techList = document.createElement("ul");
      techList.className = "project-tech-list";
      techList.setAttribute("aria-label", "Technologies used");

      project.stack.slice(0, 5).forEach((tech) => {
        const li = document.createElement("li");
        li.textContent = tech;
        techList.appendChild(li);
      });
      if (project.stack.length > 5) {
        const extra = document.createElement("li");
        extra.textContent = `+${project.stack.length - 5}`;
        techList.appendChild(extra);
      }

      const actions = document.createElement("div");
      actions.className = "project-card-actions";

      const inspectBtn = document.createElement("button");
      inspectBtn.type = "button";
      inspectBtn.className = "btn-inspect";
      inspectBtn.textContent = "Inspect / Live View";
      inspectBtn.addEventListener("click", () => openProjectModal(project, inspectBtn));

      const sourceLink = document.createElement("a");
      sourceLink.className = "btn-source";
      sourceLink.href = project.repoUrl;
      sourceLink.target = "_blank";
      sourceLink.rel = "noopener noreferrer";
      sourceLink.textContent = "GitHub Source";

      actions.append(inspectBtn, sourceLink);
      card.append(top, title, summary, techList, actions);
      projectsGrid.appendChild(card);
    });
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      selectedCategory = tab.dataset.category || "All";
      filterTabs.forEach((btn) => {
        const active = btn === tab;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      renderProjects();
    });
  });

  renderProjects();

  // ---------- Live Project Viewer Modal ----------
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalCategory = document.getElementById("modal-category");
  const modalBadge = document.getElementById("modal-badge");
  const modalTitle = document.getElementById("modal-title");
  const modalSubtitle = document.getElementById("modal-subtitle");
  const modalBody = document.getElementById("modal-body");
  const tabPreview = document.getElementById("tab-preview");
  const tabArchitecture = document.getElementById("tab-architecture");
  const viewportControls = document.getElementById("viewport-controls");
  const vpDesktop = document.getElementById("vp-desktop");
  const vpMobile = document.getElementById("vp-mobile");
  const modalOpenTab = document.getElementById("modal-open-tab");

  let currentProject = null;
  let activeModalTab = "preview";
  let currentViewport = "desktop";
  let lastTriggerBtn = null;

  function renderModalTab() {
    if (!currentProject || !modalBody) return;
    modalBody.textContent = "";

    const hasIframe = Boolean(currentProject.liveUrl && currentProject.supportsIframe);

    if (tabPreview && tabArchitecture) {
      const isPreview = activeModalTab === "preview";
      tabPreview.classList.toggle("active", isPreview);
      tabPreview.setAttribute("aria-selected", String(isPreview));
      tabArchitecture.classList.toggle("active", !isPreview);
      tabArchitecture.setAttribute("aria-selected", String(!isPreview));
    }

    if (viewportControls && modalOpenTab) {
      viewportControls.classList.toggle("is-hidden", !(activeModalTab === "preview" && hasIframe));
      if (currentProject.liveUrl) {
        modalOpenTab.href = currentProject.liveUrl;
      }
    }

    if (activeModalTab === "preview") {
      if (hasIframe && currentProject.liveUrl) {
        const stage = document.createElement("div");
        stage.className = `iframe-stage${currentViewport === "mobile" ? " is-mobile" : ""}`;
        stage.id = "modal-iframe-stage";

        const skeleton = document.createElement("div");
        skeleton.className = "iframe-skeleton";
        const bar1 = document.createElement("div");
        bar1.className = "skel-bar";
        bar1.style.width = "42%";
        const box = document.createElement("div");
        box.className = "skel-box";
        const status = document.createElement("p");
        status.style.margin = "0";
        status.style.fontFamily = "var(--font-mono)";
        status.style.fontSize = "0.78rem";
        status.style.color = "var(--text-muted)";
        status.textContent = `Connecting to ${currentProject.liveUrl} ...`;
        skeleton.append(bar1, box, status);

        const iframe = document.createElement("iframe");
        iframe.className = "preview-iframe";
        iframe.src = currentProject.liveUrl;
        iframe.title = `${currentProject.title} Live Preview`;
        iframe.setAttribute(
          "sandbox",
          "allow-scripts allow-same-origin allow-forms allow-popups"
        );
        iframe.loading = "lazy";
        iframe.addEventListener("load", () => {
          skeleton.classList.add("is-hidden");
        });

        stage.append(skeleton, iframe);

        const fallbackBar = document.createElement("div");
        fallbackBar.className = "iframe-fallback-bar";
        const msg = document.createElement("span");
        msg.textContent =
          "If the hosted site blocks framing (X-Frame-Options) or is waking from cold start:";
        const launch = document.createElement("a");
        launch.href = currentProject.liveUrl;
        launch.target = "_blank";
        launch.rel = "noopener noreferrer";
        launch.textContent = "Launch External Demo \u2197";
        fallbackBar.append(msg, launch);

        modalBody.append(stage, fallbackBar);
      } else {
        const box = document.createElement("div");
        box.className = "fallback-preview-box";

        const h4 = document.createElement("h4");
        h4.textContent = currentProject.previewTitle;

        const note = document.createElement("p");
        note.className = "fallback-preview-note";
        note.textContent =
          "This project runs on local hardware/CLI rather than a browser-embeddable web URL.";

        const pre = document.createElement("pre");
        pre.className = "fallback-terminal";
        pre.textContent = currentProject.previewLines.join("\n");

        const actions = document.createElement("div");
        actions.className = "fallback-actions";

        if (currentProject.liveUrl) {
          const demoBtn = document.createElement("a");
          demoBtn.className = "btn btn-primary";
          demoBtn.href = currentProject.liveUrl;
          demoBtn.target = "_blank";
          demoBtn.rel = "noopener noreferrer";
          demoBtn.textContent = "Launch External Demo \u2197";
          actions.appendChild(demoBtn);
        } else {
          const archBtn = document.createElement("button");
          archBtn.type = "button";
          archBtn.className = "btn btn-primary";
          archBtn.textContent = "View Architecture";
          archBtn.addEventListener("click", () => {
            activeModalTab = "architecture";
            renderModalTab();
          });
          actions.appendChild(archBtn);
        }

        const repoBtn = document.createElement("a");
        repoBtn.className = "btn btn-secondary";
        repoBtn.href = currentProject.repoUrl;
        repoBtn.target = "_blank";
        repoBtn.rel = "noopener noreferrer";
        repoBtn.textContent = currentProject.isDirectRepo
          ? "GitHub Source"
          : "GitHub Repositories";
        actions.appendChild(repoBtn);

        box.append(h4, note, pre, actions);
        modalBody.appendChild(box);
      }
      return;
    }

    // Tab 2: Engineering Breakdown
    const wrap = document.createElement("div");
    wrap.className = "breakdown-stack";

    const problemBlock = document.createElement("div");
    problemBlock.className = "breakdown-block";
    const probH = document.createElement("h4");
    probH.className = "breakdown-heading";
    probH.textContent = "Problem Solved";
    const probP = document.createElement("p");
    probP.className = "breakdown-text";
    probP.textContent = currentProject.problem;
    problemBlock.append(probH, probP);

    const archBlock = document.createElement("div");
    archBlock.className = "breakdown-block";
    const archH = document.createElement("h4");
    archH.className = "breakdown-heading";
    archH.textContent = "System Architecture Highlights";
    const archUl = document.createElement("ul");
    archUl.className = "breakdown-list";
    currentProject.architecture.forEach((point) => {
      const li = document.createElement("li");
      const dot = document.createElement("span");
      dot.className = "breakdown-bullet";
      const text = document.createElement("span");
      text.textContent = point;
      li.append(dot, text);
      archUl.appendChild(li);
    });
    archBlock.append(archH, archUl);

    const stackBlock = document.createElement("div");
    const stackH = document.createElement("h4");
    stackH.className = "breakdown-heading";
    stackH.textContent = "Core Stack";
    const stackUl = document.createElement("ul");
    stackUl.className = "pill-list";
    stackUl.style.marginTop = "10px";
    currentProject.stack.forEach((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      stackUl.appendChild(li);
    });
    stackBlock.append(stackH, stackUl);

    const footerLinks = document.createElement("div");
    footerLinks.className = "modal-footer-links";

    const repoLink = document.createElement("a");
    repoLink.className = "btn btn-secondary";
    repoLink.href = currentProject.repoUrl;
    repoLink.target = "_blank";
    repoLink.rel = "noopener noreferrer";
    repoLink.textContent = currentProject.isDirectRepo
      ? "View Repository"
      : "View GitHub Profile";
    footerLinks.appendChild(repoLink);

    if (currentProject.liveUrl) {
      const liveLink = document.createElement("a");
      liveLink.className = "btn btn-primary";
      liveLink.href = currentProject.liveUrl;
      liveLink.target = "_blank";
      liveLink.rel = "noopener noreferrer";
      liveLink.textContent = "Open Live Deployment \u2197";
      footerLinks.appendChild(liveLink);
    }

    wrap.append(problemBlock, archBlock, stackBlock, footerLinks);
    modalBody.appendChild(wrap);
  }

  function openProjectModal(project, triggerEl) {
    if (!modal) return;
    currentProject = project;
    activeModalTab = "preview";
    currentViewport = "desktop";
    lastTriggerBtn = triggerEl || null;

    if (modalCategory) modalCategory.textContent = project.category;
    if (modalBadge) modalBadge.textContent = project.badge;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalSubtitle) modalSubtitle.textContent = project.subtitle;

    if (vpDesktop && vpMobile) {
      vpDesktop.classList.add("active");
      vpDesktop.setAttribute("aria-pressed", "true");
      vpMobile.classList.remove("active");
      vpMobile.setAttribute("aria-pressed", "false");
    }

    renderModalTab();
    modal.classList.remove("is-hidden");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.classList.contains("is-hidden")) return;
    modal.classList.add("is-hidden");
    document.body.style.overflow = "";
    if (modalBody) modalBody.textContent = "";
    currentProject = null;
    if (lastTriggerBtn && typeof lastTriggerBtn.focus === "function") {
      lastTriggerBtn.focus();
    }
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.classList.contains("is-hidden")) {
      closeProjectModal();
    }
  });

  if (tabPreview) {
    tabPreview.addEventListener("click", () => {
      activeModalTab = "preview";
      renderModalTab();
    });
  }

  if (tabArchitecture) {
    tabArchitecture.addEventListener("click", () => {
      activeModalTab = "architecture";
      renderModalTab();
    });
  }

  if (vpDesktop && vpMobile) {
    vpDesktop.addEventListener("click", () => {
      currentViewport = "desktop";
      vpDesktop.classList.add("active");
      vpDesktop.setAttribute("aria-pressed", "true");
      vpMobile.classList.remove("active");
      vpMobile.setAttribute("aria-pressed", "false");
      const stage = document.getElementById("modal-iframe-stage");
      if (stage) stage.classList.remove("is-mobile");
    });

    vpMobile.addEventListener("click", () => {
      currentViewport = "mobile";
      vpMobile.classList.add("active");
      vpMobile.setAttribute("aria-pressed", "true");
      vpDesktop.classList.remove("active");
      vpDesktop.setAttribute("aria-pressed", "false");
      const stage = document.getElementById("modal-iframe-stage");
      if (stage) stage.classList.add("is-mobile");
    });
  }

  // ---------- Copy Email Button & Toast ----------
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyEmailLabel = document.getElementById("copy-email-label");
  const copyToast = document.getElementById("copy-toast");
  const EMAIL = "arishwaran27102007@gmail.com";
  let toastTimer = null;

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        if (copyEmailLabel) copyEmailLabel.textContent = "Copied";
        if (copyToast) {
          copyToast.textContent = `Copied ${EMAIL} to clipboard`;
          copyToast.classList.remove("is-hidden");
        }
      } catch {
        if (copyToast) {
          copyToast.textContent = `Email: ${EMAIL}`;
          copyToast.classList.remove("is-hidden");
        }
      }

      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        if (copyEmailLabel) copyEmailLabel.textContent = "Copy Email";
        if (copyToast) copyToast.classList.add("is-hidden");
      }, 2400);
    });
  }

  // ---------- Footer Year ----------
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
