(function () {
  const POOL = [
    // 10 Java
    { t: 'public static void main(String[] args)', d: '#E3A438', l: '#B4690E' },
    { t: 'List<Integer> dp = new ArrayList<>();', d: '#E3A438', l: '#B4690E' },
    { t: '@RestController @RequestMapping("/api")', d: '#D7BA7D', l: '#9A6700' },
    { t: 'Map<String, Integer> map = new HashMap<>();', d: '#E3A438', l: '#B4690E' },
    { t: 'Optional<User> u = repo.findById(id);', d: '#D7BA7D', l: '#9A6700' },
    { t: 'System.out.println("UniGuide Ready");', d: '#E3A438', l: '#B4690E' },
    { t: 'ResponseEntity.ok(Map.of("ok", true));', d: '#D7BA7D', l: '#9A6700' },
    { t: 'stream().filter(x -> x % 2 == 0).count();', d: '#E3A438', l: '#B4690E' },
    { t: 'Queue<Node> q = new ArrayDeque<>();', d: '#D7BA7D', l: '#9A6700' },
    { t: 'try (var sc = new Scanner(System.in))', d: '#E3A438', l: '#B4690E' },

    // 10 C++
    { t: 'vector<int> adj[100005];', d: '#569CD6', l: '#0550AE' },
    { t: 'sort(v.begin(), v.end());', d: '#9CDCFE', l: '#0969DA' },
    { t: 'while (!q.empty()) { bfs(); }', d: '#569CD6', l: '#0550AE' },
    { t: 'long long ans = (a * b) % MOD;', d: '#9CDCFE', l: '#0969DA' },
    { t: 'dp[i] = max(dp[i-1], dp[i-2] + v[i]);', d: '#569CD6', l: '#0550AE' },
    { t: 'priority_queue<pair<int,int>> pq;', d: '#9CDCFE', l: '#0969DA' },
    { t: 'ios::sync_with_stdio(false);', d: '#569CD6', l: '#0550AE' },
    { t: 'int mid = l + (r - l) / 2;', d: '#9CDCFE', l: '#0969DA' },
    { t: 'for (int x : sol) cout << x;', d: '#569CD6', l: '#0550AE' },
    { t: 'if (dist[v] > dist[u] + w) relax(u, v);', d: '#9CDCFE', l: '#0969DA' },

    // 10 HTML
    { t: '<section class="grid-layout">', d: '#C586C0', l: '#8250DF' },
    { t: '<script defer src="progress.js"><\/script>', d: '#C586C0', l: '#8250DF' },
    { t: '<meta name="viewport" content="width=device-width">', d: '#C586C0', l: '#8250DF' },
    { t: '<link rel="stylesheet" href="styles.css">', d: '#C586C0', l: '#8250DF' },
    { t: '<button type="button" class="btn">', d: '#C586C0', l: '#8250DF' },
    { t: '<header class="sticky top-0">', d: '#C586C0', l: '#8250DF' },
    { t: '<canvas id="graph-view"></canvas>', d: '#C586C0', l: '#8250DF' },
    { t: '<input type="number" min="1" max="10">', d: '#C586C0', l: '#8250DF' },
    { t: '<nav aria-label="Meniu principal">', d: '#C586C0', l: '#8250DF' },
    { t: '<!DOCTYPE html><html lang="ro">', d: '#C586C0', l: '#8250DF' },

    // 10 Matematică
    { t: '∫ₐᵇ f(x) dx = F(b) − F(a)', d: '#4EC9B0', l: '#1B7F6E' },
    { t: "(f · g)' = f'·g + f·g'", d: '#4EC9B0', l: '#1B7F6E' },
    { t: '∫ eˣ dx = eˣ + C', d: '#4EC9B0', l: '#1B7F6E' },
    { t: "(ln x)' = 1 / x", d: '#4EC9B0', l: '#1B7F6E' },
    { t: '∫ dx / (x² + a²) = (1/a) arctg(x/a)', d: '#4EC9B0', l: '#1B7F6E' },
    { t: "(xⁿ)' = n · xⁿ⁻¹", d: '#4EC9B0', l: '#1B7F6E' },
    { t: '∫₀^π sin(x) dx = 2', d: '#4EC9B0', l: '#1B7F6E' },
    { t: "(sin x)' = cos x", d: '#4EC9B0', l: '#1B7F6E' },
    { t: "∫ u·v' dx = u·v − ∫ u'·v dx", d: '#4EC9B0', l: '#1B7F6E' },
    { t: 'lim(x→0) (sin x) / x = 1', d: '#4EC9B0', l: '#1B7F6E' },

    // 10 Fizică
    { t: 'F = m · a', d: '#F48771', l: '#B3432F' },
    { t: 'E = m · c²', d: '#F48771', l: '#B3432F' },
    { t: 'U = I · R', d: '#F48771', l: '#B3432F' },
    { t: 'p · V = ν · R · T', d: '#F48771', l: '#B3432F' },
    { t: 'Ec = (m · v²) / 2', d: '#F48771', l: '#B3432F' },
    { t: 'Q = m · c · ΔT', d: '#F48771', l: '#B3432F' },
    { t: 'F = G · (m₁ · m₂) / r²', d: '#F48771', l: '#B3432F' },
    { t: 'P = U · I = I² · R', d: '#F48771', l: '#B3432F' },
    { t: 'η = Q_util / Q_primit', d: '#F48771', l: '#B3432F' },
    { t: 'Φ = B · S · cos α', d: '#F48771', l: '#B3432F' }
  ];

  const COLS = 3, ROWS = 5, TOTAL_CELLS = COLS * ROWS, ACTIVE = 10;

  const style = document.createElement('style');
  style.textContent = `
    .bg-formulas-layer {
      position: fixed;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      overflow: hidden;
      user-select: none;
    }
    .home-main, .app-shell, footer { position: relative; z-index: 1; }
    @keyframes bgDriftSync {
      0%   { opacity: 0; transform: translate(0, 0) rotate(var(--r, 0deg)); }
      15%  { opacity: var(--op, 0.2); }
      85%  { opacity: var(--op, 0.2); }
      100% { opacity: 0; transform: translate(84px, 84px) rotate(var(--r, 0deg)); }
    }
    .bg-formula-item {
      position: absolute;
      font-family: 'JetBrains Mono', monospace;
      max-width: 27vw;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      animation: bgDriftSync 13.5s linear infinite;
      will-change: transform, opacity;
    }
  `;
  document.head.appendChild(style);

  function coordsPentruCelula(cellIndex) {
    const col = cellIndex % COLS;
    const row = Math.floor(cellIndex / COLS);
    return {
      left: col * 33 + 2 + Math.floor(Math.random() * 4),
      top: row * 19 + 4 + Math.floor(Math.random() * 4)
    };
  }

  function actualizeazaCulori() {
    const dark = document.body.classList.contains('dark-theme');
    document.querySelectorAll('.bg-formula-item').forEach(el => {
      el.style.color = dark ? el.dataset.dark : el.dataset.light;
      el.style.setProperty('--op', dark ? '0.2' : '0.16');
    });
  }

  function init() {
    const layer = document.createElement('div');
    layer.className = 'bg-formulas-layer';

    const celule = Array.from({ length: TOTAL_CELLS }, (_, i) => i).sort(() => Math.random() - 0.5);
    const amestec = [...POOL].sort(() => Math.random() - 0.5);
    const activeSlots = [];

    for (let i = 0; i < ACTIVE; i++) {
      const span = document.createElement('span');
      span.className = 'bg-formula-item';
      const slot = { el: span, cell: celule[i], text: '' };
      activeSlots.push(slot);

      function aplica(item, initial) {
        const { left, top } = coordsPentruCelula(slot.cell);
        slot.text = item.t;
        span.textContent = item.t;
        span.dataset.dark = item.d;
        span.dataset.light = item.l;
        span.style.left = left + '%';
        span.style.top = top + '%';
        span.style.fontSize = (12 + (i % 3)) + 'px';
        span.style.setProperty('--r', Math.round((Math.random() - 0.5) * 6) + 'deg');
        if (initial) span.style.animationDelay = (-((i * 1.35) % 13.5)) + 's';
        const dark = document.body.classList.contains('dark-theme');
        span.style.color = dark ? item.d : item.l;
        span.style.setProperty('--op', dark ? '0.2' : '0.16');
      }

      aplica(amestec[i], true);

      span.addEventListener('animationiteration', () => {
        const ocupate = new Set(activeSlots.filter(s => s !== slot).map(s => s.cell));
        const libere = Array.from({ length: TOTAL_CELLS }, (_, c) => c).filter(c => !ocupate.has(c));
        slot.cell = libere[Math.floor(Math.random() * libere.length)] ?? 0;

        const vizibile = new Set(activeSlots.map(s => s.text));
        const disponibile = POOL.filter(p => !vizibile.has(p.t));
        const urmatorul = disponibile[Math.floor(Math.random() * disponibile.length)] || POOL[Math.floor(Math.random() * POOL.length)];
        aplica(urmatorul, false);
      });

      layer.appendChild(span);
    }

    document.body.insertBefore(layer, document.body.firstChild);
    new MutationObserver(actualizeazaCulori).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();