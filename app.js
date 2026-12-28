/* ==========================================================================
   Waleed Yasir Abbasi — Spatial Minimalist Portfolio Interactions & Canvases
   ========================================================================== */

const CASE_STUDIES = {
  reid: {
    meta: '01 / PRODUCTION CV · CLICKMASTER · NDA-SAFE',
    title: 'Multi-Camera Security Tracking & Person Re-Identification',
    org: 'Clickmaster · Enterprise & Government Deployments (incl. FBR Pakistan) · Oct 2026 – Present',
    problem:
      'An OSNet-x1.0 multi-camera office tracking baseline produced 39 false cross-room identity merges on a 4-camera replay benchmark due to camera angle shifts and appearance feature drift across galleries.',
    architecture: [
      'Engineered a decoupled RTSP/NVDEC ingestion and GPU micro-batching architecture scaling from standard 4 GB local GPUs to multi-L4 TensorRT deployments (1–50+ concurrent streams).',
      'Paired dual YOLO26x + YOLO26x-Pose detection with ByteTrack tracking and pose-aware motion gating to suppress stationary false triggers.',
      'Integrated geometric camera layout rules (Co-Existence Veto), per-camera exponential moving-average feature memory, and a self-supervised Vision Transformer (TransReID-SSL ViT-S/16) backbone.',
      'Authored a 14-test automated invariant regression suite so teammates can safely iterate without reintroducing cross-room identity regressions.'
    ],
    benchmarks: [
      ['Cross-Room False Identity Merges (4-Cam Replay)', '39 → 0', 'OSNet-x1.0 baseline vs. TransReID-SSL + Guards'],
      ['Positive-to-Negative Cosine Similarity Margin', '−0.034 → +0.207', 'Viewpoint-invariant separation lift'],
      ['Per-Crop Re-ID Embedding Latency', '8.7 ms / crop', 'Self-supervised ViT-S/16 inference'],
      ['4-Camera End-to-End Throughput', '120.15 FPS (2.3×)', 'Decoupled micro-batched pipeline'],
      ['Automated Invariant Regression Suite', '14 / 14 Passing', 'CI verification for team updates']
    ],
    nda:
      'Production source code, camera topology, and client surveillance footage are confidential to Clickmaster and omitted under NDA. Schematic and metrics reflect verified engineering evaluation.'
  },
  screenguard: {
    meta: '02 / EDGE CV & ONNX · CLICKMASTER · NDA-SAFE',
    title: 'Screen Security & Activity Classification SDK (ONNX Deployment)',
    org: 'Clickmaster · Enterprise & Government Deployments (incl. FBR Pakistan) · Oct 2026 – Present',
    problem:
      'Detecting security-sensitive user actions (unauthorized screen capture, covert recording devices) from standard webcams produces high false-positive rates when relying solely on 2D object appearance without body posture context.',
    architecture: [
      'Designed a 3-stage pipeline: Stage 1 replay-trained YOLO26x object/pose detection → Stage 2 spatial heuristics → Stage 3 dual-branch visual-kinematic fusion classifier.',
      'Trained a dual-branch network combining a ConvNeXt-Tiny visual crop encoder with a 14-D human body pose branch across 13,224 samples (0.915 validation ROC-AUC with validation-F1 calibration).',
      'Converted the PyTorch model to ONNX Runtime with verified numerical parity (4.77 × 10⁻⁷ max absolute difference vs. PyTorch eager inference), unlocking ~40% (1.42×) faster execution on standard 4 GB GPUs.',
      'Connected the ONNX classifier with YOLO detection and YuNet + SFace session tracking inside a FastAPI backend service ready for client integration.'
    ],
    benchmarks: [
      ['Validation ROC-AUC (13,224 Samples)', '0.915', 'Dual-branch ConvNeXt-Tiny + 14-D Pose'],
      ['ONNX Runtime vs. PyTorch Max Diff', '4.77 × 10⁻⁷', 'Verified numerical parity gate'],
      ['Standard 4 GB GPU Inference Speedup', '~40% (1.42×)', 'YOLO26x + ONNX + YuNet/SFace'],
      ['Production Serving Layer', 'FastAPI + Offline SDK', 'Client-ready REST & local package']
    ],
    nda:
      'Proprietary training datasets, weights, and client integration SDK remain confidential to Clickmaster.'
  },
  nsclc: {
    meta: '03 / 3D MEDICAL AI · OPEN SOURCE',
    title: '3D Lung Cancer CT Analysis & Clinical Survival Pipeline (NSCLC)',
    org: 'Iqra University · Final Year Thesis (Grade: A) & Post-Graduation Audit · Dec 2024 – Present',
    repoUrl: 'https://github.com/waleediqra193-rgb/fypnew',
    problem:
      'Prognostic modeling in Non-Small Cell Lung Cancer requires capturing both volumetric tumor morphology and the surrounding peritumoral lung microenvironment—while preventing subtle clinical-tabular data leakage.',
    architecture: [
      'Built an end-to-end 3D medical imaging pipeline across 211 NSCLC-Radiogenomics patients (148 complete multimodal cases): raw hospital DICOM → affine-preserved NIfTI → 1×1×1 mm³ isotropic resampling + HU [-1000, 400] lung windowing.',
      'Deployed a containerized pretrained nnU-Net segmentation model in Docker to generate 37 missing tumor masks alongside 111 manual annotations, verifying spatial alignment in ITK-SNAP.',
      'Extracted a 5 mm 3D peritumoral shell inside 128³ lesion-centered crops and benchmarked Kinetics-400 Dual-Stream 3D ResNet-18 against MONAI 3D DenseNet-121 and 3D ViT, alongside a FastAPI serving microservice.',
      'Conducted a forensic December 2026 leakage audit after questioning an inflated 0.877 pre-audit tabular C-Index: exposed post-event Recurrence Location leakage and global pre-split scaling, rebuilding strict fold-isolated 5-fold CV (1,000-bootstrap 95% CIs) and analyzing cohort attrition across 63 excluded patients.'
    ],
    benchmarks: [
      ['Dual-Stream 3D ResNet-18 (Tumor + 5 mm Ring, 128³)', '0.811 [0.667–0.938]', 'IBS 0.168 · log-rank p = 0.0159'],
      ['Ablation: Tumor Core Only (Ring = 0)', '0.789 [0.617–0.925]', 'Confirms +0.022 peritumoral shell gain'],
      ['Exact Overall Survival Re-Score', '0.779 [0.608–0.913]', 'Outperforms 3D DenseNet (0.683) & 3D ViT (0.675)'],
      ['Audited 5-Fold Isolated CV (N = 148 Multimodal)', '0.653 DFS / 0.633 OS', 'Leak-free 1,000-bootstrap benchmark'],
      ['Cohort Attrition Audit (63 Excluded Patients)', '62/63 Retain CT + OS', '77.8% vs. 0.0% TNM staging missingness']
    ],
    nda: null
  },
  traffic: {
    meta: '04 / PRODUCTION CV · CLICKMASTER · NDA-SAFE',
    title: 'Live RTSP Traffic & Vehicle Monitoring System',
    org: 'Clickmaster · Enterprise & Government Deployments · Oct 2026 – Present',
    problem:
      'Large traffic datasets collected from continuous roadside CCTV cameras routinely leak near-duplicate frames of identical physical scenes across train and test splits, while synchronous GPU inference drops frames on multi-camera RTSP feeds.',
    architecture: [
      'Cleaned and audited 93,187 traffic monitoring images (238,840 9-class vehicle crops) by grouping 93,090 unique physical camera scenes, enforcing 0% cross-split scene leakage.',
      'Fine-tuned a self-supervised DINOv2-ViT-L/14 vision transformer for multi-class vehicle recognition across day/night illumination and camera angles.',
      'Implemented stream-local asynchronous GPU execution using PyTorch CUDA streams overlapped with OpenCV frame decoding to sustain live RTSP camera feeds without dropping frames.'
    ],
    benchmarks: [
      ['Audited Traffic Dataset Scale', '93,187 Images / 238,840 Crops', '9 vehicle classes'],
      ['Physical-Scene Group Partitioning', '93,090 Unique Scenes', '0% cross-split scene leakage'],
      ['Backbone Architecture', 'Fine-Tuned DINOv2-ViT-L/14', 'Self-supervised visual features'],
      ['Live Stream Runtime', 'Async CUDA Streams', 'Zero dropped frames over RTSP']
    ],
    nda:
      'Client traffic feeds, raw camera images, and production weights belong to Clickmaster and are omitted under NDA.'
  },
  factory: {
    meta: '05 / APPLIED AI & MLOPS · OPEN SOURCE',
    title: 'Factory Compliance & Alert Escalation System',
    org: 'End-to-End Automated Safety & Policy Pipeline · Public Repository',
    repoUrl: 'https://github.com/waleediqra193-rgb/intern-Task-',
    problem:
      'Industrial safety regulations live inside unstructured PDF policy manuals, disconnecting written hazard severity tiers from real-time factory video monitoring and compliance auditing.',
    architecture: [
      'Module 1 — NLP Policy Parser (src/policy_parser.py): Parses Compliance_Policy_Manual.txt into a structured JSON rule schema capturing four behavioral domains and contextual warning cues.',
      'Module 2 & 3 — Video Detection Engine & Severity Matrix: Maps observed violations strictly to policy language (Safe Walkway → HIGH, Unauthorized Intervention → CRITICAL, Opened Panel → LOW, Forklift Overload → CRITICAL).',
      'Module 4 & 5 — Escalation Router, Immutable SQLite Audit Trail & Streamlit Operations UI: Routes HIGH/CRITICAL alerts to real-time notification queues while recording every event in SQLite with CSV export.'
    ],
    benchmarks: [
      ['Pipeline Decomposition', '5 Modular Stages', 'Parser → Detection → Severity → Router → UI'],
      ['Regulatory Hazard Mapping', '4 Domains / 4 Risk Tiers', 'LOW · MEDIUM · HIGH · CRITICAL'],
      ['Operations & Audit Layer', 'SQLite + Streamlit', 'Immutable logs + live timeline + CSV export']
    ],
    nda: null
  },
  foundations: {
    meta: '06 / APPLIED ML & CLOUD · AZ-104 CERTIFIED',
    title: 'Credit Card Fraud Detection, Real-Time Face Localization & Azure IaC',
    org: 'Applied Machine Learning, Computer Vision & Microsoft Azure (AZ-104)',
    problem:
      'Reliable ML engineering combines clean statistical modeling under extreme class imbalance, custom dataset curation for real-time vision, and reproducible cloud infrastructure governance.',
    architecture: [
      'Credit Card Fraud Detection: Built an imbalanced classification pipeline on European card transactions (0.17% minority fraud class) using SMOTE/ADASYN oversampling and stratified XGBoost & Random Forest ensembles tuned to maximize fraud catch rate while minimizing false alerts.',
      'Real-Time Face Detection & Localization App: Collected and manually annotated a custom face dataset with spatial/photometric augmentations, trained a VGG16 transfer-learning model with classification + bounding-box regression heads (IoU/mAP), and integrated OpenCV for smooth webcam inference.',
      'Microsoft Azure Infrastructure-as-Code (AZ-104): Authored modular declarative Azure Bicep templates (main.bicep, vm-template.bicep, IPASSIGN.bicep, usergrouprole.bicep) for reproducible VM, networking, and RBAC provisioning.'
    ],
    benchmarks: [
      ['Cloud Certification', 'Azure Administrator (AZ-104)', 'Infrastructure, networking & security'],
      ['Fraud Class Skew Handling', '0.17% Minority Class', 'SMOTE + Stratified XGBoost / RF'],
      ['Real-Time Face Localization', 'VGG16 + OpenCV', 'Custom augmented dataset · IoU / mAP']
    ],
    nda: null
  }
};

