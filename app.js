/* ==========================================================================
   Waleed Yasir Abbasi | Spatial Glacier Portfolio Interactions & Animations
   ========================================================================== */

const CASE_STUDIES = {
  reid: {
    meta: '01 / PRODUCTION SECURITY CV · CLICKMASTER · NDA-SAFE',
    title: 'Multi-Camera Security Tracking & Person Re-Identification',
    org: 'AI Engineer at Clickmaster · Enterprise & FBR Pakistan Deployments · Oct 2026 - Present',
    problem:
      'In live four-camera security deployments, the baseline OSNet-x1.0 tracker produced 39 false cross-room identity merges caused by camera angle changes and appearance drift over time.',
    architecture: [
      'Built a decoupled RTSP and NVDEC video ingestion pipeline with GPU micro-batching, scaling cleanly from local 4 GB GPUs to multi-L4 TensorRT servers.',
      'Combined YOLO object and body-pose detection with ByteTrack and motion gating to prevent stationary background false triggers.',
      'Implemented camera layout rules (Co-Existence Veto), per-camera moving-average feature memory, and a self-supervised Vision Transformer (TransReID-SSL ViT-S/16) backbone.',
      'Wrote a 14-test automated regression suite so teammates can ship updates safely without reintroducing cross-room tracking errors.'
    ],
    benchmarks: [
      ['Cross-Room Identity Mix-Ups', '39 to 0', 'Eliminated all replay benchmark merges'],
      ['End-to-End 4-Camera Speed', '120 FPS (8.7 ms/crop)', '2.3x throughput boost over baseline'],
      ['Cosine Separation Margin', '-0.034 to +0.207', 'Cleaner cross-viewpoint identity separation'],
      ['Automated Regression Suite', '14 / 14 Passing', 'CI verification for team updates']
    ],
    nda:
      'Production source code, internal camera layouts, and client surveillance footage remain confidential to Clickmaster under NDA.'
  },
  screenguard: {
    meta: '02 / EDGE AI & ONNX · CLICKMASTER · NDA-SAFE',
    title: 'Screen Security & Activity Classification SDK (ONNX)',
    org: 'AI Engineer at Clickmaster · Enterprise & FBR Pakistan Deployments · Oct 2026 - Present',
    problem:
      'Detecting security-sensitive user actions from standard webcams produces too many false alarms when relying only on 2D visual crops without human body posture context.',
    architecture: [
      'Designed a three-stage detection pipeline: YOLO object and pose detection, spatial filtering, and a dual-branch visual plus pose classifier.',
      'Trained a ConvNeXt-Tiny image encoder fused with a 14-feature human body pose branch across 13,224 curated samples (0.915 validation ROC-AUC).',
      'Exported the PyTorch model to ONNX Runtime with verified numerical parity (max difference 4.77e-7), delivering a 40% speed boost on standard 4 GB GPUs.',
      'Packaged the ONNX model with YOLO detection and YuNet + SFace session tracking inside a client-ready FastAPI service.'
    ],
    benchmarks: [
      ['Edge GPU Speedup (4 GB GPU)', '40% Faster (1.42x)', 'PyTorch to ONNX Runtime deployment'],
      ['Validation ROC-AUC', '0.915', 'Dual-branch ConvNeXt-Tiny + body pose'],
      ['PyTorch vs. ONNX Parity', 'Verified (4.77e-7 diff)', 'Zero accuracy drift after export'],
      ['Serving Architecture', 'FastAPI + Offline SDK', 'Client-ready REST & local integration']
    ],
    nda:
      'Training datasets, production model weights, and client integration code remain confidential to Clickmaster under NDA.'
  },
  traffic: {
    meta: '03 / PRODUCTION GPU STREAMING · CLICKMASTER · NDA-SAFE',
    title: 'Live RTSP Traffic & Vehicle Monitoring System',
    org: 'AI Engineer at Clickmaster · Enterprise & Government Deployments · Oct 2026 - Present',
    problem:
      'Roadside CCTV traffic datasets frequently leak near-duplicate frames of identical physical scenes between training and test splits, while synchronous GPU inference drops frames on live RTSP feeds.',
    architecture: [
      'Audited and cleaned 93,187 traffic monitoring images (238,840 vehicle crops across 9 classes) by grouping 93,090 unique physical scenes for 0% cross-split scene leakage.',
      'Fine-tuned a self-supervised DINOv2-ViT-L/14 vision transformer for multi-class vehicle recognition across day and night lighting conditions.',
      'Implemented stream-local asynchronous GPU execution using PyTorch CUDA streams overlapped with OpenCV video decoding to maintain smooth live RTSP feeds with zero dropped frames.'
    ],
    benchmarks: [
      ['Audited Traffic Dataset', '93,187 Images / 238,840 Crops', '9 vehicle categories'],
      ['Scene-Grouped Splitting', '93,090 Unique Scenes', '0% cross-split scene leakage'],
      ['Vision Model Backbone', 'Fine-Tuned DINOv2-ViT-L/14', 'Self-supervised visual representations'],
      ['Live RTSP Runtime', 'Async CUDA Streams', 'Zero dropped frames in live video']
    ],
    nda:
      'Client camera streams, raw traffic imagery, and deployed weights belong to Clickmaster and are omitted under NDA.'
  },
  nsclc: {
    meta: '04 / 3D MEDICAL AI · OPEN SOURCE',
    title: '3D Lung Cancer CT Analysis & Clinical Survival Pipeline',
    org: 'Iqra University · Final Year Project (Grade: A) & Data Audit · Dec 2024 - Present',
    repoUrl: 'https://github.com/waleediqra193-rgb/fypnew',
    problem:
      'Hospital 3D chest CT archives combine messy raw DICOM volumes, missing tumor masks, and clinical tables prone to subtle target leakage if preprocessing is not strictly isolated per fold.',
    architecture: [
      'Built an end-to-end 3D imaging pipeline across 211 NSCLC-Radiogenomics patients: raw DICOM to isotropic 1 mm NIfTI volumes with lung windowing.',
      'Deployed a containerized pretrained nnU-Net model in Docker to generate 37 missing tumor masks alongside 111 manual annotations, checked in ITK-SNAP.',
      'Trained and compared Dual-Stream 3D ResNet-18 against MONAI 3D DenseNet-121, 3D ViT, and tabular clinical survival ensembles, paired with a FastAPI prediction service.',
      'Ran a December 2026 post-graduation leakage audit that caught post-treatment recurrence leakage in the tabular matrix and rebuilt strict fold-isolated 5-fold cross-validation.'
    ],
    benchmarks: [
      ['3D CT Archive & Segmentation', '211 Patients / 37 nnU-Net Masks', 'Dockerized DICOM to NIfTI pipeline'],
      ['Dual-Stream 3D ResNet-18 (Val Split)', '0.811 C-Index (0.779 OS)', 'Exploratory 30-patient split'],
      ['Audited 5-Fold Isolated CV (N = 148)', '0.653 DFS / 0.633 OS', 'Leak-free clinical benchmark'],
      ['Public Open-Source Codebase', 'GitHub (fypnew)', 'Full preprocessing & audit notebooks']
    ],
    nda: null
  },
  factory: {
    meta: '05 / APPLIED AI & SYSTEMS · OPEN SOURCE',
    title: 'Factory Safety Compliance & Alert Escalation Engine',
    org: 'End-to-End Automated Safety & Policy Pipeline · Public Repository',
    repoUrl: 'https://github.com/waleediqra193-rgb/intern-Task-',
    problem:
      'Industrial safety regulations sit inside unstructured text manuals, leaving a gap between written hazard rules, live factory video monitoring, and verifiable compliance logs.',
    architecture: [
      'Module 1 (Policy Parser): Parses written compliance manuals into a structured JSON schema covering four workplace hazard categories.',
      'Module 2 & 3 (Video Detector & Risk Matrix): Detects safety violations in factory video and classifies severity across LOW, MEDIUM, HIGH, and CRITICAL tiers.',
      'Module 4 & 5 (Escalation Router, SQLite Audit & Streamlit UI): Escalates urgent alerts immediately while writing an immutable SQLite audit trail with live dashboard filtering and CSV export.'
    ],
    benchmarks: [
      ['Modular Architecture', '5 Connected Stages', 'Parser, Detection, Matrix, Router, Ops UI'],
      ['Hazard Risk Classification', '4 Tiers', 'LOW, MEDIUM, HIGH, CRITICAL'],
      ['Audit & Operations Layer', 'SQLite + Streamlit', 'Immutable logs + live feed + CSV export']
    ],
    nda: null
  },
  foundations: {
    meta: '06 / APPLIED ML & CLOUD · AZ-104 CERTIFIED',
    title: 'Credit Card Fraud Detection, Real-Time Face Detection & Azure Cloud',
    org: 'Applied Machine Learning, Computer Vision & Microsoft Azure (AZ-104)',
    problem:
      'Production AI roles require dependable fundamentals across imbalanced tabular ML, custom computer vision datasets, and reproducible cloud infrastructure.',
    architecture: [
      'Credit Card Fraud Detection: Handled severe class imbalance (0.17% fraud rate) using SMOTE resampling and tuned XGBoost and Random Forest ensembles to improve fraud catch rate while keeping false alerts low.',
      'Real-Time Face Detection App: Collected and labeled a custom image dataset with lighting and angle augmentations, trained a VGG16 detector, and integrated OpenCV for smooth webcam tracking.',
      'Microsoft Azure Cloud (AZ-104): Authored modular Azure Bicep templates for reproducible VM, networking, and RBAC security governance backed by official Microsoft AZ-104 certification.'
    ],
    benchmarks: [
      ['Cloud Certification', 'Microsoft Azure (AZ-104)', 'Infrastructure, networking & security'],
      ['Imbalanced Tabular ML', 'SMOTE + XGBoost / RF', 'High recall with low false alerts'],
      ['Custom Vision App', 'VGG16 + OpenCV', 'Real-time webcam detection & localization']
    ],
    nda: null
  }
};

