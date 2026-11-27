const projectsData = {
  docvault: {
    domain: "Data Privacy & Pipeline Engineering",
    title: "DocvaultAI - Local Document PII Redaction Pipeline",
    summary:
      "Built a local document PII redaction workflow with Python, Docker, PyMuPDF, and Floci (local S3 and SQS emulation) to process documents locally, redact sensitive personal data, and record pipeline events.",
    stack: "Stack: Python, Docker, PyMuPDF, Floci (S3 / SQS)",
    repo: "https://github.com/zanishcodes7",
    slides: [
      {
        type: "video",
        src: "./videos/docvault.mp4",
        caption: "DocvaultAI Walkthrough",
        detail: "Demo of DocvaultAI PDF ingestion, redaction rules, side-by-side comparison, and audit logs."
      },
      {
        type: "diagram",
        stage: "DocvaultAI Local Pipeline Diagram",
        nodes: ["Document Input", "Floci S3 & SQS", "Docker Worker", "PyMuPDF Redact", "Output & Run Log"],
        caption: "Local Ingestion, Queueing, Redaction & Audit Log",
        detail: "Processes documents locally inside Docker using Floci S3/SQS emulation and PyMuPDF redaction."
      }
    ]
  },
  medallion: {
    domain: "Data Engineering · ETL & Lakehouse",
    title: "Medallion Lakehouse ETL Pipeline & Monitoring Dashboard",
    summary:
      "Built a three-layer ETL pipeline (Bronze raw CSV/Excel/JSON ingestion, Silver Parquet storage, and Gold star-schema Fact and Dimension tables) with JSON run logs and row quarantine.",
    stack: "Stack: Python, pandas, PyArrow, Flask",
    repo: "https://github.com/zanishcodes7/cloud-medallion-lakehouse-etl",
    slides: [
      {
        type: "video",
        src: "./videos/medallion.mp4",
        caption: "Medallion Lakehouse Walkthrough",
        detail: "Demo of the Medallion Lakehouse dashboard, Bronze/Silver/Gold layers, and quarantined rows."
      },
      {
        type: "diagram",
        stage: "Bronze -> Silver -> Gold Diagram",
        nodes: ["CSV / XLSX / JSON", "Bronze Raw Layer", "Silver Parquet (19 OK)", "Quarantine (6 Rows)", "Gold Star + Flask"],
        caption: "Validation Gate, Star Schema & Run Audit",
        detail: "Writes valid records to Silver Parquet, isolates invalid rows into quarantine, and serves Gold tables in Flask."
      }
    ]
  },
  asteroid: {
    domain: "ETL & Statistical Analysis",
    title: "NASA Asteroid Hazard Statistical Analysis",
    summary:
      "Built an ETL workflow ingesting near-Earth object records from NASA REST APIs, normalizing nested JSON payloads into tables, running Welch's t-test in SciPy, and viewing results in Flask.",
    stack: "Stack: Python, pandas, SciPy, Flask, Chart.js",
    repo: "https://github.com/zanishcodes7/nasa-asteroid-hazard-analysis",
    slides: [
      {
        type: "video",
        src: "./videos/asteroid.mp4",
        caption: "NASA Asteroid Watch Walkthrough",
        detail: "Shows 35 tracked asteroids, 4 potentially hazardous, size averages, Welch's p-value, and object table."
      },
      {
        type: "diagram",
        stage: "Asteroid ETL & Hypothesis Diagram",
        nodes: ["NASA REST API", "JSON Flattening", "SciPy Welch's t-Test", "Flask & Chart.js"],
        caption: "REST Ingestion, Statistical Test & Chart View",
        detail: "Normalizes nested near-Earth object JSON responses, compares size distributions, and displays charts in Flask."
      }
    ]
  },
  classifier: {
    domain: "NLP & Inference Pipeline",
    title: "3-Tier Hybrid Text Classification Engine",
    summary:
      "Built a cascading three-tier classification pipeline pairing Regex rules with a TF-IDF + Logistic Regression model and an LLM fallback tier to route feedback, with train/test evaluation and Flask telemetry.",
    stack: "Stack: Python, Flask, Scikit-Learn, Regex",
    repo: "https://github.com/zanishcodes7/Text-Classifier-Engine",
    slides: [
      {
        type: "video",
        src: "./videos/classifier.mp4",
        caption: "3-Tier Text Engine Walkthrough",
        detail: "Demo of the three-tier classification routing and live Flask telemetry dashboard."
      },
      {
        type: "diagram",
        stage: "Tier 1 -> Tier 2 -> Tier 3 Diagram",
        nodes: ["Feedback Input", "Tier 1 Regex", "Tier 2 LogReg", "Tier 3 LLM Fallback", "Flask Telemetry"],
        caption: "Cascading Routing & Live Telemetry",
        detail: "Routes text across rule, ML, and fallback tiers while tracking Total, Praises, Complaints, and Questions."
      }
    ]
  }
};

