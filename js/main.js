/* ══════════════════════════════════════════════════════════════
   PERSONAL ARCHIVE — PERSONNEL TERMINAL  交互脚本
   ══════════════════════════════════════════════════════════════ */

/* ── 【填写】首屏轮播头衔,改这里 ─────────────────────────── */
const ROLES = [
  'GAME PLANNER / ゲームプランナー志望',
  'SYSTEM DESIGN / システム設計・仕様策定',
  'WORLD & STORY / 世界観と物語づくり',
];

/* ── 【可改】接入流程文本,行可增删;cls 可选 l-ok / l-warn / l-dim / l-hi ── */
const BOOT_LINES = [
  { text: 'PERSONAL ARCHIVE — PERSONNEL FILE TERMINAL',             cls: 'l-hi'   },
  { text: '> CONNECTING TO ARCHIVE NET ............ [    OK    ]', cls: ''       },
  { text: '> IDENTITY VERIFICATION .............. [    OK    ]', cls: ''       },
  { text: '> AUTHORIZATION SCAN ................. [ GRANTED  ]', cls: 'l-ok'   },
  { text: '> RETRIEVING PERSONNEL FILE .......... [    OK    ]', cls: ''       },
  { text: '> DECRYPTING FILE RL-0001 ............ [    OK    ]', cls: 'l-ok'   },
  { text: '> RENDERING INTERFACE ................ [   ..     ]', cls: 'l-dim'  },
];

const BOOT_TOTAL_MS = 2800; // 开机总时长(毫秒)

/* ════════════════════════════════════════
   0. 全局守卫(勿删):没有开机画面时直接就绪,
      否则姓名逐字/档案卡入场永远不会触发
   ════════════════════════════════════════ */
if (!document.getElementById('boot-screen')) {
  document.body.classList.remove('booting');
  document.body.classList.add('ready');
}

/* ════════════════════════════════════════
   1. 开机画面
   ════════════════════════════════════════ */
(function boot() {
  const screen   = document.getElementById('boot-screen');
  const linesEl  = document.getElementById('boot-lines');
  const barEl    = document.getElementById('boot-bar');
  const numEl    = document.getElementById('boot-num');
  const statusEl = document.getElementById('boot-status');
  if (!screen) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let finished = false;
  const timers = [];

  function finish() {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    screen.classList.add('done');
    document.body.classList.remove('booting');
    document.body.classList.add('ready');
    document.dispatchEvent(new Event('rhine:ready'));
    setTimeout(() => screen.remove(), 900);
  }

  if (reduce) { finish(); return; }

  // 逐行打印
  BOOT_LINES.forEach((line, i) => {
    timers.push(setTimeout(() => {
      const div = document.createElement('div');
      div.className = line.cls;
      div.textContent = line.text;
      linesEl.appendChild(div);
    }, 220 + i * 260));
  });

  // 进度条
  const t0 = performance.now();
  (function tick(now) {
    if (finished) return;
    const p = Math.min(1, (now - t0) / BOOT_TOTAL_MS);
    // 非线性一点,更像加载
    const eased = p < .8 ? p * .9 : .72 + (p - .8) * 1.4;
    const pct = Math.min(100, Math.round(eased * 100));
    barEl.style.width = pct + '%';
    numEl.textContent = String(pct).padStart(3, '0') + '%';
    if (p < 1) requestAnimationFrame(tick); else grant();
  })(t0);

  function grant() {
    statusEl.textContent = 'ACCESS GRANTED — WELCOME';
    statusEl.classList.add('granted');
    barEl.style.width = '100%';
    numEl.textContent = '100%';
    timers.push(setTimeout(finish, 550));
  }

  screen.addEventListener('click', finish);
  document.addEventListener('keydown', finish);
})();

/* ════════════════════════════════════════
   2. 顶部时钟 + 页脚年份
   ════════════════════════════════════════ */
(function clock() {
  const el = document.getElementById('clock');
  const yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
  if (!el) return;
  const pad = n => String(n).padStart(2, '0');
  (function update() {
    const d = new Date();
    el.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
    setTimeout(update, 1000 - d.getMilliseconds() + 20);
  })();
})();

/* ════════════════════════════════════════
   3. HUD:右侧伪 HEX 数据流 + 底部滚动进度
   ════════════════════════════════════════ */
(function hud() {
  const hexEl  = document.getElementById('hud-hex');
  const syncEl = document.getElementById('hud-sync');
  const HEX = '0123456789ABCDEF';
  const rand = n => Array.from({ length: n }, () => HEX[Math.random() * 16 | 0]).join('');

  if (hexEl) setInterval(() => {
    hexEl.textContent = Array.from({ length: 8 }, () => rand(2)).join(' ');
  }, 900);

  if (syncEl) addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.round(scrollY / max * 100) : 0;
    syncEl.textContent = 'DATA SYNC ' + String(p).padStart(3, '0') + '%';
  }, { passive: true });
})();

/* ════════════════════════════════════════
   4. 滚动显现动画 + 导航高亮
   ════════════════════════════════════════ */
(function reveal() {
  // 等开机画面结束再开始观察,避免入场动画在遮罩下提前放完
  function start() {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }
  if (document.getElementById('boot-screen')) {
    document.addEventListener('rhine:ready', start, { once: true });
  } else {
    start();
  }

  // 导航当前区块高亮
  const links = [...document.querySelectorAll('.nav a')];
  const map = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io2 = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.remove('active'));
      map.get(e.target.id)?.classList.add('active');
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  ['profile', 'projects', 'skills', 'contact'].forEach(id => {
    const s = document.getElementById(id);
    if (s) io2.observe(s);
  });
})();

