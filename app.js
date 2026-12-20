(() => {
  "use strict";

  const PROJECTS = [
    {
      idx: "01",
      title: "High-Impedance Fault Detection System",
      category: "power",
      categoryLabel: "POWER & ANALOG",
      accent: "cyan",
      shortDesc:
        "MATLAB/Simulink model comparing healthy-line reference current against measured current to detect arc-like HIF distortion while ignoring load switching.",
      fullDesc:
        "A MATLAB/Simulink project that finds hidden power-line faults (high-impedance faults). It compares a healthy-line model with the real current and trips only when the leftover signal keeps showing arc-like distortion, so normal load changes are ignored.",
      tags: ["MATLAB", "Simulink", "Power Protection"],
      repo: "Aden-JA/High-Impedance-Fault-Detection-System",
      url: "https://github.com/Aden-JA/High-Impedance-Fault-Detection-System",
      specs: [
        ["Domain", "Power Line Protection"],
        ["Method", "Residual Current & Arc Harmonic Check"],
        ["Environment", "MATLAB / Simulink"],
      ],
      visual: "hif",
    },
    {
      idx: "02",
      title: "Induction Motor Vibration Alarm",
      category: "power",
      categoryLabel: "POWER & ANALOG",
      accent: "em",
      shortDesc:
        "50 Hz induction motor vibration alarm circuit in LTspice using IC 741 op-amps and an NE555 timer, triggering a 3-second alert above 20.4 mV peak.",
      fullDesc:
        "A vibration alarm circuit for a 50 Hz induction motor, built and tested in LTspice using IC 741 op-amps and an NE555 timer. It boosts weak sensor signals, removes electrical noise, and triggers a 3-second warning alarm whenever motor shaking passes the safe limit (20.4 mV peak).",
      tags: ["LTspice", "IC 741", "NE555", "50 Hz"],
      repo: "Aden-JA/Induction-Motor-Vibration-Alarm",
      url: "https://github.com/Aden-JA/Induction-Motor-Vibration-Alarm",
      specs: [
        ["Target", "50 Hz Induction Motor"],
        ["Threshold", "20.4 mV Peak"],
        ["Alarm Latch", "3 s Monostable (NE555)"],
      ],
      visual: "motor",
    },
    {
      idx: "03",
      title: "FPGA Communication Protocol",
      category: "fpga",
      categoryLabel: "FPGA / RTL",
      accent: "cyan",
      shortDesc:
        "6-stage RTL telemetry SoC on Tang Nano 9K (27 MHz) interfacing HC-SR04 and DHT11 with custom 7-byte UART packet framing (0xAA/0x55) and XOR checksum.",
      fullDesc:
        "Engineered a progressive 6-stage RTL telemetry System-on-Chip on a Tang Nano 9K FPGA (27 MHz) interfacing HC-SR04 ultrasonic and DHT11 temperature sensors with custom 7-byte UART packet framing (0xAA/0x55) and XOR checksum validation.",
      tags: ["Verilog", "Tang Nano 9K", "UART", "Gowin EDA"],
      repo: "Aden-JA/FPGA-communication-Protocol",
      url: "https://github.com/Aden-JA/FPGA-communication-Protocol",
      specs: [
        ["Clock", "27 MHz (Tang Nano 9K)"],
        ["Sensors", "HC-SR04 & DHT11"],
        ["Frame", "7-byte UART (0xAA / 0x55) + XOR"],
      ],
      visual: "fpga",
    },
    {
      idx: "04",
      title: "Mini Verilog Projects",
      category: "fpga",
      categoryLabel: "FPGA / RTL",
      accent: "em",
      shortDesc:
        "Four Verilog RTL modules (Moore FSM, 8-op ALU, parameterizable UART TX, synchronous FIFO), each paired with a self-checking testbench and GTKWave waveforms.",
      fullDesc:
        "Four Verilog RTL projects (Moore FSM, 8-op ALU, parameterizable UART TX, synchronous FIFO), each with a self-checking testbench and GTKWave waveforms.",
      tags: ["Verilog", "Icarus Verilog", "GTKWave", "RTL"],
      repo: "Aden-JA/Mini-Verilog-Projects",
      url: "https://github.com/Aden-JA/Mini-Verilog-Projects",
      specs: [
        ["Modules", "Moore FSM, 8-op ALU, UART TX, FIFO"],
        ["Verification", "Self-checking Testbenches"],
        ["Waveforms", "GTKWave"],
      ],
      visual: "verilog",
    },
    {
      idx: "05",
      title: "Dynamic Train Ticket Booking",
      category: "software",
      categoryLabel: "SOFTWARE",
      accent: "cyan",
      shortDesc:
        "Full-stack train seat management system featuring 2-factor seat verification, a 20-second decision grace period, and dynamic waitlist allocation.",
      fullDesc:
        "Full-stack train seat management system with 2-Factor seat verification, 20-second decision grace period, and dynamic waitlist allocation.",
      tags: ["JavaScript", "Full-Stack", "2FA"],
      repo: "Aden-JA/dynamic-train-ticket-booking",
      url: "https://github.com/Aden-JA/dynamic-train-ticket-booking",
      specs: [
        ["Language", "JavaScript"],
        ["Verification", "2-Factor Seat Confirmation"],
        ["Window", "20 s Decision Grace Period"],
      ],
      visual: "train",
    },
    {
      idx: "06",
      title: "Advance Online Learning System",
      category: "software",
      categoryLabel: "SOFTWARE",
      accent: "em",
      shortDesc:
        "Real-time virtual classroom with Web Speech API text-to-speech synthesis, edge YOLOv8 vision proctoring, and lecture-attendance management.",
      fullDesc:
        "Real-time AI-driven virtual classroom platform featuring interactive Web Speech API text-to-speech synthesis, edge YOLOv8 vision proctoring, and comprehensive lecture-attendance management.",
      tags: ["JavaScript", "YOLOv8", "Web Speech API"],
      repo: "Hitesh070/Advance-Online-Learning-System",
      url: "https://github.com/Hitesh070/Advance-Online-Learning-System",
      specs: [
        ["Repository", "Hitesh070/Advance-Online-Learning-System"],
        ["Vision", "Edge YOLOv8 Proctoring"],
        ["Audio", "Web Speech API Synthesis"],
      ],
      visual: "learning",
    },
  ];

  const STACK = [
    { name: "Verilog", group: "hdl", label: "HDL", role: "RTL design & testbenches" },
    { name: "Icarus Verilog", group: "hdl", label: "SIM", role: "Behavioral simulation" },
    { name: "Gowin EDA", group: "hdl", label: "EDA", role: "FPGA synthesis & P&R" },
    { name: "Tang Nano 9K", group: "hdl", label: "FPGA", role: "GW1NR-9 hardware target" },
    { name: "STM32", group: "hdl", label: "MCU", role: "ARM embedded control" },
    { name: "8051 (Keil µVision)", group: "hdl", label: "MCU", role: "8-bit firmware & timers" },
    { name: "MATLAB", group: "sim", label: "ANALYSIS", role: "Signals & fault logic" },
    { name: "Simulink", group: "sim", label: "MODEL", role: "Power & control systems" },
    { name: "LTspice", group: "sim", label: "SPICE", role: "Analog circuit verification" },
    { name: "Python", group: "sim", label: "SCRIPT", role: "Data & automation" },
  ];

  function buildMiniSvg(kind) {
    if (kind === "hif") {
      let d = "";
      for (let i = 0; i <= 120; i++) {
        const x = i * (360 / 120);
        const t = (i / 120) * Math.PI * 8;
        const arc = 10 * Math.sin(3 * t) * Math.pow(Math.abs(Math.sin(t)), 2);
        const y = 42 - 19 * Math.sin(t) - arc;
        d += `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)} `;
      }
      return `<svg viewBox="0 0 360 84" fill="none" aria-hidden="true">
        <line x1="0" y1="42" x2="360" y2="42" stroke="#1e293b" stroke-dasharray="4 4"/>
        <path d="${d}" stroke="#38bdf8" stroke-opacity="0.22" stroke-width="6"/>
        <path d="${d}" stroke="#38bdf8" stroke-width="1.8"/>
        <circle cx="180" cy="42" r="3" fill="#34d399"/>
      </svg>`;
    }
    if (kind === "motor") {
      let d = "";
      for (let i = 0; i <= 120; i++) {
        const x = i * (360 / 120);
        const t = i / 120;
        const env = Math.exp(-3.4 * Math.abs(t - 0.42));
        const y = 44 - 24 * env * Math.sin(t * Math.PI * 16);
        d += `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)} `;
      }
      return `<svg viewBox="0 0 360 84" fill="none" aria-hidden="true">
        <line x1="0" y1="26" x2="360" y2="26" stroke="#f59e0b" stroke-opacity="0.4" stroke-dasharray="4 4"/>
        <path d="${d}" stroke="#34d399" stroke-opacity="0.2" stroke-width="5"/>
        <path d="${d}" stroke="#34d399" stroke-width="1.8"/>
        <text x="348" y="16" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="9" fill="#94a3b8">20.4 mV THRESHOLD</text>
      </svg>`;
    }
    if (kind === "fpga") {
      return `<svg viewBox="0 0 360 84" fill="none" aria-hidden="true">
        <path d="M18,54 H38 V28 H62 V54 H86 V28 H118 V54 H138 V28 H172 V54 H196 V28 H222 V54 H256 V28 H282 V54 H310 V28 H342" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="74" y="70" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#64748b">0xAA</text>
        <text x="176" y="70" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#34d399">PAYLOAD</text>
        <text x="278" y="70" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#64748b">0x55 XOR</text>
      </svg>`;
    }
    if (kind === "verilog") {
      return `<svg viewBox="0 0 360 84" fill="none" aria-hidden="true">
        <path d="M18,22 H46 V38 H74 V22 H102 V38 H130 V22 H158 V38 H186 V22 H214 V38 H242 V22 H270 V38 H298 V22 H342" stroke="#34d399" stroke-width="1.6"/>
        <path d="M18,60 H88 L98,48 H188 L198,60 H264 L274,48 H342" stroke="#38bdf8" stroke-width="1.6"/>
        <text x="18" y="15" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#64748b">CLK</text>
        <text x="18" y="75" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#64748b">DATA_BUS[7:0]</text>
      </svg>`;
    }
    if (kind === "train") {
      let rects = "";
      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 8; c++) {
          const x = 66 + c * 29;
          const y = 20 + r * 24;
          const active = (r === 0 && [1, 3, 5].includes(c)) || (r === 1 && [2, 6].includes(c));
          const held = r === 0 && c === 4;
          const fill = held ? "rgba(52,211,153,0.34)" : active ? "rgba(56,189,248,0.28)" : "rgba(30,41,59,0.5)";
          const stroke = held ? "#34d399" : active ? "#38bdf8" : "#334155";
          rects += `<rect x="${x}" y="${y}" width="21" height="16" rx="4" fill="${fill}" stroke="${stroke}"/>`;
        }
      }
      return `<svg viewBox="0 0 360 84" fill="none" aria-hidden="true">${rects}</svg>`;
    }
    return `<svg viewBox="0 0 360 84" fill="none" aria-hidden="true">
      <path d="M132,30 V16 H148 M212,16 H228 V30 M132,54 V68 H148 M212,68 H228 V54" stroke="#34d399" stroke-width="2"/>
      <circle cx="180" cy="42" r="14" stroke="#38bdf8" stroke-width="1.4" stroke-dasharray="4 3"/>
      <circle cx="180" cy="42" r="3.5" fill="#34d399"/>
      <text x="180" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#64748b">EDGE YOLOV8 · TRACKING</text>
    </svg>`;
  }

  // -------------------------------------------------------------------------
  // 1. Sliding pill helper (used across navbar, scope modes, filters, toggle)
  // -------------------------------------------------------------------------
  function positionPill(group) {
    if (!group) return;
    const pill = group.querySelector(".sliding-pill");
    const active = group.querySelector(".is-active");
    if (!pill || !active) return;
    pill.style.width = `${active.offsetWidth}px`;
    pill.style.height = `${active.offsetHeight}px`;
    pill.style.transform = `translate(${active.offsetLeft}px, ${active.offsetTop}px)`;
  }

  function initAllPills() {
    document.querySelectorAll("[data-pill-group]").forEach(positionPill);
  }
  window.addEventListener("load", initAllPills);
  window.addEventListener("resize", initAllPills);

  // -------------------------------------------------------------------------
  // 2. Full-screen animated blueprint background canvas + mouse glow
  // -------------------------------------------------------------------------
  const bgCanvas = document.getElementById("bgCanvas");
  const bgCtx = bgCanvas.getContext("2d");
  const mouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.35, active: false };
  let bgW = 0;
  let bgH = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const nodes = Array.from({ length: 30 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    vx: (Math.random() - 0.5) * 0.00018,
    vy: (Math.random() - 0.5) * 0.00018,
    color: i % 3 === 0 ? "52, 211, 153" : "56, 189, 248",
    r: 1.4 + (i % 3) * 0.45,
  }));

  function resizeBg() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    bgW = window.innerWidth;
    bgH = window.innerHeight;
    bgCanvas.width = Math.floor(bgW * dpr);
    bgCanvas.height = Math.floor(bgH * dpr);
    bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeBg();
  window.addEventListener("resize", resizeBg);

  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  });

  // Spotlight effect for individual cards
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".spotlight-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  });

  let tick = 0;
  function renderBg() {
    tick += 1;
    bgCtx.clearRect(0, 0, bgW, bgH);

    // Subtle drifting blueprint grid
    const grid = 44;
    const ox = (tick * 0.16) % grid;
    const oy = (tick * 0.11) % grid;

    bgCtx.strokeStyle = "rgba(56, 189, 248, 0.045)";
    bgCtx.lineWidth = 1;
    bgCtx.beginPath();
    for (let x = ox - grid; x < bgW + grid; x += grid) {
      bgCtx.moveTo(x, 0);
      bgCtx.lineTo(x, bgH);
    }
    for (let y = oy - grid; y < bgH + grid; y += grid) {
      bgCtx.moveTo(0, y);
      bgCtx.lineTo(bgW, y);
    }
    bgCtx.stroke();

    // Mouse-follow ambient cyan glow
    const gx = mouse.x;
    const gy = mouse.y;
    const grad = bgCtx.createRadialGradient(gx, gy, 0, gx, gy, 320);
    grad.addColorStop(0, "rgba(56, 189, 248, 0.09)");
    grad.addColorStop(0.55, "rgba(52, 211, 153, 0.03)");
    grad.addColorStop(1, "rgba(7, 11, 16, 0)");
    bgCtx.fillStyle = grad;
    bgCtx.fillRect(0, 0, bgW, bgH);

    // Floating circuit nodes + orthogonal connecting traces
    for (const n of nodes) {
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0) n.x = 1;
      if (n.x > 1) n.x = 0;
      if (n.y < 0) n.y = 1;
      if (n.y > 1) n.y = 0;
    }

    for (let i = 0; i < nodes.length; i++) {
      const ax = nodes[i].x * bgW;
      const ay = nodes[i].y * bgH;
      for (let j = i + 1; j < nodes.length; j++) {
        const bx = nodes[j].x * bgW;
        const by = nodes[j].y * bgH;
        const dist = Math.hypot(ax - bx, ay - by);
        if (dist < 170) {
          const alpha = (1 - dist / 170) * 0.11;
          bgCtx.strokeStyle = `rgba(${nodes[i].color}, ${alpha.toFixed(3)})`;
          bgCtx.beginPath();
          bgCtx.moveTo(ax, ay);
          bgCtx.lineTo(bx, ay);
          bgCtx.lineTo(bx, by);
          bgCtx.stroke();
        }
      }
      bgCtx.fillStyle = `rgba(${nodes[i].color}, 0.55)`;
      bgCtx.beginPath();
      bgCtx.arc(ax, ay, nodes[i].r, 0, Math.PI * 2);
      bgCtx.fill();
    }

    // Subtle full-width moving baseline sine waves in background
    bgCtx.lineWidth = 1.1;
    bgCtx.strokeStyle = "rgba(56, 189, 248, 0.06)";
    bgCtx.beginPath();
    const baseH = bgH * 0.62;
    for (let x = 0; x <= bgW; x += 10) {
      const y = baseH + Math.sin(x * 0.006 + tick * 0.015) * 34 + Math.cos(x * 0.012 - tick * 0.01) * 14;
      if (x === 0) bgCtx.moveTo(x, y);
      else bgCtx.lineTo(x, y);
    }
    bgCtx.stroke();

    requestAnimationFrame(renderBg);
  }
  requestAnimationFrame(renderBg);

  // -------------------------------------------------------------------------
  // 3. Hero vertical sliding focus rotator
  // -------------------------------------------------------------------------
  const focusTrack = document.getElementById("focusTrack");
  let focusIndex = 0;
  setInterval(() => {
    focusIndex = (focusIndex + 1) % 4;
    focusTrack.style.transform = `translateY(-${focusIndex * 28}px)`;
  }, 2800);

  // -------------------------------------------------------------------------
  // 4. Interactive Hero Oscilloscope Canvas (4 live waveform modes)
  // -------------------------------------------------------------------------
  const scopeCanvas = document.getElementById("scopeCanvas");
  const sCtx = scopeCanvas.getContext("2d");
  const ch1Label = document.getElementById("ch1Label");
  const ch2Label = document.getElementById("ch2Label");
  const scopeLeft = document.getElementById("scopeReadoutLeft");
  const scopeMid = document.getElementById("scopeReadoutMid");

  let scopeMode = "fault";
  const MODE_META = {
    fault: { c1: "50Hz", c2: "ARC", left: "CLK <strong>27.0 MHz</strong>", mid: "MODE <strong>HIF DISTORTION</strong>" },
    vibration: { c1: "ENV", c2: "20.4mV", left: "FREQ <strong>50 Hz MOTOR</strong>", mid: "MODE <strong>VIBRATION ALARM</strong>" },
    uart: { c1: "TX", c2: "XOR", left: "HDR <strong>0xAA &middot; 0x55</strong>", mid: "FRAME <strong>7-BYTE UART</strong>" },
    rtl: { c1: "CLK", c2: "FIFO", left: "BOARD <strong>TANG NANO 9K</strong>", mid: "MODE <strong>SYNC LOGIC</strong>" },
  };

  document.querySelectorAll(".scope-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".scope-tab").forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      scopeMode = btn.dataset.mode;
      const m = MODE_META[scopeMode];
      ch1Label.textContent = m.c1;
      ch2Label.textContent = m.c2;
      scopeLeft.innerHTML = m.left;
      scopeMid.innerHTML = m.mid;
      positionPill(btn.closest("[data-pill-group]"));
    });
  });

  let phase = 0;
  function drawScope() {
    phase += 0.042;
    const w = scopeCanvas.width;
    const h = scopeCanvas.height;
    sCtx.clearRect(0, 0, w, h);

    // Graticule
    sCtx.strokeStyle = "rgba(148, 163, 184, 0.09)";
    sCtx.lineWidth = 1;
    sCtx.beginPath();
    for (let i = 1; i < 6; i++) {
      const x = (w / 6) * i;
      sCtx.moveTo(x, 0);
      sCtx.lineTo(x, h);
    }
    for (let j = 1; j < 4; j++) {
      const y = (h / 4) * j;
      sCtx.moveTo(0, y);
      sCtx.lineTo(w, y);
    }
    sCtx.stroke();

    // Sweeping scan beam
    const scanX = ((phase * 48) % (w + 60)) - 30;
    const sGrad = sCtx.createLinearGradient(scanX - 42, 0, scanX, 0);
    sGrad.addColorStop(0, "rgba(56, 189, 248, 0)");
    sGrad.addColorStop(1, "rgba(56, 189, 248, 0.16)");
    sCtx.fillStyle = sGrad;
    sCtx.fillRect(scanX - 42, 0, 42, h);

    // CH1
    sCtx.lineWidth = 2.2;
    sCtx.strokeStyle = "#38bdf8";
    sCtx.shadowColor = "rgba(56, 189, 248, 0.45)";
    sCtx.shadowBlur = 8;
    sCtx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      let y = h * 0.45;
      const t = (x / w) * Math.PI * 8 - phase * 1.4;
      if (scopeMode === "fault") {
        y = h * 0.42 - Math.sin(t) * 48;
      } else if (scopeMode === "vibration") {
        const u = ((x / w) + phase * 0.08) % 1;
        const env = Math.exp(-3.8 * Math.abs(u - 0.5));
        y = h * 0.46 - env * Math.sin(u * Math.PI * 24) * 58;
      } else if (scopeMode === "uart") {
        const bit = Math.floor((x / 24 + phase * 2.2)) % 8;
        const val = [1, 0, 1, 0, 1, 1, 0, 1][bit];
        y = val ? h * 0.28 : h * 0.48;
      } else {
        const clk = Math.floor((x / 22 + phase * 2.8)) % 2;
        y = clk ? h * 0.26 : h * 0.46;
      }
      if (x === 0) sCtx.moveTo(x, y);
      else sCtx.lineTo(x, y);
    }
    sCtx.stroke();

    // CH2
    sCtx.strokeStyle = "#34d399";
    sCtx.shadowColor = "rgba(52, 211, 153, 0.45)";
    sCtx.shadowBlur = 7;
    sCtx.lineWidth = 1.9;
    sCtx.beginPath();
    for (let x = 0; x <= w; x += 2) {
      let y = h * 0.72;
      const t = (x / w) * Math.PI * 8 - phase * 1.05;
      if (scopeMode === "fault") {
        const arc = Math.sin(3 * t) * Math.pow(Math.abs(Math.sin(t)), 2) * 18;
        y = h * 0.68 - Math.sin(t) * 24 - arc;
      } else if (scopeMode === "vibration") {
        const thr = Math.sin((x / w) * Math.PI * 4 + phase * 0.5) * 4;
        y = h * 0.7 + thr;
      } else if (scopeMode === "uart") {
        const bit = Math.floor((x / 30 + phase * 1.6)) % 8;
        const val = [0, 1, 0, 1, 0, 1, 0, 1][bit];
        y = val ? h * 0.62 : h * 0.8;
      } else {
        const bus = Math.sin(t * 0.5) > 0 ? 1 : 0;
        y = bus ? h * 0.62 : h * 0.78;
      }
      if (x === 0) sCtx.moveTo(x, y);
      else sCtx.lineTo(x, y);
    }
    sCtx.stroke();
    sCtx.shadowBlur = 0;

    requestAnimationFrame(drawScope);
  }
  requestAnimationFrame(drawScope);

  // -------------------------------------------------------------------------
  // 5. Projects Carousel + Filter Tabs + Grid Toggle + Drag Swipe
  // -------------------------------------------------------------------------
  const track = document.getElementById("projectsTrack");
  const dotsWrap = document.getElementById("carouselDots");
  const slideCounter = document.getElementById("slideCounter");
  const prevBtn = document.getElementById("prevSlide");
  const nextBtn = document.getElementById("nextSlide");
  const shell = document.getElementById("carouselShell");
  const viewport = document.getElementById("carouselViewport");

  let activeFilter = "all";
  let viewMode = "grid";
  shell.classList.toggle("is-grid", viewMode === "grid");
  let currentSlide = 0;
  let visibleProjects = [...PROJECTS];

  function cardsPerView() {
    return window.innerWidth <= 768 ? 1 : 2;
  }

  function maxSlideIndex() {
    return Math.max(0, visibleProjects.length - cardsPerView());
  }

  function renderProjects() {
    visibleProjects = activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

    if (currentSlide > maxSlideIndex()) currentSlide = 0;

    track.innerHTML = visibleProjects
      .map(
        (p) => `
      <article class="proj-card spotlight-card" data-idx="${p.idx}" data-accent="${p.accent}" tabindex="0" role="button" aria-label="View details for ${p.title}">
        <div>
          <div class="proj-top">
            <span class="proj-idx">PROJECT ${p.idx}</span>
            <span class="proj-cat">${p.categoryLabel}</span>
          </div>
          <div class="proj-mini">${buildMiniSvg(p.visual)}</div>
          <h3 class="proj-title">${p.title}</h3>
          <p class="proj-desc">${p.shortDesc}</p>
        </div>
        <div class="proj-foot">
          <div class="tag-row">
            ${p.tags.slice(0, 3).map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <span class="proj-arrow">Details &rarr;</span>
        </div>
      </article>`
      )
      .join("");

    track.querySelectorAll(".proj-card").forEach((el) => {
      const open = () => openDrawer(PROJECTS.find((p) => p.idx === el.dataset.idx));
      el.addEventListener("click", open);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    buildDots();
    updateCarousel();
  }

  function buildDots() {
    const count = maxSlideIndex() + 1;
    dotsWrap.innerHTML = Array.from({ length: count }, (_, i) =>
      `<button type="button" class="c-dot${i === currentSlide ? " is-active" : ""}" data-slide="${i}" aria-label="Go to slide ${i + 1}"></button>`
    ).join("");
    dotsWrap.querySelectorAll(".c-dot").forEach((dot) => {
      dot.addEventListener("click", () => {
        currentSlide = Number(dot.dataset.slide);
        updateCarousel();
      });
    });
  }

  function updateCarousel() {
    if (viewMode === "grid") {
      track.style.transform = "none";
      return;
    }
    const cards = track.querySelectorAll(".proj-card");
    if (!cards.length) return;
    const gap = 20;
    const step = cards[0].offsetWidth + gap;
    track.style.transform = `translateX(-${currentSlide * step}px)`;
    const total = maxSlideIndex() + 1;
    slideCounter.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    prevBtn.disabled = currentSlide <= 0;
    nextBtn.disabled = currentSlide >= maxSlideIndex();
    dotsWrap.querySelectorAll(".c-dot").forEach((d, i) => d.classList.toggle("is-active", i === currentSlide));
  }

  prevBtn.addEventListener("click", () => {
    if (currentSlide > 0) {
      currentSlide -= 1;
      updateCarousel();
    }
  });
  nextBtn.addEventListener("click", () => {
    if (currentSlide < maxSlideIndex()) {
      currentSlide += 1;
      updateCarousel();
    }
  });

  // Pointer drag swipe
  let dragStartX = null;
  viewport.addEventListener("pointerdown", (e) => {
    if (viewMode !== "slider") return;
    dragStartX = e.clientX;
  });
  viewport.addEventListener("pointerup", (e) => {
    if (dragStartX === null || viewMode !== "slider") return;
    const dx = e.clientX - dragStartX;
    dragStartX = null;
    if (dx < -60 && currentSlide < maxSlideIndex()) {
      currentSlide += 1;
      updateCarousel();
    } else if (dx > 60 && currentSlide > 0) {
      currentSlide -= 1;
      updateCarousel();
    }
  });
  viewport.addEventListener("pointercancel", () => { dragStartX = null; });

  // Filter buttons
  document.querySelectorAll("#projectFilters .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#projectFilters .seg-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      activeFilter = btn.dataset.filter;
      currentSlide = 0;
      positionPill(btn.closest("[data-pill-group]"));
      renderProjects();
    });
  });

  // View toggle
  document.querySelectorAll("#viewToggle .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#viewToggle .seg-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      viewMode = btn.dataset.view;
      shell.classList.toggle("is-grid", viewMode === "grid");
      positionPill(btn.closest("[data-pill-group]"));
      updateCarousel();
    });
  });

  window.addEventListener("resize", () => {
    if (currentSlide > maxSlideIndex()) currentSlide = maxSlideIndex();
    buildDots();
    updateCarousel();
  });

  renderProjects();

  // -------------------------------------------------------------------------
  // 6. Sliding Project Detail Drawer
  // -------------------------------------------------------------------------
  const drawer = document.getElementById("projectDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const drawerClose = document.getElementById("drawerClose");

  function openDrawer(p) {
    if (!p) return;
    document.getElementById("drawerKicker").textContent = `PROJECT ${p.idx} · ${p.categoryLabel}`;
    document.getElementById("drawerTitle").textContent = p.title;
    document.getElementById("drawerSummary").textContent = p.fullDesc;
    document.getElementById("drawerVisual").innerHTML = buildMiniSvg(p.visual);
    document.getElementById("drawerTags").innerHTML = p.tags.map((t) => `<span class="tag">${t}</span>`).join("");
    document.getElementById("drawerSpecs").innerHTML = p.specs
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join("");
    document.getElementById("drawerLink").href = p.url;
    backdrop.hidden = false;
    requestAnimationFrame(() => {
      backdrop.classList.add("is-open");
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
    });
    document.body.style.overflow = "hidden";
  }

  function closeDrawer() {
    backdrop.classList.remove("is-open");
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(() => { backdrop.hidden = true; }, 320);
  }

  drawerClose.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
    if (!drawer.classList.contains("is-open") && viewMode === "slider") {
      if (e.key === "ArrowRight" && currentSlide < maxSlideIndex()) {
        currentSlide += 1;
        updateCarousel();
      } else if (e.key === "ArrowLeft" && currentSlide > 0) {
        currentSlide -= 1;
        updateCarousel();
      }
    }
  });

  // -------------------------------------------------------------------------
  // 7. Stack Grid + Filter Switcher
  // -------------------------------------------------------------------------
  const stackGrid = document.getElementById("stackGrid");
  function renderStack(filter = "all") {
    const items = filter === "all" ? STACK : STACK.filter((s) => s.group === filter);
    stackGrid.innerHTML = items
      .map(
        (s) => `
      <div class="tool-card spotlight-card" data-group="${s.group}">
        <div class="tool-head">
          <span class="tool-dot"></span>
          <span class="tool-group">${s.label}</span>
        </div>
        <div class="tool-name">${s.name}</div>
        <div class="tool-role">${s.role}</div>
      </div>`
      )
      .join("");
  }
  renderStack("all");

  document.querySelectorAll("#stackFilters .seg-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#stackFilters .seg-btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      positionPill(btn.closest("[data-pill-group]"));
      renderStack(btn.dataset.stack);
    });
  });

  // -------------------------------------------------------------------------
  // 8. Scroll progress bar, reveal animations, active nav sliding pill
  // -------------------------------------------------------------------------
  const progressBar = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".nav-link");
  const navGroup = document.querySelector(".nav-links");
  const sections = ["top", "projects", "stack", "about"].map((id) => document.getElementById(id));

  function revealInView() {
    const vh = window.innerHeight || 900;
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.96) el.classList.add("is-visible");
    });
  }

  function onScroll() {
    const doc = document.documentElement;
    const pct = (window.scrollY / Math.max(1, doc.scrollHeight - window.innerHeight)) * 100;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;

    const mid = window.scrollY + window.innerHeight * 0.35;
    let activeId = "top";
    for (const sec of sections) {
      if (sec && sec.offsetTop <= mid) activeId = sec.id;
    }
    navLinks.forEach((l) => l.classList.toggle("is-active", l.dataset.nav === activeId));
    positionPill(navGroup);
    revealInView();
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  setTimeout(revealInView, 150);

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Initial pill alignment after fonts load
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      initAllPills();
      revealInView();
    });
  }
})();