const modal = document.getElementById("projectModal");
const slideMediaEl = document.getElementById("slideMedia");
const slideCaptionEl = document.getElementById("slideCaption");
const slideDetailEl = document.getElementById("slideDetail");
const slideCounterEl = document.getElementById("slideCounter");

let currentSlides = [];
let slideIndex = 0;

function buildFlowDiagram(slide) {
  const wrap = document.createElement("div");

  const header = document.createElement("div");
  header.className = "diagram-header";
  header.textContent = slide.stage;
  wrap.appendChild(header);

  const flow = document.createElement("div");
  flow.className = "diagram-flow";

  slide.nodes.forEach((label, idx) => {
    const node = document.createElement("div");
    node.className = "diagram-node";

    const step = document.createElement("span");
    step.className = "diagram-step";
    step.textContent = `0${idx + 1}`;

    const text = document.createElement("span");
    text.className = "diagram-label";
    text.textContent = label;

    node.appendChild(step);
    node.appendChild(text);
    flow.appendChild(node);

    if (idx < slide.nodes.length - 1) {
      const arrow = document.createElement("span");
      arrow.className = "diagram-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "->";
      flow.appendChild(arrow);
    }
  });

  wrap.appendChild(flow);
  return wrap;
}

function renderSlide() {
  const s = currentSlides[slideIndex];
  if (!s) return;

  slideMediaEl.textContent = "";

  if (s.type === "video") {
    const vid = document.createElement("video");
    vid.className = "slide-video";
    vid.src = s.src;
    vid.controls = true;
    vid.autoplay = true;
    vid.muted = true;
    vid.playsInline = true;
    slideMediaEl.appendChild(vid);
  } else {
    slideMediaEl.appendChild(buildFlowDiagram(s));
  }

  slideCaptionEl.textContent = s.caption;
  slideDetailEl.textContent = s.detail;
  slideCounterEl.textContent = `${slideIndex + 1} / ${currentSlides.length}`;
}

document.querySelectorAll(".see-work-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const data = projectsData[btn.dataset.project];
    if (!data) return;

    document.getElementById("modalDomain").textContent = data.domain;
    document.getElementById("modalTitle").textContent = data.title;
    document.getElementById("modalSummary").textContent = data.summary;
    document.getElementById("modalStack").textContent = data.stack;
    document.getElementById("modalRepoLink").href = data.repo;

    currentSlides = data.slides;
    slideIndex = 0;
    renderSlide();

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  });
});

document.getElementById("prevSlide").addEventListener("click", () => {
  if (!currentSlides.length) return;
  slideIndex = (slideIndex - 1 + currentSlides.length) % currentSlides.length;
  renderSlide();
});

document.getElementById("nextSlide").addEventListener("click", () => {
  if (!currentSlides.length) return;
  slideIndex = (slideIndex + 1) % currentSlides.length;
  renderSlide();
});

function closeProjectModal() {
  const activeVid = slideMediaEl.querySelector("video");
  if (activeVid) activeVid.pause();
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

document.getElementById("closeModal").addEventListener("click", closeProjectModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) {
    closeProjectModal();
  }
});

document.getElementById("themeToggle").addEventListener("click", () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
});
