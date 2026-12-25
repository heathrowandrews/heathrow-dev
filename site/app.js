(() => {
  'use strict';

  const CHANNELS = [
    { id: 'signal', label: 'CH 01 · SIGNAL', heading: 'signal-heading' },
    { id: 'ecosystem', label: 'CH 02 · ECOSYSTEM', heading: 'eco-heading' },
    { id: 'smp-lab', label: 'CH 03 · SMP LAB', heading: 'smp-heading' },
    { id: 'soil-lab', label: 'CH 04 · SOIL LAB', heading: 'soil-heading' },
    { id: 'open-source', label: 'CH 05 · OPEN SOURCE', heading: 'oss-heading' },
    { id: 'process', label: 'CH 06 · PROCESS', heading: 'proc-heading' },
    { id: 'connect', label: 'CH 07 · CONNECT', heading: 'conn-heading' },
  ];

  const ORB_NODES = {
    desk: {
      title: "Owner's Desk",
      desc: 'Local XP-style control plane with an approval inbox, notes, and framed agent workspaces.',
      target: 'open-source',
      x: 0.24, y: 0.34, color: 'cyan',
    },
    soil: {
      title: 'Soil MCP',
      desc: 'Sourced SQLite memory server with BM25 ranking, hashed tokens, and secret rejection.',
      target: 'soil-lab',
      x: 0.52, y: 0.2, color: 'cyan',
    },
    hud: {
      title: 'Usage HUD',
      desc: 'Native macOS menu-bar meters for tracking AI usage limits and active pools.',
      target: 'open-source',
      x: 0.2, y: 0.72, color: 'cyan',
    },
    smp: {
      title: 'Slime Mold (SMP)',
      desc: 'Chemotaxis steering for agent teams: follow Food and Scent, heal Cuts first, prune Burn after 2 strikes.',
      target: 'open-source',
      x: 0.5, y: 0.8, color: 'cyan',
    },
    copy: {
      title: 'Work Copies',
      desc: 'Isolated build folders where agents test every change before touching live state.',
      target: 'process',
      x: 0.76, y: 0.36, color: 'cyan',
    },
    gate: {
      title: 'Human Gate',
      desc: 'Public words, money, deletes, and access changes stop here for explicit approval.',
      target: 'ecosystem',
      x: 0.8, y: 0.72, color: 'rose',
    },
  };

  const ECO_NODES = {
    request: {
      kind: '01 INPUT', title: 'Request',
      desc: 'Every build starts as one scoped request with a plain goal, owned file list, and testable done line.',
      bullets: ['Keeps builder scope narrow', 'Tracks state from Asked to Shipped', 'Stores receipts on the local host'],
      tech: 'JSON + CLI', trust: 'Loopback',
    },
    soil: {
      kind: '02 MEMORY', title: 'Soil MCP',
      desc: 'Before editing code, agents search sourced memory records. Memory is evidence, never permission.',
      bullets: ['Weighted BM25 ranking over SQLite', 'Hashed tokens and 200-save daily cap', 'Rejects secret strings before write'],
      tech: 'MCP + SQLite', trust: 'Zero Leaks',
    },
    copy: {
      kind: '03 SANDBOX', title: 'Work Copy',
      desc: 'All edits happen inside an isolated git copy. The live workspace stays untouched while work runs.',
      bullets: ['One branch or copy per task', 'Easy rollback on failed checks', 'Zero live file drift'],
      tech: 'Git Worktree', trust: 'Isolated',
    },
    tests: {
      kind: '04 VERIFY', title: 'Tests + Guard',
      desc: 'Automated tests, hygiene scans, and desktop plus phone screenshots run before any release.',
      bullets: ['Blocks secret and path leaks', 'Checks 1280x800 and 390x844 views', 'Prevents broken links on ship'],
      tech: 'Unittest + Render', trust: 'Deterministic',
    },
    gate: {
      kind: '05 APPROVAL', title: 'Human Gate',
      desc: 'Money, public launches, external messages, and permanent deletes stop until a human approves.',
      bullets: ['Safe fixes move fast', 'Risky actions wait visibly', 'Every approval writes a receipt'],
      tech: 'Approval Inbox', trust: 'Human Control',
    },
    ship: {
      kind: '06 OUTPUT', title: 'Shipped',
      desc: 'Verified commits merge cleanly, live endpoints return HTTP 200, and durable lessons return to Soil.',
      bullets: ['Recorded in work history', 'Past versions stay inspectable', 'Feeds next cycle recall'],
      tech: 'Git + Pages', trust: 'Verified',
    },
    desk: {
      kind: 'SHELL', title: 'Desk UI',
      desc: 'Owner\'s Desk puts requests, approvals, notes, and framed tools side by side in one local window.',
      bullets: ['Pure Python stdlib server', 'Windows XP default look', 'No external accounts needed'],
      tech: 'HTTP + WebSocket', trust: 'MIT Open Source',
    },
    hud: {
      kind: 'METER', title: 'Usage HUD',
      desc: 'Menu-bar meters show live pool capacity so long builds route to available tools cleanly.',
      bullets: ['Native macOS menu bar', 'Tracks reset windows', 'Open-source companion'],
      tech: 'Swift + macOS', trust: 'Local Read',
    },
  };

  const REPOS = [
    {
      name: 'slime-mold-protocol',
      cat: 'infra',
      tag: 'MIT · Python + Spec',
      media: 'media/smp-hero.webp',
      alt: 'Slime Mold Protocol bio-luminescent network artwork',
      desc: 'Chemotaxis steering for AI agent teams: follow Food and Scent, heal Cuts first, and prune Burn after 2 strikes.',
      url: 'https://github.com/heathrowandrews/slime-mold-protocol',
      clone: 'git clone https://github.com/heathrowandrews/slime-mold-protocol.git',
      points: [
        'Scores live Food, Scent, Cut, and Burn signals with zero packages',
        'Enforces 24h to 48h probe check windows and 2-strike pruning',
        'Includes the SMP v1.0 specification and a 60-second CLI demo',
      ],
    },
    {
      name: 'owners-desk',
      cat: 'desktop',
      tag: 'MIT · Python',
      media: 'media/ecosystem-hero.webp',
      alt: 'Local desktop workstation and approval shield studio diorama',
      desc: 'Local XP-style desktop and approval inbox for AI agents. Zero required packages.',
      url: 'https://github.com/heathrowandrews/owners-desk',
      clone: 'git clone https://github.com/heathrowandrews/owners-desk.git',
      points: [
        'Runs on Python standard library over loopback',
        'Includes Agent Inbox, Notes, and framed workspace proxy',
        'Ships with a hygiene test suite and one-click demo mode',
      ],
    },
    {
      name: 'soil',
      cat: 'infra',
      tag: 'MIT · MCP + SQLite',
      media: 'media/soil-architecture.svg',
      alt: 'Soil MCP local-first memory pipeline diagram',
      desc: 'Local-first sourced memory server for AI agents with BM25 search and secret guard.',
      url: 'https://github.com/heathrowandrews/soil',
      clone: 'git clone https://github.com/heathrowandrews/soil.git',
      points: [
        'Exposes 5 MCP tools over Streamable HTTP and stdio',
        'Stores SHA-256 token hashes and blocks secret patterns',
        'Includes a read-only local web inspector and 60-second demo',
      ],
    },
    {
      name: 'usage-hud',
      cat: 'desktop',
      tag: 'Open Source · Swift',
      media: 'media/ecosystem-architecture.svg',
      alt: 'Four-layer local-first AI stack architecture diagram',
      desc: 'macOS menu-bar meters for monitoring AI tool usage pools and reset timers.',
      url: 'https://github.com/Thalia-Bloom/usage-hud',
      clone: 'git clone https://github.com/Thalia-Bloom/usage-hud.git',
      points: [
        'Clean macOS menu-bar readout for active quotas',
        'Designed for low overhead and clear visual states',
        'Pairs naturally with local multi-agent setups',
      ],
    },
    {
      name: 'cc-tools',
      cat: 'cli',
      tag: 'Open Source · macOS',
      media: 'media/smp-scoring.svg',
      alt: 'Live Nutrient Pulse chemotaxis scoring chart',
      desc: 'Command center for running multiple Claude Code sessions with auto-tiling and status colors.',
      url: 'https://github.com/heathrowandrews/cc-tools',
      clone: 'git clone https://github.com/heathrowandrews/cc-tools.git',
      points: [
        'Organizes parallel macOS Terminal sessions cleanly',
        'Highlights active, idle, and attention states at a glance',
        'Built for fast keyboard switching across repos',
      ],
    },
    {
      name: 'heathrow-dev',
      cat: 'infra',
      tag: 'MIT · Web',
      media: 'media/smp-loop.svg',
      alt: 'Slime Mold Protocol four-stage system loop diagram',
      desc: 'Source code for this zero-dependency seven-channel interactive portfolio showcase.',
      url: 'https://github.com/heathrowandrews/heathrow-dev',
      clone: 'git clone https://github.com/heathrowandrews/heathrow-dev.git',
      points: [
        'Zero external fonts, CDNs, or trackers',
        'Native View Transitions, Popover, Tabs, and Dialog APIs',
        'Includes interactive SMP Lab, Soil Lab, and SVG diagrams',
      ],
    },
  ];

  const PROCESS_STEPS = [
    {
      kicker: 'STEP 01 · ISOLATION',
      title: 'Edit in a copy, never live',
      copy: 'Agents never modify running folders directly. Every change lives inside a disposable copy until automated checks pass and the diff is clean.',
      metrics: [['0', 'Direct live edits'], ['1:1', 'Copy per task'], ['100%', 'Reversible diffs'], ['WAL', 'Atomic state']],
    },
    {
      kicker: 'STEP 02 · GROUNDING',
      title: 'Memory is evidence, never permission',
      copy: 'Every record in Soil carries a source quote, kind, and revision number. Agents verify current state before acting and never overwrite human words with guesses.',
      metrics: [['3x', 'Key BM25 weight'], ['200', 'Daily save cap'], ['SHA-256', 'Hashed tokens'], ['409', 'Conflict guard']],
    },
    {
      kicker: 'STEP 03 · VERIFICATION',
      title: 'Tests plus real screen proof',
      copy: 'UI changes are rendered headless at desktop and phone sizes and checked for clipping, contrast, and leaks before shipping.',
      metrics: [['1280px', 'Desktop check'], ['390px', 'Phone check'], ['44px', 'Min tap target'], ['0', 'Console errors']],
    },
    {
      kicker: 'STEP 04 · DEPENDENCIES',
      title: 'Open source first, stdlib core',
      copy: 'Use trusted open-source projects before inventing from scratch. Keep core tools on the Python standard library so anyone can audit and run them offline.',
      metrics: [['MIT', 'Core license'], ['0', 'Required pip pkgs'], ['100%', 'Offline ready'], ['6', 'Public repos']],
    },
    {
      kicker: 'STEP 05 · SAFETY',
      title: 'Clear human gates on risk',
      copy: 'Routine fixes move cleanly through checks. Spending money, publishing public words, sending messages, or deleting data wait for an explicit human yes.',
      metrics: [['0', 'Silent spends'], ['0', 'Secret writes'], ['100%', 'Logged receipts'], ['1 tap', 'Human approval']],
    },
  ];

  const SECRET_RE = /(?<![A-Za-z0-9])(?:pga_|pgs_|pgsd_|soil_|sk[-_]|ghp_|gho_|github_pat_|xox[bap]-)[A-Za-z0-9_-]{12,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|Authorization:\s*Bearer\s+\S+/i;

  const state = {
    channel: 'signal',
    motionPaused: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    orbSelected: 'desk',
    simScenario: 'fix',
    simRunning: false,
    soilRole: 'collaborator',
    soilSavesUsed: 6,
    soilMemories: [
      { id: 1, key: 'stack.storage', kind: 'decision', evidence: 'result', rev: 1, text: 'Use SQLite in WAL mode with foreign source receipts for local-first reliability.', quote: 'Source: Architecture decision note' },
      { id: 2, key: 'security.secrets', kind: 'procedure', evidence: 'result', rev: 2, text: 'Block secret-like token strings before insert and store only SHA-256 hashes of agent keys.', quote: 'Source: Security test suite' },
      { id: 3, key: 'workflow.isolation', kind: 'procedure', evidence: 'result', rev: 1, text: 'Edit code only inside a fresh work copy and run automated tests before any merge.', quote: 'Source: Release checklist' },
      { id: 4, key: 'memory.evidence', kind: 'fact', evidence: 'said', rev: 1, text: 'Memory is evidence, never permission. Always verify current state before acting.', quote: 'Source: Soil operating guide' },
      { id: 5, key: 'ux.clarity', kind: 'preference', evidence: 'result', rev: 1, text: 'Show visual status, counts, and clear controls first. Fold raw logs one layer down.', quote: 'Source: Interface design bar' },
      { id: 6, key: 'search.ranking', kind: 'fact', evidence: 'result', rev: 1, text: 'BM25 ranks memory_key highest (3x), then text (1.5x), then source_quote (0.8x).', quote: 'Source: store.py _rank_words' },
    ],
  };

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- Responsive navbar (modern-web-guidance: navbar) ---------- */
  const header = $('siteHeader');
  const headerInner = $('headerInner');
  const siteMenu = $('site-menu');
  let lastCollapsedWidth = 0;

  function syncNavbar() {
    const wasOpen = siteMenu.matches(':popover-open');
    const currentW = header.clientWidth;
    if (!header.classList.contains('is-wide') && lastCollapsedWidth && currentW <= lastCollapsedWidth) {
      return;
    }
    header.classList.add('is-measuring');
    header.classList.add('is-wide');
    siteMenu.removeAttribute('popover');
    const fits = headerInner.scrollWidth <= headerInner.clientWidth;
    if (!fits) {
      header.classList.remove('is-wide');
      siteMenu.setAttribute('popover', 'auto');
      lastCollapsedWidth = currentW;
      if (wasOpen && typeof siteMenu.showPopover === 'function') {
        try { siteMenu.showPopover(); } catch { /* ignore */ }
      }
    } else {
      lastCollapsedWidth = 0;
    }
    requestAnimationFrame(() => header.classList.remove('is-measuring'));
  }

  if (typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => syncNavbar());
    ro.observe(header);
    ro.observe(siteMenu);
  }
  window.addEventListener('load', syncNavbar);
  syncNavbar();

  /* ---------- Channel navigation (same-document-transitions + focus routing) ---------- */
  function applyChannel(id) {
    state.channel = id;
    for (const ch of CHANNELS) {
      const el = $(ch.id);
      if (el) el.hidden = ch.id !== id;
    }
    document.querySelectorAll('#site-menu a').forEach((a) => {
      if (a.dataset.go === id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.querySelectorAll('.dot-btn').forEach((b) => {
      if (b.dataset.go === id) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
    const meta = CHANNELS.find((c) => c.id === id);
    if (meta) $('chReadout').textContent = meta.label;
    if (siteMenu.hasAttribute('popover') && siteMenu.matches(':popover-open')) {
      try { siteMenu.hidePopover(); } catch { /* ignore */ }
    }
    if (window.location.hash !== '#' + id) {
      history.replaceState(null, '', '#' + id);
    }
    if (id === 'signal') {
      if (state.motionPaused) requestAnimationFrame(() => drawOrbital(0));
      else startOrbitalLoop();
    } else if (id === 'smp-lab') {
      if (state.motionPaused) requestAnimationFrame(() => drawSmpCanvas(0));
      else startSmpLoop();
    }
  }

  function goToChannel(id, routeFocus = true) {
    if (!CHANNELS.some((c) => c.id === id)) return;
    if (id === state.channel) {
      if (routeFocus) $(CHANNELS.find((c) => c.id === id).heading)?.focus();
      return;
    }
    const targetHeading = () => $(CHANNELS.find((c) => c.id === id).heading)?.focus();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches || state.motionPaused;
    if (!document.startViewTransition || reduce) {
      applyChannel(id);
      if (routeFocus) targetHeading();
      return;
    }
    const transition = document.startViewTransition(() => applyChannel(id));
    if (routeFocus) {
      transition.finished.finally(() => targetHeading());
    }
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-go]');
    if (!trigger) return;
    e.preventDefault();
    goToChannel(trigger.dataset.go, true);
  });

  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select') || document.querySelector('dialog[open]')) return;
    const idx = CHANNELS.findIndex((c) => c.id === state.channel);
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      goToChannel(CHANNELS[(idx + 1) % CHANNELS.length].id, true);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      goToChannel(CHANNELS[(idx - 1 + CHANNELS.length) % CHANNELS.length].id, true);
    } else if (e.key >= '1' && e.key <= '7') {
      goToChannel(CHANNELS[Number(e.key) - 1].id, true);
    }
  });

  /* ---------- Theme & motion controls ---------- */
  const themeToggle = $('themeToggle');
  const motionToggle = $('motionToggle');

  function setTheme(next) {
    document.documentElement.setAttribute('data-theme', next);
    themeToggle.textContent = next === 'dark' ? 'Light' : 'Dark';
    localStorage.setItem('ha-theme', next);
    drawOrbital(performance.now());
  }
  const savedTheme = localStorage.getItem('ha-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    setTheme(current === 'dark' ? 'light' : 'dark');
  });

  function syncMotionUI() {
    document.body.classList.toggle('motion-paused', state.motionPaused);
    motionToggle.textContent = state.motionPaused ? 'Play motion' : 'Pause motion';
    if (state.motionPaused) {
      drawOrbital(0);
      drawSmpCanvas(0);
    } else {
      if (state.channel === 'signal') startOrbitalLoop();
      if (state.channel === 'smp-lab') startSmpLoop();
    }
  }
  motionToggle.addEventListener('click', () => {
    state.motionPaused = !state.motionPaused;
    syncMotionUI();
  });

  /* ---------- Orbital constellation canvas ---------- */
  const orbCanvas = $('orbitalCanvas');
  const orbCtx = orbCanvas.getContext('2d');
  let rafId = 0;

  function selectOrbNode(key) {
    const node = ORB_NODES[key];
    if (!node) return;
    state.orbSelected = key;
    $('orbTitle').textContent = node.title;
    $('orbDesc').textContent = node.desc;
    $('orbJump').dataset.go = node.target;
    document.querySelectorAll('.orb-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.node === key);
    });
    drawOrbital(performance.now());
  }

  document.querySelectorAll('.orb-chip').forEach((btn) => {
    btn.addEventListener('click', () => selectOrbNode(btn.dataset.node));
  });

  function drawOrbital(ts) {
    const rect = orbCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.round(rect.width || 520));
    const h = Math.max(240, Math.round(rect.height || 290));
    if (orbCanvas.width !== w * dpr || orbCanvas.height !== h * dpr) {
      orbCanvas.width = w * dpr;
      orbCanvas.height = h * dpr;
    }
    orbCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    orbCtx.clearRect(0, 0, w, h);

    const styles = getComputedStyle(document.documentElement);
    const cyan = styles.getPropertyValue('--cyan').trim();
    const rose = styles.getPropertyValue('--rose').trim();
    const line = styles.getPropertyValue('--line-strong').trim();
    const ink = styles.getPropertyValue('--ink').trim();
    const soft = styles.getPropertyValue('--soft').trim();
    const cx = w * 0.5;
    const cy = h * 0.5;
    const t = state.motionPaused ? 0 : ts * 0.0005;

    // Concentric rings
    orbCtx.strokeStyle = line;
    orbCtx.globalAlpha = 0.45;
    for (const r of [56, 102, 146]) {
      orbCtx.beginPath();
      orbCtx.ellipse(cx, cy, r * 1.35, r * 0.78, 0, 0, Math.PI * 2);
      orbCtx.stroke();
    }
    orbCtx.globalAlpha = 1;

    // Compute positions
    const pts = {};
    for (const [k, n] of Object.entries(ORB_NODES)) {
      const dx = Math.sin(t + n.x * 8) * (state.motionPaused ? 0 : 4);
      const dy = Math.cos(t * 1.2 + n.y * 8) * (state.motionPaused ? 0 : 4);
      pts[k] = { ...n, x: n.x * w + dx, y: n.y * h + dy };
    }

    // Links to center & peers
    const edges = [['desk', 'soil'], ['soil', 'copy'], ['copy', 'gate'], ['desk', 'hud'], ['desk', 'gate'], ['smp', 'desk'], ['smp', 'soil']];
    for (const [a, b] of edges) {
      const pa = pts[a];
      const pb = pts[b];
      const active = state.orbSelected === a || state.orbSelected === b;
      orbCtx.beginPath();
      orbCtx.moveTo(pa.x, pa.y);
      orbCtx.lineTo(pb.x, pb.y);
      orbCtx.strokeStyle = active ? (a === 'gate' || b === 'gate' ? rose : cyan) : line;
      orbCtx.lineWidth = active ? 2 : 1;
      orbCtx.globalAlpha = active ? 0.9 : 0.45;
      orbCtx.stroke();
    }
    orbCtx.globalAlpha = 1;

    // Moving signal pulse along active edge
    if (!state.motionPaused) {
      const p = (ts * 0.00045) % 1;
      const sx = pts.desk.x + (pts.soil.x - pts.desk.x) * p;
      const sy = pts.desk.y + (pts.soil.y - pts.desk.y) * p;
      orbCtx.beginPath();
      orbCtx.arc(sx, sy, 3.5, 0, Math.PI * 2);
      orbCtx.fillStyle = cyan;
      orbCtx.fill();
    }

    // Center core
    orbCtx.beginPath();
    orbCtx.arc(cx, cy, 18, 0, Math.PI * 2);
    orbCtx.fillStyle = cyan;
    orbCtx.globalAlpha = 0.16;
    orbCtx.fill();
    orbCtx.globalAlpha = 1;
    orbCtx.strokeStyle = cyan;
    orbCtx.lineWidth = 1.5;
    orbCtx.stroke();
    orbCtx.fillStyle = ink;
    orbCtx.font = '700 10px ui-monospace, Menlo, monospace';
    orbCtx.textAlign = 'center';
    orbCtx.textBaseline = 'middle';
    orbCtx.fillText('LOCAL', cx, cy);

    // Draw nodes
    for (const [k, n] of Object.entries(pts)) {
      const sel = state.orbSelected === k;
      const col = n.color === 'rose' ? rose : cyan;
      orbCtx.beginPath();
      orbCtx.arc(n.x, n.y, sel ? 11 : 7, 0, Math.PI * 2);
      orbCtx.fillStyle = col;
      orbCtx.globalAlpha = sel ? 0.28 : 0.14;
      orbCtx.fill();
      orbCtx.globalAlpha = 1;
      orbCtx.beginPath();
      orbCtx.arc(n.x, n.y, sel ? 6 : 4.5, 0, Math.PI * 2);
      orbCtx.fillStyle = col;
      orbCtx.fill();
      orbCtx.fillStyle = sel ? ink : soft;
      orbCtx.font = (sel ? '700 ' : '600 ') + '11px ui-monospace, Menlo, monospace';
      const labelY = n.y > 0.6 ? pts[k].y + 20 : pts[k].y - 18;
      orbCtx.fillText(n.title, n.x, labelY);
    }
  }

  function startOrbitalLoop() {
    cancelAnimationFrame(rafId);
    if (orbSkipped) return;
    const tick = (ts) => {
      if (state.motionPaused || document.hidden || orbSkipped || state.channel !== 'signal') {
        rafId = 0;
        return;
      }
      drawOrbital(ts);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  let orbSkipped = false;
  let smpSkipped = false;
  let smpRafId = 0;
  function bindCanvasVisibility(el, onState) {
    if (!el) return;
    if ('contentVisibility' in document.documentElement.style) {
      el.addEventListener('contentvisibilityautostatechange', (event) => {
        onState(Boolean(event.skipped));
      });
    } else if (typeof IntersectionObserver !== 'undefined') {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => onState(!entry.isIntersecting));
      }, { rootMargin: '200px' });
      obs.observe(el);
    }
  }
  bindCanvasVisibility($('orbCanvasWrap'), (skipped) => {
    orbSkipped = skipped;
    if (skipped) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    } else if (!state.motionPaused && state.channel === 'signal') {
      startOrbitalLoop();
    }
  });
  bindCanvasVisibility($('smpCanvasWrap'), (skipped) => {
    smpSkipped = skipped;
    if (skipped) {
      cancelAnimationFrame(smpRafId);
      smpRafId = 0;
    } else if (!state.motionPaused && state.channel === 'smp-lab') {
      startSmpLoop();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !state.motionPaused) {
      if (state.channel === 'signal') startOrbitalLoop();
      if (state.channel === 'smp-lab') startSmpLoop();
    }
  });

  /* ---------- View toggles (Live vs Diagram) ---------- */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-view-group][data-view]');
    if (!btn) return;
    const group = btn.dataset.viewGroup;
    const view = btn.dataset.view;
    document.querySelectorAll(`[data-view-group="${group}"]`).forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    document.querySelectorAll(`[data-view-panel^="${group}:"]`).forEach((panel) => {
      panel.hidden = panel.dataset.viewPanel !== `${group}:${view}`;
    });
    if (group === 'signal' && view === 'live' && !state.motionPaused) startOrbitalLoop();
    if (group === 'smp' && view === 'live' && !state.motionPaused) startSmpLoop();
  });

  orbCanvas.addEventListener('click', (e) => {
    const rect = orbCanvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    let best = null;
    let bestD = 0.18;
    for (const [k, n] of Object.entries(ORB_NODES)) {
      const d = Math.hypot(x - n.x, y - n.y);
      if (d < bestD) { bestD = d; best = k; }
    }
    if (best) selectOrbNode(best);
  });

  selectOrbNode('desk');

  /* ---------- 02 Ecosystem map & simulator ---------- */
  function selectEcoNode(key) {
    const info = ECO_NODES[key];
    if (!info) return;
    document.querySelectorAll('.eco-node').forEach((n) => {
      n.classList.toggle('selected', n.dataset.eco === key);
    });
    $('ecoKind').textContent = info.kind;
    $('ecoTitle').textContent = info.title;
    $('ecoDesc').textContent = info.desc;
    $('ecoBullets').innerHTML = info.bullets.map((b) => `<li>${esc(b)}</li>`).join('');
    $('ecoTech').textContent = info.tech;
    $('ecoTrust').textContent = info.trust;
  }

  document.querySelectorAll('.eco-node').forEach((n) => {
    n.setAttribute('tabindex', '0');
    n.setAttribute('role', 'button');
    n.addEventListener('click', () => selectEcoNode(n.dataset.eco));
    n.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectEcoNode(n.dataset.eco);
      }
    });
  });

  document.querySelectorAll('[data-sim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.simScenario = btn.dataset.sim;
      document.querySelectorAll('[data-sim]').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  function clearSimHighlights() {
    document.querySelectorAll('.eco-edge').forEach((e) => e.classList.remove('lit', 'lit-gate', 'lit-bad'));
    document.querySelectorAll('.eco-node').forEach((n) => n.classList.remove('hit', 'bad'));
  }

  $('runSimBtn').addEventListener('click', () => {
    if (state.simRunning) return;
    state.simRunning = true;
    clearSimHighlights();
    const packet = $('simPacket');
    const pill = $('simPill');
    if (pill) {
      pill.textContent = 'Running';
      pill.className = 'sim-pill';
    }
    const scenarios = {
      fix: [
        { node: 'request', edge: null, x: 85, y: 120, cls: 'lit', msg: 'Scoped bug fix request created.' },
        { node: 'soil', edge: 'edge-req-soil', x: 270, y: 120, cls: 'lit', msg: 'Searched Soil MCP for prior lessons.' },
        { node: 'copy', edge: 'edge-soil-copy', x: 455, y: 120, cls: 'lit', msg: 'Built fix inside isolated work copy.' },
        { node: 'tests', edge: 'edge-copy-test', x: 650, y: 120, cls: 'lit', msg: 'Automated tests and visual checks passed.' },
        { node: 'ship', edge: 'edge-gate-ship', x: 395, y: 250, cls: 'lit', pill: 'Shipped', pillCls: 'pill-ok', msg: 'Safe reversible fix shipped and logged.' },
      ],
      smp: [
        { node: 'request', edge: null, x: 85, y: 120, cls: 'lit', msg: 'SMP scored approved Cut vein with high human Scent.' },
        { node: 'soil', edge: 'edge-req-soil', x: 270, y: 120, cls: 'lit', msg: 'Checked Soil for prior 2-strike prunes and lessons.' },
        { node: 'copy', edge: 'edge-soil-copy', x: 455, y: 120, cls: 'lit', msg: 'Built zero-spend probe inside isolated work copy.' },
        { node: 'tests', edge: 'edge-copy-test', x: 650, y: 120, cls: 'lit', msg: 'Tests and 24h to 48h check window verified.' },
        { node: 'gate', edge: 'edge-test-gate', x: 650, y: 250, cls: 'lit-gate', msg: 'Checked Human Gate before any external action.' },
        { node: 'ship', edge: 'edge-gate-ship', x: 395, y: 250, cls: 'lit', pill: 'Food + Scent', pillCls: 'pill-ok', msg: 'Probe shipped. Nutrient Pulse tracks real Food and Scent.' },
      ],
      launch: [
        { node: 'request', edge: null, x: 85, y: 120, cls: 'lit', msg: 'Public launch request opened.' },
        { node: 'soil', edge: 'edge-req-soil', x: 270, y: 120, cls: 'lit', msg: 'Checked Soil records for brand rules.' },
        { node: 'copy', edge: 'edge-soil-copy', x: 455, y: 120, cls: 'lit', msg: 'Staged site build in isolated folder.' },
        { node: 'tests', edge: 'edge-copy-test', x: 650, y: 120, cls: 'lit', msg: 'Links, hygiene, and phone view verified.' },
        { node: 'gate', edge: 'edge-test-gate', x: 650, y: 250, cls: 'lit-gate', pill: 'Human Gate', pillCls: 'pill-gate', msg: 'Paused at Human Gate for explicit approval.' },
      ],
      secret: [
        { node: 'request', edge: null, x: 85, y: 120, cls: 'lit', msg: 'Agent tried to store a note with a raw token.' },
        { node: 'soil', edge: 'edge-req-soil', x: 270, y: 120, cls: 'lit-bad', bad: true, pill: 'Blocked', pillCls: 'pill-bad', msg: 'Blocked: Soil secret guard rejected token pattern.' },
      ],
    };
    const steps = scenarios[state.simScenario];
    const delay = state.motionPaused ? 120 : 520;
    steps.forEach((step, idx) => {
      setTimeout(() => {
        packet.setAttribute('cx', String(step.x));
        packet.setAttribute('cy', String(step.y));
        packet.setAttribute('opacity', '1');
        if (step.edge) $(step.edge).classList.add(step.cls);
        const nodeEl = document.querySelector(`.eco-node[data-eco="${step.node}"]`);
        if (nodeEl) nodeEl.classList.add(step.bad ? 'bad' : 'hit');
        selectEcoNode(step.node);
        $('simMessage').textContent = step.msg;
        if (pill && step.pill) {
          pill.textContent = step.pill;
          pill.className = 'sim-pill ' + (step.pillCls || '');
        }
        if (idx === steps.length - 1) {
          state.simRunning = false;
        }
      }, idx * delay);
    });
  });

  /* ---------- 03 SMP Lab sandbox ---------- */
  const DEFAULT_SMP_VEINS = () => [
    { id: 'food-kit', title: 'Refresh top guide listing', state: 'active', approved_cut: false, food_usd: 98, scent_count: 40, spend_usd: 0, burn_hours: 0.5, window_hours: 48, elapsed_hours: 20, strikes: 0 },
    { id: 'cut-link', title: 'Heal broken checkout link', state: 'cut', approved_cut: true, food_usd: 0, scent_count: 22, spend_usd: 0, burn_hours: 1.0, window_hours: 48, elapsed_hours: 8, strikes: 0 },
    { id: 'scent-clip', title: 'Short explainer video hook', state: 'active', approved_cut: false, food_usd: 0, scent_count: 15, spend_usd: 0, burn_hours: 1.5, window_hours: 48, elapsed_hours: 12, strikes: 0 },
    { id: 'burn-idle', title: 'Internal color tweak', state: 'active', approved_cut: false, food_usd: 0, scent_count: 0, spend_usd: 0, burn_hours: 6.0, window_hours: 48, elapsed_hours: 50, strikes: 1 },
  ];
  let smpVeins = DEFAULT_SMP_VEINS();
  let selectedSmpId = 'cut-link';

  function scoreSmpVein(v) {
    if (v.state === 'pruned') return -999;
    let s = 0;
    if (v.approved_cut && (v.state === 'active' || v.state === 'cut')) s += 14;
    s += Math.min(Math.max(v.food_usd, 0), 1000) * 0.25;
    s += Math.min(Math.max(v.scent_count, 0), 500) * 0.10;
    if (v.spend_usd === 0) s += 2;
    if (v.food_usd === 0 && v.scent_count === 0) s -= Math.max(v.burn_hours, 0) * 1.5;
    s -= Math.max(v.strikes, 0) * 8;
    return Math.round(s * 100) / 100;
  }

  function syncSliderCss(slider, textVal) {
    if (!slider) return;
    slider.style.setProperty('--attr-min', slider.min || 0);
    slider.style.setProperty('--attr-max', slider.max || 100);
    slider.style.setProperty('--control-value', slider.value);
    if (textVal) slider.setAttribute('aria-valuetext', textVal);
  }

  function currentSmpVein() {
    return smpVeins.find((v) => v.id === selectedSmpId) || smpVeins[0];
  }

  function drawSmpCanvas(ts) {
    const canvas = $('smpCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(300, Math.round(rect.width || 560));
    const h = Math.max(240, Math.round(rect.height || 270));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.16;
    const cy = h * 0.5;
    const endX = w * 0.80;
    const ys = [h * 0.18, h * 0.40, h * 0.62, h * 0.84];
    const t = state.motionPaused ? 0 : ts * 0.001;

    const css = getComputedStyle(document.documentElement);
    const color = (name) => css.getPropertyValue(name).trim();
    const [ink, red, green, blue] = ['--ink', '--red', '--green', '--cyan'].map(color);
    const amber = document.documentElement.dataset.theme === 'dark' ? '#f59e0b' : '#9a5a00';

    ctx.fillStyle = color('--bg');
    ctx.fillRect(0, 0, w, h);

    smpVeins.forEach((v, idx) => {
      const ty = ys[idx] || cy;
      const score = scoreSmpVein(v);
      const pruned = v.state === 'pruned';
      const tone = pruned ? red : (v.approved_cut ? amber : (v.food_usd > 0 ? green : blue));
      const width = pruned ? 1.5 : Math.max(2.5, Math.min(9, 2 + Math.max(0, score) * 0.12));
      const cpX = w * 0.48;
      const cpY = (cy + ty) * 0.5 + (idx % 2 === 0 ? -16 : 16);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo(cpX, cpY, endX, ty);
      ctx.strokeStyle = tone;
      ctx.lineWidth = width;
      ctx.globalAlpha = pruned ? 0.45 : (v.id === selectedSmpId ? 0.95 : 0.62);
      if (pruned) ctx.setLineDash([6, 6]);
      ctx.stroke();
      ctx.restore();

      if (!pruned && !state.motionPaused) {
        const speed = 0.25 + Math.min(1.2, Math.max(0, score) * 0.02);
        const u = (t * speed + idx * 0.23) % 1;
        const inv = 1 - u;
        const px = inv * inv * cx + 2 * inv * u * cpX + u * u * endX;
        const py = inv * inv * cy + 2 * inv * u * cpY + u * u * ty;
        ctx.beginPath();
        ctx.arc(px, py, 4, 0, Math.PI * 2);
        ctx.fillStyle = tone;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(endX, ty, pruned ? 5 : 8, 0, Math.PI * 2);
      ctx.fillStyle = tone;
      ctx.globalAlpha = pruned ? 0.5 : 0.9;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = ink;
      ctx.font = '700 11px ui-monospace, Menlo, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(v.id, endX + 14, ty - 6);
      ctx.fillStyle = tone;
      ctx.font = '600 10px ui-monospace, Menlo, monospace';
      ctx.fillText(pruned ? 'PRUNED' : (score >= 0 ? `+${score.toFixed(1)}` : score.toFixed(1)), endX + 14, ty + 8);
    });

    // Root hub
    ctx.beginPath();
    ctx.arc(cx, cy, 24, 0, Math.PI * 2);
    ctx.fillStyle = color('--surface');
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = blue;
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.font = '700 10px ui-monospace, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SMP', cx, cy);
  }

  function startSmpLoop() {
    cancelAnimationFrame(smpRafId);
    if (smpSkipped) return;
    const tick = (ts) => {
      if (state.motionPaused || document.hidden || smpSkipped || state.channel !== 'smp-lab') {
        smpRafId = 0;
        return;
      }
      drawSmpCanvas(ts);
      smpRafId = requestAnimationFrame(tick);
    };
    smpRafId = requestAnimationFrame(tick);
  }

  function renderSmpLab() {
    const chips = $('smpVeinChips');
    const pulseList = $('smpPulseList');
    if (!chips || !pulseList) return;
    const cur = currentSmpVein();
    chips.innerHTML = smpVeins.map((v) => `
      <button type="button" class="orb-chip ${v.id === cur.id ? 'active' : ''}" data-smp-vein="${esc(v.id)}">${esc(v.id)}</button>
    `).join('');

    const ranked = [...smpVeins].sort((a, b) => scoreSmpVein(b) - scoreSmpVein(a));
    const maxScore = Math.max(20, ...ranked.filter((v) => v.state !== 'pruned').map((v) => Math.max(0, scoreSmpVein(v))));
    const topCut = ranked.find((v) => v.state !== 'pruned' && v.approved_cut);
    $('smpTopCut').textContent = topCut ? `Top Cut: ${topCut.id}` : 'Top Cut: none';
    $('smpStateBadge').textContent = cur.state === 'pruned' ? 'pruned (2 strikes)' : `${cur.state} · ${cur.strikes} str`;

    pulseList.innerHTML = ranked.map((v) => {
      const sc = scoreSmpVein(v);
      const pruned = v.state === 'pruned';
      const pct = pruned ? 100 : Math.max(4, Math.min(100, Math.round((Math.max(0, sc) / maxScore) * 100)));
      const tone = pruned ? 'tone-pruned' : (v.approved_cut ? 'tone-cut' : (v.food_usd > 0 ? 'tone-food' : ''));
      return `
        <div class="smp-pulse-row ${v.id === cur.id ? 'is-selected' : ''} ${pruned ? 'is-pruned' : ''}">
          <span>${esc(v.id)}</span>
          <div class="smp-bar-track"><i class="smp-bar-fill ${tone}" style="inline-size: ${pct}%"></i></div>
          <span class="smp-score">${pruned ? 'PRUNED' : (sc >= 0 ? `+${sc.toFixed(1)}` : sc.toFixed(1))}</span>
        </div>
      `;
    }).join('');

    const food = $('smpFood');
    const scent = $('smpScent');
    const elapsed = $('smpElapsed');
    food.value = String(cur.food_usd);
    scent.value = String(cur.scent_count);
    elapsed.value = String(cur.elapsed_hours);
    $('smpCutToggle').checked = Boolean(cur.approved_cut);
    $('smpFoodOut').textContent = `$${cur.food_usd}`;
    $('smpScentOut').textContent = String(cur.scent_count);
    $('smpElapsedOut').textContent = `${cur.elapsed_hours}h / ${cur.window_hours}h`;
    syncSliderCss(food, `$${cur.food_usd} Food`);
    syncSliderCss(scent, `${cur.scent_count} human Scent`);
    syncSliderCss(elapsed, `${cur.elapsed_hours} hours elapsed`);
    drawSmpCanvas(performance.now());
  }

  $('smpVeinChips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-smp-vein]');
    if (!btn) return;
    selectedSmpId = btn.dataset.smpVein;
    renderSmpLab();
  });

  ['smpFood', 'smpScent', 'smpElapsed'].forEach((id) => {
    $(id)?.addEventListener('input', (e) => {
      const cur = currentSmpVein();
      const val = Number(e.target.value);
      if (id === 'smpFood') cur.food_usd = val;
      if (id === 'smpScent') cur.scent_count = val;
      if (id === 'smpElapsed') cur.elapsed_hours = val;
      if (cur.state === 'pruned' && (cur.food_usd > 0 || cur.scent_count > 0)) {
        cur.state = cur.approved_cut ? 'cut' : 'active';
        cur.strikes = 0;
      }
      renderSmpLab();
    });
  });

  $('smpCutToggle')?.addEventListener('change', (e) => {
    const cur = currentSmpVein();
    cur.approved_cut = Boolean(e.target.checked);
    if (cur.state !== 'pruned') cur.state = cur.approved_cut ? 'cut' : 'active';
    renderSmpLab();
  });

  $('smpCheckBtn')?.addEventListener('click', () => {
    const events = [];
    for (const v of smpVeins) {
      if (v.state === 'pruned') continue;
      if (v.food_usd > 0 || v.scent_count > 0) {
        if (v.strikes > 0) {
          v.strikes = 0;
          events.push(`${v.id}: strikes reset`);
        }
      } else if (v.elapsed_hours >= v.window_hours) {
        v.strikes += 1;
        if (v.strikes >= 2) {
          v.state = 'pruned';
          events.push(`${v.id}: PRUNED (2 strikes)`);
        } else {
          events.push(`${v.id}: +1 strike (${v.strikes}/2)`);
        }
      }
    }
    const log = $('smpStatusLog');
    if (events.length) {
      log.textContent = 'Window check: ' + events.join(' · ');
      log.className = 'soil-result ok';
    } else {
      log.textContent = 'Window check: all veins healthy or within window.';
      log.className = 'soil-result';
    }
    renderSmpLab();
  });

  $('smpResetBtn')?.addEventListener('click', () => {
    smpVeins = DEFAULT_SMP_VEINS();
    selectedSmpId = 'cut-link';
    const log = $('smpStatusLog');
    log.textContent = 'Reset to default python3 smp.py demo sample.';
    log.className = 'soil-result';
    renderSmpLab();
  });

  document.querySelectorAll('[data-smp-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      smpVeins = DEFAULT_SMP_VEINS();
      const preset = btn.dataset.smpPreset;
      if (preset === 'cut') {
        selectedSmpId = 'cut-link';
        $('smpStatusLog').textContent = 'Preset: Approved Cut gets +14.0 boost to heal broken revenue veins first.';
      } else if (preset === 'food') {
        selectedSmpId = 'food-kit';
        currentSmpVein().food_usd = 240;
        $('smpStatusLog').textContent = 'Preset: Verified Food ($240) pulls maximum flow straight to the winning vein.';
      } else if (preset === 'prune') {
        selectedSmpId = 'burn-idle';
        $('smpCheckBtn').click();
        return;
      }
      renderSmpLab();
    });
  });

  renderSmpLab();
  syncMotionUI();

  /* ---------- 04 Soil Lab sandbox ---------- */
  function renderSoil() {
    const q = $('soilQuery').value.trim().toLowerCase();
    const kind = $('soilKindFilter').value;
    const terms = q.split(/\s+/).filter(Boolean);
    let rows = state.soilMemories.filter((m) => kind === 'all' || m.kind === kind);
    if (terms.length) {
      rows = rows.map((m) => {
        let score = 0;
        for (const t of terms) {
          if (m.key.toLowerCase().includes(t)) score += 3;
          if (m.text.toLowerCase().includes(t)) score += 1.5;
          if (m.quote.toLowerCase().includes(t)) score += 0.8;
        }
        return { ...m, score };
      }).filter((m) => m.score > 0).sort((a, b) => b.score - a.score);
    }
    $('soilList').innerHTML = rows.length ? rows.map((m) => `
      <div class="soil-item">
        <div class="soil-key">${esc(m.key)}</div>
        <div class="soil-text">${esc(m.text)}</div>
        <div class="soil-tags">
          <span>${esc(m.kind)}</span>
          <span>${esc(m.evidence)}</span>
          <span>rev ${esc(m.rev)}</span>
          <span>${esc(m.quote)}</span>
        </div>
      </div>
    `).join('') : '<div class="soil-item"><div class="soil-text">No matching sample records.</div></div>';
    const isReader = state.soilRole === 'reader';
    $('soilCapText').textContent = isReader ? '0 / 0 saves (reader)' : `${state.soilSavesUsed} / 200 saves`;
    $('soilCapBar').style.width = isReader ? '0%' : `${Math.min(100, Math.round((state.soilSavesUsed / 200) * 100))}%`;
    $('soilRoleBadge').textContent = isReader ? 'Read-only seat' : 'Write enabled';
  }

  $('soilQuery').addEventListener('input', renderSoil);
  $('soilKindFilter').addEventListener('change', renderSoil);
  document.querySelectorAll('[data-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.soilRole = btn.dataset.role;
      document.querySelectorAll('[data-role]').forEach((b) => b.classList.toggle('active', b === btn));
      renderSoil();
    });
  });

  function setSoilResult(msg, ok) {
    const el = $('soilResult');
    el.textContent = msg;
    el.className = 'soil-result ' + (ok ? 'ok' : 'err');
  }

  $('soilForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.soilRole === 'reader') {
      return setSoilResult('403 no_access: Reader seats cannot call save_memory.', false);
    }
    const key = $('memKey').value.trim().toLowerCase();
    const kind = $('memKind').value;
    const text = $('memText').value.trim();
    if (!key || !text) {
      return setSoilResult('400 bad_memory: Provide both a key and text.', false);
    }
    if (SECRET_RE.test(key) || SECRET_RE.test(text)) {
      return setSoilResult('400 bad_memory: Secret pattern detected. Keep secrets out of Soil.', false);
    }
    const existing = state.soilMemories.find((m) => m.key === key);
    if (existing) {
      existing.text = text;
      existing.kind = kind;
      existing.rev += 1;
    } else {
      state.soilMemories.unshift({
        id: state.soilMemories.length + 1,
        key, kind, evidence: 'result', rev: 1, text, quote: 'Source: browser sandbox',
      });
    }
    state.soilSavesUsed += 1;
    setSoilResult(`200 saved: ${key} (rev ${existing ? existing.rev : 1}).`, true);
    renderSoil();
  });

  $('soilSecretBtn').addEventListener('click', () => {
    $('memKey').value = 'api.leak';
    $('memText').value = 'token = sk_test_1234567890abcdef';
    $('soilForm').dispatchEvent(new Event('submit', { cancelable: true }));
  });

  renderSoil();

  /* ---------- 05 Open Source tabs & cards ---------- */
  function repoCardHtml(r) {
    return `
      <article class="repo-card">
        <img class="repo-thumb" src="${esc(r.media)}" alt="${esc(r.alt)}" width="600" height="338" loading="lazy">
        <div class="repo-top">
          <span class="repo-name">${esc(r.name)}</span>
          <span class="chip">${esc(r.tag)}</span>
        </div>
        <p>${esc(r.desc)}</p>
        <div class="repo-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-inspect="${esc(r.name)}">Inspect</button>
          <a class="btn btn-ghost btn-sm" href="${esc(r.url)}" target="_blank" rel="noopener">GitHub</a>
        </div>
      </article>
    `;
  }

  $('repoGridAll').innerHTML = REPOS.map(repoCardHtml).join('');
  $('repoGridInfra').innerHTML = REPOS.filter((r) => r.cat === 'infra').map(repoCardHtml).join('');
  $('repoGridDesktop').innerHTML = REPOS.filter((r) => r.cat === 'desktop').map(repoCardHtml).join('');
  $('repoGridCli').innerHTML = REPOS.filter((r) => r.cat === 'cli').map(repoCardHtml).join('');

  const ossTabs = Array.from(document.querySelectorAll('#open-source [role="tab"]'));
  const ossPanels = Array.from(document.querySelectorAll('#open-source [role="tabpanel"]'));

  function selectOssTab(targetTab) {
    for (const tab of ossTabs) {
      const selected = tab === targetTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    }
    for (const panel of ossPanels) {
      const match = panel.getAttribute('aria-labelledby') === targetTab.id;
      if (match) {
        panel.removeAttribute('hidden');
        panel.tabIndex = 0;
      } else {
        panel.hidden = 'until-found';
        panel.removeAttribute('tabindex');
      }
    }
  }

  ossTabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectOssTab(tab));
    tab.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = ossTabs[(i + 1) % ossTabs.length];
        selectOssTab(next);
        next.focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev = ossTabs[(i - 1 + ossTabs.length) % ossTabs.length];
        selectOssTab(prev);
        prev.focus();
      }
    });
  });

  ossPanels.forEach((panel) => {
    panel.addEventListener('beforematch', () => {
      const tab = $(panel.getAttribute('aria-labelledby'));
      if (tab) selectOssTab(tab);
    });
  });

  /* ---------- 05 Process rail ---------- */
  const procStops = Array.from(document.querySelectorAll('.proc-stop'));
  function selectProcStep(idx) {
    const step = PROCESS_STEPS[idx];
    if (!step) return;
    procStops.forEach((b, i) => {
      b.setAttribute('aria-selected', String(i === idx));
      b.tabIndex = i === idx ? 0 : -1;
    });
    $('procCounter').textContent = `Step 0${idx + 1} / 05`;
    $('procFill').style.inlineSize = `${(idx / (PROCESS_STEPS.length - 1)) * 100}%`;
    $('procKicker').textContent = step.kicker;
    $('procTitle').textContent = step.title;
    $('procCopy').textContent = step.copy;
    $('procMetrics').innerHTML = step.metrics.map(([v, l]) => `<div class="metric-box"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
  }
  procStops.forEach((btn, i) => {
    btn.addEventListener('click', () => selectProcStep(i));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        const n = (i + 1) % procStops.length;
        selectProcStep(n);
        procStops[n].focus();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const p = (i - 1 + procStops.length) % procStops.length;
        selectProcStep(p);
        procStops[p].focus();
      }
    });
  });
  selectProcStep(0);

  /* ---------- Native dialogs (closedby fallback + returnValue reset) ---------- */
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e, dlg) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dlg) => {
      let pressedOutside = false;
      dlg.addEventListener('pointerdown', (e) => { pressedOutside = outside(e, dlg); });
      dlg.addEventListener('pointerup', (e) => { if (pressedOutside && outside(e, dlg)) dlg.close(); });
    });
  }

  document.querySelectorAll('dialog').forEach((dlg) => {
    dlg.addEventListener('close', () => { dlg.returnValue = ''; });
  });

  const repoDialog = $('repoDialog');
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-inspect]');
    if (!btn) return;
    const repo = REPOS.find((r) => r.name === btn.dataset.inspect);
    if (!repo) return;
    $('repoDialogTitle').textContent = repo.name;
    const dImg = $('repoDialogImg');
    if (dImg) {
      dImg.src = repo.media;
      dImg.alt = repo.alt;
    }
    $('repoDialogDesc').textContent = repo.desc;
    $('repoDialogMeta').innerHTML = `<span class="chip">${esc(repo.tag)}</span><span class="chip chip-ok">Public</span>`;
    $('repoDialogClone').textContent = repo.clone;
    $('repoDialogPoints').innerHTML = repo.points.map((p) => `<li>${esc(p)}</li>`).join('');
    $('repoDialogLink').href = repo.url;
    repoDialog.showModal();
  });

  // Fallback for browsers lacking declarative command="show-modal"
  if (!('commandForElement' in HTMLButtonElement.prototype)) {
    document.querySelectorAll('[command="show-modal"][commandfor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dlg = $(btn.getAttribute('commandfor'));
        if (dlg && typeof dlg.showModal === 'function') dlg.showModal();
      });
    });
  }

  /* ---------- Command terminal ---------- */
  const termOut = $('termOutput');
  function logTerm(text, isCmd = false) {
    const div = document.createElement('div');
    div.className = 'term-line';
    div.innerHTML = isCmd ? `<b>$ ${esc(text)}</b>` : text;
    termOut.appendChild(div);
    termOut.scrollTop = termOut.scrollHeight;
  }

  $('termForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = $('termInput').value.trim();
    $('termInput').value = '';
    if (!raw) return;
    logTerm(raw, true);
    const [cmd, arg] = raw.toLowerCase().split(/\s+/);
    if (cmd === 'help') {
      logTerm('Commands: <b>whoami</b>, <b>repos</b>, <b>smp</b>, <b>soil</b>, <b>desk</b>, <b>theme</b>, <b>go &lt;channel&gt;</b>, <b>clear</b>');
    } else if (cmd === 'whoami') {
      logTerm('Heathrow Andrews · Portland, Oregon · Local-first AI systems builder.');
    } else if (cmd === 'repos') {
      logTerm(REPOS.map((r) => `${r.name}: ${r.url}`).join('\n'));
    } else if (cmd === 'smp') {
      logTerm('Slime Mold Protocol (SMP): chemotaxis steering for agent teams (Food, Scent, Cut, Burn). Run: python3 smp.py demo');
    } else if (cmd === 'soil') {
      logTerm('Soil: MIT-licensed local SQLite MCP memory server. Run: python3 soil.py demo');
    } else if (cmd === 'desk') {
      logTerm("Owner's Desk: Local XP-style desktop and approval inbox. Run: python3 desk.py --demo");
    } else if (cmd === 'theme') {
      const cur = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      setTheme(cur === 'dark' ? 'light' : 'dark');
      logTerm(`Theme switched to ${cur === 'dark' ? 'light' : 'dark'}.`);
    } else if (cmd === 'go') {
      const target = CHANNELS.find((c) => c.id === arg);
      if (target) {
        $('terminalDialog').close();
        goToChannel(target.id, true);
      } else {
        logTerm('Channels: signal, ecosystem, smp-lab, soil-lab, open-source, process, connect');
      }
    } else if (cmd === 'clear') {
      termOut.innerHTML = '';
    } else {
      logTerm(`Unknown command: ${esc(cmd)}. Type <b>help</b>.`);
    }
  });

  /* ---------- Copy buttons ---------- */
  async function copyText(text, btn) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    const prev = btn.textContent;
    btn.textContent = 'Copied';
    setTimeout(() => { btn.textContent = prev; }, 1200);
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy-target]');
    if (btn) {
      const target = $(btn.dataset.copyTarget);
      if (target) copyText(target.textContent.trim(), btn);
      return;
    }
    const direct = e.target.closest('[data-copy]');
    if (direct) copyText(direct.dataset.copy, direct);
  });

  // Last, so a direct link to a lab finds each part ready.
  const initialHash = window.location.hash.replace('#', '');
  if (CHANNELS.some((c) => c.id === initialHash)) {
    applyChannel(initialHash);
  }
})();
