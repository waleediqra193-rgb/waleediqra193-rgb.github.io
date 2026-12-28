/* ==========================================================================
   Waleed Yasir Abbasi — Portfolio Interactions & Case-Study Deep-Dive Data
   ========================================================================== */

const CASE_STUDIES = {
  reid: {
    badge: 'NDA-Safe Case Study · Clickmaster',
    badgeClass: 'badge-nda',
    title: 'Multi-Camera Security Tracking & Person Re-Identification',
    org: 'Clickmaster · Enterprise & Gov. Deployments (incl. FBR Pakistan) · Oct 2026 – Present',
    problem:
      'An OSNet-x1.0 multi-camera office tracking baseline produced 39 false cross-room identity merges on a 4-camera replay benchmark due to viewpoint shifts, lighting variance, and gallery feature drift.',
    architecture: [
      'Engineered a 3-loop decoupled RTSP/NVDEC ingestion and GPU micro-batching pipeline scaling from a 4 GB local GPU (GTX 1650) to multi-L4 TensorRT servers (1–50+ concurrent camera streams).',
      'Paired dual-model YOLO26x + YOLO26x-Pose detection with ByteTrack Kalman filtering and pose-aware motion state gating to suppress stationary false positives.',
      'Replaced OSNet-x1.0 with a self-supervised TransReID-SSL ViT-S/16 embedder combined with geometric Co-Existence Veto, per-camera EMA embedding galleries, motion-state parity, and a 1-frame blink guard.',
      'Authored a 14-test invariant regression suite covering cross-room exclusion, occlusion recovery, and 4-camera hop continuity for team CI validation.'
    ],
    benchmarks: [
      ['Cross-Room False Identity Merges (4-Cam Replay)', '39 (OSNet-x1.0)', '0 (TransReID-SSL + Guards)'],
      ['Positive-to-Negative Cosine Similarity Margin', '−0.034', '+0.207'],
      ['Per-Crop Re-ID Embedding Latency', 'Baseline', '8.7 ms / crop'],
      ['4-Camera End-to-End Throughput', '1.0× Baseline', '2.3× (120.15 FPS)'],
      ['Automated Invariant Regression Suite', '—', '14 / 14 Passing']
    ],
    nda:
      'Production repository, camera topology, and internal office replay footage are proprietary to Clickmaster and omitted under NDA. Architecture diagram and benchmark deltas reflect verified engineering evaluation.'
  },
  screenguard: {
    badge: 'NDA-Safe Case Study · Clickmaster',
    badgeClass: 'badge-nda',
    title: 'Screen Security & Activity Classification SDK (ONNX Deployment)',
    org: 'Clickmaster · Enterprise & Gov. Deployments (incl. FBR Pakistan) · Oct 2026 – Present',
    problem:
      'Detecting unauthorized screen capture (phones, spy cameras, covert glasses) from standard laptop webcams suffers from severe false positives when relying solely on 2D object appearance without body-pose context.',
    architecture: [
      'Designed a 3-stage real-time pipeline: Stage 1 replay-trained YOLO26x object/pose detection → Stage 2 spatial/geometric heuristics → Stage 3 dual-branch visual-kinematic fusion classifier.',
      'Fused a ConvNeXt-Tiny visual crop encoder with a 14-D human-pose kinematic branch trained across 13,224 curated samples, calibrated via validation-F1 thresholding.',
      'Exported the PyTorch fusion network to ONNX Runtime with verified numerical parity (4.77 × 10⁻⁷ max absolute difference vs. PyTorch eager output).',
      'Integrated YuNet face detection + SFace session identity tracking behind a FastAPI microservice, achieving a 1.42× inference speedup on a 4 GB VRAM GPU.'
    ],
    benchmarks: [
      ['Validation ROC-AUC (13,224 Samples)', '0.915 (Validation-F1 calibrated)', 'Dual-Branch ConvNeXt + 14-D Pose'],
      ['ONNX Runtime vs. PyTorch Max Numerical Diff', '4.77 × 10⁻⁷', 'Verified Parity Gate'],
      ['End-to-End GPU Throughput (4 GB VRAM)', '1.42× Speedup', 'YOLO26x + YuNet/SFace + ONNX'],
      ['Deployment Interface', 'FastAPI + Offline SDK', 'CPU / CUDA Laptop Package']
    ],
    nda:
      'Proprietary training datasets, model checkpoints, and client handover SDK remain confidential to Clickmaster. Only verified evaluation metrics and high-level architecture are presented.'
  },
  nsclc: {
    badge: 'Open Source · Public GitHub',
    badgeClass: 'badge-oss',
    title: '3D Lung Cancer CT Analysis & Clinical Survival Pipeline (NSCLC)',
    org: 'Iqra University · Lead Undergraduate & Independent Researcher · Dec 2024 – Present',
    repoUrl: 'https://github.com/waleediqra193-rgb/fypnew',
    problem:
      'Accurate Non-Small Cell Lung Cancer (NSCLC) prognosis requires volumetric modeling of both tumor morphology and surrounding peritumoral tissue—while avoiding subtle clinical-tabular leakage common in survival pipelines.',
    architecture: [
      'Built an end-to-end DICOM → NIfTI (affine-preserved) → 1×1×1 mm³ isotropic resampling + HU [-1000, 400] lung windowing workflow across the NCI NSCLC-Radiogenomics cohort (N = 211 → 148 complete cases).',
      'Deployed containerized pretrained nnU-Net (Docker) to generate 37 missing 3D tumor masks alongside 111 manual annotations, with spatial QA verified in ITK-SNAP.',
      'Extracted a 5 mm 3D peritumoral tissue shell around each lesion inside 128³ crops and benchmarked Kinetics-400 Dual-Stream 3D ResNet-18 against MONAI 3D DenseNet-121 and 3D ViT.',
      'Conducted a forensic December 2026 leakage audit after flagging a suspicious 0.877 pre-audit tabular C-Index: exposed post-event Recurrence Location leakage & global pre-split TF-IDF/scaling, rebuilt strict fold-isolated 5-fold CV with 1,000-bootstrap 95% CIs, and proved informative staging missingness across 63 excluded patients (62/63 retain CT + outcomes).'
    ],
    benchmarks: [
      ['Dual-Stream 3D ResNet-18 (Tumor + 5 mm Ring, 128³)', '0.811 [0.667–0.938] Val C-Index', 'IBS 0.168 · log-rank p = 0.0159'],
      ['Ablation: Tumor Core Only (Ring = 0)', '0.789 [0.617–0.925]', 'Confirms +0.022 peritumoral gain'],
      ['Exact Overall Survival Re-Score', '0.779 [0.608–0.913]', 'Outperforms 3D DenseNet (0.683) & 3D ViT (0.675)'],
      ['Audited 5-Fold Isolated CV (N = 148 Multimodal)', '0.653 DFS / 0.633 OS', 'Leak-free 1,000-bootstrap benchmark'],
      ['Cohort Attrition Audit (63 Excluded Patients)', '62/63 Retain CT + Outcomes', '77.8% vs. 0.0% TNM staging missingness']
    ],
    nda: null
  },
  traffic: {
    badge: 'NDA-Safe Case Study · Clickmaster',
    badgeClass: 'badge-nda',
    title: 'Live RTSP Traffic & Vehicle Monitoring System',
    org: 'Clickmaster · Enterprise & Gov. Deployments (incl. FBR Pakistan) · Oct 2026 – Present',
    problem:
      'Large multi-class traffic datasets harvested from continuous road cameras often contain near-duplicate frames of identical physical scenes across train and validation splits, inflating offline accuracy while failing on live RTSP streams.',
    architecture: [
      'Audited 93,187 traffic images spanning 238,840 9-class vehicle crops across 93,090 unique physical scenes to enforce strict group-level splitting and 0% cross-split physical-scene leakage.',
      'Fine-tuned a self-supervised DINOv2-ViT-L/14 visual backbone for fine-grained multi-class vehicle recognition under varying lighting and camera angles.',
      'Implemented stream-local asynchronous CUDA-stream inference pipelines in PyTorch + OpenCV to overlap frame decoding, preprocessing, and GPU batch execution over continuous RTSP feeds.'
    ],
    benchmarks: [
      ['Audited Traffic Dataset Scale', '93,187 Images / 238,840 Crops', '9 Vehicle Classes'],
      ['Unique Physical Scenes Partitioned', '93,090 Scenes', '0% Cross-Split Scene Leakage'],
      ['Visual Backbone Architecture', 'Fine-Tuned DINOv2-ViT-L/14', 'Self-Supervised ViT Features'],
      ['Live Inference Execution Model', 'Async Stream-Local CUDA Streams', 'Continuous RTSP IP Feeds']
    ],
    nda:
      'Live client camera feeds, proprietary dataset images, and fine-tuned weights belong to Clickmaster and are omitted under NDA.'
  },
  factory: {
    badge: 'Open Source · Public GitHub',
    badgeClass: 'badge-oss',
    title: 'Factory Compliance & Alert Escalation System',
    org: 'Applied AI Systems Engineering · Public Repository',
    repoUrl: 'https://github.com/waleediqra193-rgb/intern-Task-',
    problem:
      'Industrial facilities maintain safety rules inside unstructured PDF policy manuals, creating a gap between written regulatory severity levels and automated CCTV safety monitoring.',
    architecture: [
      'Module 1 — Automated NLP Policy Parser (src/policy_parser.py): Extracts four behavioral hazard domains and contextual severity cues ("CRITICAL SAFETY NOTICE" vs. "WARNING") from Compliance_Policy_Manual.txt into a structured JSON rule engine.',
      'Module 2 & 3 — Video Detection Engine & Severity Categorization Matrix: Evaluates behavioral violations (Safe Walkway Violation → HIGH, Unauthorized Intervention → CRITICAL, Opened Panel Cover → LOW, Forklift Overload → CRITICAL).',
      'Module 4 & 5 — Escalation Router, Immutable SQLite Audit Trail & Streamlit Ops Dashboard: Routes HIGH/CRITICAL alerts to real-time notification queues while logging all events to SQLite with filterable history and CSV export.'
    ],
    benchmarks: [
      ['End-to-End Pipeline Architecture', '5 Decoupled Modules', 'Policy → Detection → Severity → Router → UI'],
      ['Policy-to-Rule Mapping', '4 Hazard Domains', 'LOW / MEDIUM / HIGH / CRITICAL Tiers'],
      ['Audit & Operations Layer', 'Immutable SQLite + Streamlit', 'Live Timeline & CSV Export']
    ],
    nda: null
  },
  cloud_ml: {
    badge: 'Cloud & ML Foundations',
    badgeClass: 'badge-cat',
    title: 'Credit Card Fraud Detection, Real-Time Face Localization & Azure IaC (AZ-104)',
    org: 'Microsoft Certified AZ-104 & Statistical Machine Learning',
    problem:
      'Production AI engineers must bridge reproducible cloud provisioning with rigorous statistical ML on severely skewed real-world tabular data.',
    architecture: [
      'Azure Bicep IaC (azure-bicep-demo): Authored modular declarative Bicep templates (main.bicep, vm-template.bicep, IPASSIGN.bicep, usergrouprole.bicep) for automated virtual networking, VM deployment, and RBAC governance — backed by Microsoft Certified: Azure Administrator Associate (AZ-104, Sep 2026).',
      'Credit Card Fraud Detection (0.17% Minority Class): Built a statistical ML pipeline on European transaction data using exploratory distributional analysis, SMOTE and ADASYN resampling, and stratified cross-validated XGBoost & Random Forest ensembles tuned for Precision-Recall AUC (PR-AUC).',
      'Real-Time Face Localization (VGG16 + OpenCV): Custom multi-task transfer learning model with joint classification and bounding-box regression heads evaluated via IoU and mAP.'
    ],
    benchmarks: [
      ['Cloud Certification', 'Microsoft Azure Administrator (AZ-104)', 'Completed Sep 2026'],
      ['Infrastructure-as-Code Stack', 'Azure Bicep + ARM JSON', 'VMs, Public IPs, RBAC Roles'],
      ['Fraud Dataset Class Skew', '0.17% Minority Fraud Class', 'SMOTE / ADASYN + XGBoost PR-AUC']
    ],
    nda: null
  }
};

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('wya-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') {
    root.setAttribute('data-theme', savedTheme);
  }

  function syncThemeIcon() {
    if (!themeToggle) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
    themeToggle.textContent = isLight ? '☾' : '☀';
  }
  syncThemeIcon();

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      localStorage.setItem('wya-theme', next);
      syncThemeIcon();
    });
  }

  /* ------------------------------------------------------------------------
     Category Filter Tabs
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.case-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        if (filter === 'all' || categories.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     Case-Study Deep-Dive Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('caseModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  function openModal(id) {
    const data = CASE_STUDIES[id];
    if (!data || !modal || !modalBody) return;

    const card = document.querySelector(`.case-card[data-id="${id}"]`);
    const visualClone = card ? card.querySelector('.diagram-box, .plot-box') : null;
    const visualHtml = visualClone ? `<div class="modal-section"><h4>Architecture / Evidence</h4>${visualClone.outerHTML}</div>` : '';

    const archItems = data.architecture.map((item) => `<li>${item}</li>`).join('');
    const benchRows = data.benchmarks
      .map(
        (row) =>
          `<tr><td>${row[0]}</td><td class="num">${row[1]}</td><td>${row[2]}</td></tr>`
      )
      .join('');

    const repoBtn = data.repoUrl
      ? `<div style="margin-top:16px;"><a class="btn btn-primary btn-sm" href="${data.repoUrl}" target="_blank" rel="noopener">View Public Repository on GitHub ↗</a></div>`
      : '';

    const ndaHtml = data.nda ? `<div class="nda-note"><strong>Confidentiality Note:</strong> ${data.nda}</div>` : '';

    modalBody.innerHTML = `
      <span class="badge ${data.badgeClass}">${data.badge}</span>
      <h3>${data.title}</h3>
      <p style="font-family:var(--font-mono);font-size:0.82rem;color:var(--text-muted);margin:6px 0 0;">${data.org}</p>

      <div class="modal-section">
        <h4>Engineering Problem</h4>
        <p>${data.problem}</p>
      </div>

      ${visualHtml}

      <div class="modal-section">
        <h4>System Architecture &amp; Key Decisions</h4>
        <ul>${archItems}</ul>
      </div>

      <div class="modal-section">
        <h4>Verified Benchmark Results</h4>
        <table class="bench-table">
          <thead>
            <tr><th>Metric / Gate</th><th>Result</th><th>Context</th></tr>
          </thead>
          <tbody>${benchRows}</tbody>
        </table>
      </div>

      ${repoBtn}
      ${ndaHtml}
    `;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openModal));
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ------------------------------------------------------------------------
     Copy Email + Toast
     ------------------------------------------------------------------------ */
  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = 'waleedabbasi193@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast('Copied waleedabbasi193@gmail.com');
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
});