/* ==========================================================================
   Subtle Glacier Crystalline Polyhedron Canvas (Hero Backdrop)
   ========================================================================== */
function initGlacierCanvas() {
  const canvas = document.getElementById('glacierCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0;
  let h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let mx = 0.5;
  let my = 0.5;
  let tx = 0.5;
  let ty = 0.5;

  // Icosahedron vertices + edges for architectural crystal wireframe
  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
  ].map(([x, y, z]) => {
    const l = Math.hypot(x, y, z);
    return [x / l, y / l, z / l];
  });

  const edges = [];
  for (let i = 0; i < rawVerts.length; i++) {
    for (let j = i + 1; j < rawVerts.length; j++) {
      const dist = Math.hypot(
        rawVerts[i][0] - rawVerts[j][0],
        rawVerts[i][1] - rawVerts[j][1],
        rawVerts[i][2] - rawVerts[j][2]
      );
      if (dist < 1.15) edges.push([i, j]);
    }
  }

  // Subtle floating frost particles
  const specks = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.9 + Math.random() * 1.6,
    vy: -0.00012 - Math.random() * 0.00018,
    vx: (Math.random() - 0.5) * 0.00012,
    a: 0.14 + Math.random() * 0.24
  }));

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener('resize', resize);
  window.addEventListener('pointermove', (e) => {
    tx = e.clientX / Math.max(window.innerWidth, 1);
    ty = e.clientY / Math.max(window.innerHeight, 1);
  });

  let angle = 0.4;

  function draw() {
    ctx.clearRect(0, 0, w, h);

    mx += (tx - mx) * 0.04;
    my += (ty - my) * 0.04;
    if (!prefersReduced) angle += 0.0022;

    // Position crystal calmly on the upper-right third
    const cx = w > 900 ? w * 0.78 + (mx - 0.5) * 26 : w * 0.76;
    const cy = h * 0.44 + (my - 0.5) * 20;
    const radius = Math.min(w, h) * (w > 900 ? 0.34 : 0.26);

    const rotY = angle + (mx - 0.5) * 0.55;
    const rotX = 0.36 + (my - 0.5) * 0.4;
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

    // Subtle frosted halo behind crystal
    const grad = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.45);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.58)');
    grad.addColorStop(0.55, 'rgba(218, 226, 238, 0.22)');
    grad.addColorStop(1, 'rgba(234, 236, 239, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
    ctx.fill();

    // Project outer + nested inner wireframe crystal
    [1, 0.56].forEach((scale, layerIdx) => {
      const proj = rawVerts.map(([x, y, z]) => {
        const s = layerIdx === 1 ? -1 : 1;
        const x1 = x * cosY - z * sinY * s;
        const z1 = x * sinY * s + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        const persp = 3.2 / (3.2 - z2 * 0.65);
        return {
          x: cx + x1 * radius * scale * persp,
          y: cy + y2 * radius * scale * persp,
          z: z2
        };
      });

      ctx.lineWidth = layerIdx === 0 ? 1 : 0.75;
      edges.forEach(([a, b]) => {
        const depthAlpha = ((proj[a].z + proj[b].z) * 0.5 + 1.2) / 2.4;
        const alpha = (layerIdx === 0 ? 0.18 : 0.1) * Math.max(0.25, depthAlpha);
        ctx.strokeStyle = `rgba(56, 62, 78, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(proj[a].x, proj[a].y);
        ctx.lineTo(proj[b].x, proj[b].y);
        ctx.stroke();
      });

      if (layerIdx === 0) {
        proj.forEach((p) => {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.1, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(56, 62, 78, 0.25)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
        });
      }
    });

    // Subtle frost specks
    specks.forEach((s) => {
      if (!prefersReduced) {
        s.x = (s.x + s.vx + 1) % 1;
        s.y = (s.y + s.vy + 1) % 1;
      }
      ctx.fillStyle = `rgba(56, 62, 78, ${s.a * 0.45})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    if (!prefersReduced) requestAnimationFrame(draw);
  }

  draw();
}

/* ==========================================================================
   Subtle Interactive Particle Field (Footer)
   ========================================================================== */
function initFooterCanvas() {
  const canvas = document.getElementById('footerCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let pointer = { x: -999, y: -999 };

  const pts = Array.from({ length: 46 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00028,
    vy: (Math.random() - 0.5) * 0.00028
  }));

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    w = rect.width;
    h = rect.height;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener('resize', resize);
  canvas.parentElement.addEventListener('pointermove', (e) => {
    const r = canvas.parentElement.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
  });
  canvas.parentElement.addEventListener('pointerleave', () => {
    pointer.x = -999;
    pointer.y = -999;
  });

  function step() {
    ctx.clearRect(0, 0, w, h);
    const coords = pts.map((p) => {
      if (!prefersReduced) {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
      }
      let px = p.x * w;
      let py = p.y * h;
      const dx = px - pointer.x;
      const dy = py - pointer.y;
      const d = Math.hypot(dx, dy);
      if (d < 130 && d > 1) {
        const push = ((130 - d) / 130) * 18;
        px += (dx / d) * push;
        py += (dy / d) * push;
      }
      return { x: px, y: py };
    });

    ctx.lineWidth = 0.7;
    for (let i = 0; i < coords.length; i++) {
      for (let j = i + 1; j < coords.length; j++) {
        const d = Math.hypot(coords[i].x - coords[j].x, coords[i].y - coords[j].y);
        if (d < 115) {
          const a = (1 - d / 115) * 0.14;
          ctx.strokeStyle = `rgba(56, 62, 78, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(coords[i].x, coords[i].y);
          ctx.lineTo(coords[j].x, coords[j].y);
          ctx.stroke();
        }
      }
      ctx.fillStyle = 'rgba(56, 62, 78, 0.24)';
      ctx.beginPath();
      ctx.arc(coords[i].x, coords[i].y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!prefersReduced) requestAnimationFrame(step);
  }

  step();
}

/* ==========================================================================
   DOM Wiring: Filter Tabs, Slide-Over Drawer, Copy Email
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initGlacierCanvas();
  initFooterCanvas();

  // Filter Tabs
  const tabs = document.querySelectorAll('.filter-tab');
  const rows = document.querySelectorAll('.work-row');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const f = tab.dataset.filter;
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      rows.forEach((row) => {
        const cats = (row.dataset.category || '').split(' ');
        row.classList.toggle('hidden', f !== 'all' && !cats.includes(f));
      });
    });
  });

  // Slide-Over Architecture Drawer
  const backdrop = document.getElementById('drawerBackdrop');
  const drawerBody = document.getElementById('drawerBody');
  const drawerMeta = document.getElementById('drawerMeta');
  const drawerClose = document.getElementById('drawerClose');

  function openDrawer(id) {
    const item = CASE_STUDIES[id];
    if (!item || !backdrop || !drawerBody) return;

    const row = document.querySelector(`.work-row[data-id="${id}"]`);
    const frame = row ? row.querySelector('.schematic-frame') : null;
    const frameHtml = frame ? `<div class="drawer-block"><h4>System Schematic / Evidence</h4>${frame.outerHTML}</div>` : '';

    const archList = item.architecture.map((s) => `<li>${s}</li>`).join('');
    const benchRows = item.benchmarks
      .map((r) => `<tr><td>${r[0]}</td><td class="val">${r[1]}</td><td>${r[2]}</td></tr>`)
      .join('');

    const repoBtn = item.repoUrl
      ? `<div style="margin-top:20px;"><a class="pill-dark" href="${item.repoUrl}" target="_blank" rel="noopener">Open Public Repository on GitHub ↗</a></div>`
      : '';

    const ndaBlock = item.nda ? `<div class="drawer-nda"><strong>NDA Notice:</strong> ${item.nda}</div>` : '';

    if (drawerMeta) drawerMeta.textContent = item.meta;
    drawerBody.innerHTML = `
      <h3>${item.title}</h3>
      <p class="drawer-org">${item.org}</p>
      <div class="drawer-block">
        <h4>Engineering Problem</h4>
        <p>${item.problem}</p>
      </div>
      ${frameHtml}
      <div class="drawer-block">
        <h4>Architecture &amp; Engineering Decisions</h4>
        <ul>${archList}</ul>
      </div>
      <div class="drawer-block">
        <h4>Verified Benchmarks</h4>
        <table class="bench-table">
          <thead><tr><th>Metric</th><th>Result</th><th>Context</th></tr></thead>
          <tbody>${benchRows}</tbody>
        </table>
      </div>
      ${repoBtn}
      ${ndaBlock}
    `;

    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    if (!backdrop) return;
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-drawer]').forEach((btn) => {
    btn.addEventListener('click', () => openDrawer(btn.dataset.openDrawer));
  });

  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (backdrop) {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeDrawer();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  // Copy Email
  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(window.__t);
    window.__t = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  document.querySelectorAll('[data-copy-email]').forEach((el) => {
    el.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('waleedabbasi193@gmail.com');
        showToast('Copied waleedabbasi193@gmail.com');
      } catch {
        window.location.href = 'mailto:waleedabbasi193@gmail.com';
      }
    });
  });
});