/* ════════════════════════════════════════
   5. 技能条:进入视口后填充 + 数字滚动
   ════════════════════════════════════════ */
(function skills() {
  const bars = document.querySelectorAll('.skill');
  if (!bars.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const val  = +e.target.dataset.val || 0;
      const bar  = e.target.querySelector('.skill-bar i');
      const pct  = e.target.querySelector('.skill-pct');
      bar.style.width = val + '%';
      const t0 = performance.now();
      (function count(now) {
        const p = Math.min(1, (now - t0) / 1100);
        pct.textContent = Math.round(val * p) + '%';
        if (p < 1) requestAnimationFrame(count);
      })(t0);
    });
  }, { threshold: .5 });
  bars.forEach(b => io.observe(b));
})();

/* ════════════════════════════════════════
   6. 首屏头衔打字轮播
   ════════════════════════════════════════ */
(function typer() {
  const el = document.getElementById('typed-role');
  if (!el || !ROLES.length) return;
  let idx = 0, pos = 0, deleting = false;

  (function step() {
    const word = ROLES[idx];
    pos += deleting ? -1 : 1;
    el.textContent = word.slice(0, pos);
    let wait = deleting ? 40 : 85;
    if (!deleting && pos === word.length) { wait = 1800; deleting = true; }
    else if (deleting && pos === 0)      { deleting = false; idx = (idx + 1) % ROLES.length; wait = 350; }
    setTimeout(step, wait);
  })();
})();

/* ════════════════════════════════════════
   7. 首屏准星视差(跟随鼠标轻微移动)
   ════════════════════════════════════════ */
(function parallax() {
  const cross = document.getElementById('hero-cross');
  const hero  = document.getElementById('hero');
  const card  = document.getElementById('idcard');
  const inner = card?.querySelector('.idcard-inner');
  if (!hero || matchMedia('(pointer: coarse)').matches) return;
  hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width  - .5;
    const y = (e.clientY - r.top)  / r.height - .5;
    if (cross) cross.style.transform = `translate(${x * 60}px, ${y * 60}px)`;
    // 档案卡随鼠标轻微翻转(±7°)
    if (inner) inner.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
  });
  hero.addEventListener('mouseleave', () => {
    if (inner) inner.style.transform = '';
  });
})();

/* ════════════════════════════════════════
   8. 档案阵列:待机微起伏 + 周期传播波
      (原片 27–39 秒的波浪扫过效果)
   ════════════════════════════════════════ */
(function arraywave() {
  const plane = document.getElementById('array-plane');
  const hero  = document.getElementById('hero');
  if (!plane) return;

  /* 【可改】阵列参数:列数 / 行数 / 格子间距 / 卡片尺寸 */
  const COLS = 12, ROWS = 5;
  const GAPX = 96, GAPY = 74, TW = 84, TH = 52;
  plane.style.width  = COLS * GAPX + 'px';
  plane.style.height = ROWS * GAPY + 'px';

  const tiles = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const el = document.createElement('i');
      el.className = 'tile';
      el.style.width  = TW + 'px';
      el.style.height = TH + 'px';
      el.style.left = (c * GAPX + (GAPX - TW) / 2) + 'px';
      el.style.top  = (r * GAPY + (GAPY - TH) / 2) + 'px';
      plane.appendChild(el);
      tiles.push({ el, c, r });
    }
  }
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  /* 【可改】传播波节奏:周期 / 扫过时长 / 波幅 */
  const PERIOD = 6800;   // 每多少毫秒一波
  const SWEEP  = 2600;   // 波从左到右扫过用时
  const LIFT   = 30;     // 波峰抬升高度(px,平面内)

  let heroVisible = true;
  if (hero) {
    new IntersectionObserver(e => { heroVisible = e[0].isIntersecting; }).observe(hero);
  }

  const t0 = performance.now();
  (function frame(now) {
    requestAnimationFrame(frame);
    if (!heroVisible) return;
    const t = (now - t0) / 1000;
    // 波前列位置:扫过阶段在 0..COLS 区间,其余时间远离场外
    const ph = (now - t0) % PERIOD;
    const front = ph < SWEEP ? (ph / SWEEP) * (COLS + 5) - 2.5 : -999;

    for (let i = 0; i < tiles.length; i++) {
      const { el, c, r } = tiles[i];
      // 待机微起伏(各列相位错开)
      const idle = Math.sin(t * 1.3 + c * 0.55 + r * 0.9) * 3;
      // 传播波:高斯波包,行越远略微延迟衰减
      const d = Math.abs(c - front) + r * 0.4;
      const lift = LIFT * Math.exp(-(d * d) / 2.4);
      el.style.setProperty('--z', (idle + lift).toFixed(2));
      el.style.setProperty('--l', Math.min(1, lift / (LIFT * .85)).toFixed(3));
    }
  })(t0);
})();

/* ════════════════════════════════════════
   9. 姓名逐字入场:把中文名拆成单字 span
   ════════════════════════════════════════ */
(function splitname() {
  const el = document.getElementById('hero-name-cn');
  if (!el) return;
  const text = el.textContent;
  el.textContent = '';
  [...text].forEach((ch, i) => {
    if (!ch.trim()) { el.appendChild(document.createTextNode(ch)); return; }
    const s = document.createElement('span');
    s.className = 'ltr';
    s.style.setProperty('--i', i);
    s.textContent = ch;
    el.appendChild(s);
  });
})();