/* ==========================================================================
   Igloo-Inspired 3D Faceted Glacier Crystal Canvas (Hero Backdrop)
   ========================================================================== */
function initGlacierCanvas() {
  const canvas = document.getElementById('glacierCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0;
  let h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let mx = 0.5;
  let my = 0.5;
  let tx = 0.5;
  let ty = 0.5;
  let scrollBoost = 0;

  const phi = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
    [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
    [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
  ].map(([x, y, z]) => {
    const l = Math.hypot(x, y, z);
    return [x / l, y / l, z / l];
  });

  // Triangular faces of the icosahedron for subtle frosted glass shading
  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
  ];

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

  const specks = Array.from({ length: 42 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.9 + Math.random() * 1.7,
    vy: -0.00014 - Math.random() * 0.00022,
    vx: (Math.random() - 0.5) * 0.00014,
    a: 0.14 + Math.random() * 0.28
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
  window.addEventListener('scroll', () => {
    scrollBoost = Math.min(window.scrollY / 600, 1.5);
  }, { passive: true });

  let angle = 0.4;

  function draw() {
    ctx.clearRect(0, 0, w, h);

    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;
    if (!prefersReduced) angle += 0.0028;

    const cx = w > 900 ? w * 0.77 + (mx - 0.5) * 34 : w * 0.75;
    const cy = h * 0.43 + (my - 0.5) * 24 - scrollBoost * 28;
    const radius = Math.min(w, h) * (w > 900 ? 0.36 : 0.27);

    const rotY = angle + (mx - 0.5) * 0.65 + scrollBoost * 0.55;
    const rotX = 0.36 + (my - 0.5) * 0.48 + scrollBoost * 0.25;
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

    // Arctic frosted atmospheric halo
    const grad = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, radius * 1.55);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
    grad.addColorStop(0.5, 'rgba(214, 226, 242, 0.26)');
    grad.addColorStop(1, 'rgba(234, 236, 239, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.55, 0, Math.PI * 2);
    ctx.fill();

    // Outer translucent frosted glass facets + inner counter-rotating crystal wireframe
    [1, 0.55].forEach((scale, layerIdx) => {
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

      // Draw translucent ice facets on outer crystal (Igloo frosted polyhedron look)
      if (layerIdx === 0) {
        const sortedFaces = faces
          .map((f) => ({
            f,
            z: (proj[f[0]].z + proj[f[1]].z + proj[f[2]].z) / 3
          }))
          .sort((a, b) => a.z - b.z);

        sortedFaces.forEach(({ f, z }) => {
          const p0 = proj[f[0]], p1 = proj[f[1]], p2 = proj[f[2]];
          const light = Math.max(0, Math.min(1, (z + 0.9) / 1.8));
          const fillAlpha = 0.05 + light * 0.16;
          ctx.fillStyle = `rgba(255, 255, 255, ${fillAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.closePath();
          ctx.fill();
        });
      }

      ctx.lineWidth = layerIdx === 0 ? 1.05 : 0.75;
      edges.forEach(([a, b]) => {
        const depthAlpha = ((proj[a].z + proj[b].z) * 0.5 + 1.2) / 2.4;
        const alpha = (layerIdx === 0 ? 0.22 : 0.12) * Math.max(0.25, depthAlpha);
        ctx.strokeStyle = `rgba(36, 71, 117, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(proj[a].x, proj[a].y);
        ctx.lineTo(proj[b].x, proj[b].y);
        ctx.stroke();
      });

      if (layerIdx === 0) {
        proj.forEach((p) => {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(36, 71, 117, 0.30)';
          ctx.lineWidth = 0.85;
          ctx.stroke();
        });
      }
    });

    specks.forEach((s) => {
      if (!prefersReduced) {
        s.x = (s.x + s.vx + 1) % 1;
        s.y = (s.y + s.vy + 1) % 1;
      }
      ctx.fillStyle = `rgba(36, 71, 117, ${s.a * 0.42})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    if (!prefersReduced) requestAnimationFrame(draw);
  }

  draw();
}

/* ==========================================================================
   Interactive Particle Constellation (Footer)
   ========================================================================== */
function initFooterCanvas() {
  const canvas = document.getElementById('footerCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let pointer = { x: -999, y: -999 };

  const pts = Array.from({ length: 48 }, () => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.0003,
    vy: (Math.random() - 0.5) * 0.0003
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
      if (d < 140 && d > 1) {
        const push = ((140 - d) / 140) * 22;
        px += (dx / d) * push;
        py += (dy / d) * push;
      }
      return { x: px, y: py };
    });

    ctx.lineWidth = 0.75;
    for (let i = 0; i < coords.length; i++) {
      for (let j = i + 1; j < coords.length; j++) {
        const d = Math.hypot(coords[i].x - coords[j].x, coords[i].y - coords[j].y);
        if (d < 120) {
          const a = (1 - d / 120) * 0.16;
          ctx.strokeStyle = `rgba(36, 71, 117, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(coords[i].x, coords[i].y);
          ctx.lineTo(coords[j].x, coords[j].y);
          ctx.stroke();
        }
      }
      ctx.fillStyle = 'rgba(36, 71, 117, 0.28)';
      ctx.beginPath();
      ctx.arc(coords[i].x, coords[i].y, 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!prefersReduced) requestAnimationFrame(step);
  }

  step();
}

/* ==========================================================================
   Igloo Motion: Scroll Reveal, Progress Bar, Counters, Glass Sheen, Magnetic
   ========================================================================== */
function initIglooMotion() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Scroll Progress Bar + Active Top Nav
  const bar = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.top-nav a[data-nav]');
  const sections = ['work', 'experience', 'capabilities', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (bar && docH > 0) {
      bar.style.width = `${Math.min(100, (window.scrollY / docH) * 100)}%`;
    }
    let current = '';
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 160) current = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.dataset.nav === current);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Smooth Scroll Reveal Observer
  const reveals = document.querySelectorAll('.reveal');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in-view'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }

  // 3. Smooth Metric Count-Up (instantly snaps to final values on print)
  const counters = document.querySelectorAll('[data-count]');
  function snapCounters() {
    counters.forEach((el) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      el.textContent = `${target.toLocaleString('en-US')}${suffix}`;
    });
  }
  window.addEventListener('beforeprint', snapCounters);

  const isPrint = window.matchMedia && window.matchMedia('print').matches;
  if (!prefersReduced && !isPrint) {
    counters.forEach((el) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const duration = 700;
      const start = performance.now();
      function tick(now) {
        if (window.matchMedia && window.matchMedia('print').matches) {
          snapCounters();
          return;
        }
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = Math.round(target * eased);
        el.textContent = `${val.toLocaleString('en-US')}${suffix}`;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  } else {
    snapCounters();
  }

  // 4. Frosted Glass Cursor Sheen
  if (!prefersReduced) {
    document.querySelectorAll('.glass-sheen').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    // 5. Subtle Magnetic Hover on Primary Pills
    document.querySelectorAll('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.14;
        const y = (e.clientY - r.top - r.height / 2) * 0.18;
        btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }
}

/* ==========================================================================
   DOM Wiring: Filter Tabs, Slide-Over Drawer, Copy Email
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initGlacierCanvas();
  initFooterCanvas();
  initIglooMotion();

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
        const hide = f !== 'all' && !cats.includes(f);
        row.classList.toggle('hidden', hide);
        if (!hide) row.classList.add('in-view');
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
    const frameHtml = frame ? `<div class="drawer-block"><h4>System Schematic</h4>${frame.outerHTML}</div>` : '';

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
