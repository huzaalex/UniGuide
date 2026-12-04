(function () {
  // 1. Aplică starea imediat (fără să clipească sidebar-ul la schimbarea paginii)
  if (localStorage.getItem('sidebarCollapsed') === 'true') {
    document.body.classList.add('sidebar-collapsed');
  }

  // 2. CSS comun pentru bara de sus + starea colapsată
  if (!document.getElementById('uniguide-navbar-style')) {
    const style = document.createElement('style');
    style.id = 'uniguide-navbar-style';
    style.textContent = `
      .brand-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin: 6px 0 4px 6px;
      }
      .sidebar-toggle-btn {
        width: 32px;
        height: 32px;
        border-radius: 6px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: transparent;
        color: #AEB6C2;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
        transition: background .18s ease, border-color .18s ease, color .18s ease;
      }
      .sidebar-toggle-btn:hover {
        background: rgba(255, 255, 255, 0.06);
        border-color: var(--gold, #E3A438);
        color: #fff;
      }

      .top-nav-bar {
        display: none;
        position: sticky;
        top: 0;
        z-index: 920;
        height: 58px;
        padding: 0 24px;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        background: var(--ink, #1B2430);
        border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);
      }
      body.dark-theme .top-nav-bar {
        background: #181818;
        border-color: #2B2B2B;
      }
      .top-nav-bar .brand {
        font-family: 'Fraunces', serif;
        font-weight: 600;
        font-size: 19px;
        color: #fff;
        letter-spacing: .2px;
        margin: 0;
      }
      .top-nav-bar .brand span { color: var(--gold, #E3A438); }

      .top-nav-left { min-width: 140px; display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
      .top-nav-right { min-width: 140px; display: flex; justify-content: flex-end; flex-shrink: 0; }
      .top-nav-links {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: center;
        gap: 4px;
        margin: 0 auto;
        overflow-x: auto;
      }
      .top-nav-bar .nav-item {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        padding: 7px 11px;
        font-size: 13px;
        font-weight: 500;
        text-decoration: none;
        border: none;
        border-left: none;
        border-radius: 7px;
        white-space: nowrap;
        cursor: pointer;
        color: #C7CDD6;
        transition: background .18s ease, color .18s ease;
      }
      .top-nav-bar .nav-item .ic {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      .top-nav-bar .nav-item:hover { background: rgba(255, 255, 255, 0.06); color: #fff; }

      .top-nav-links .nav-item:nth-child(1) { color: rgba(227, 164, 56, 0.9); }
      .top-nav-links .nav-item:nth-child(1) .ic { color: #E3A438; }
      .top-nav-links .nav-item:nth-child(1).active { color: #F0C264; background: rgba(227, 164, 56, 0.16); font-weight: 600; }

      .top-nav-links .nav-item:nth-child(2) { color: rgba(108, 182, 245, 0.9); }
      .top-nav-links .nav-item:nth-child(2) .ic { color: #569CD6; }
      .top-nav-links .nav-item:nth-child(2).active { color: #7CC4FA; background: rgba(86, 156, 214, 0.16); font-weight: 600; }

      .top-nav-links .nav-item:nth-child(3) { color: rgba(78, 201, 176, 0.9); }
      .top-nav-links .nav-item:nth-child(3) .ic { color: #4EC9B0; }
      .top-nav-links .nav-item:nth-child(3).active { color: #6EE2CA; background: rgba(78, 201, 176, 0.16); font-weight: 600; }

      .top-nav-links .nav-item:nth-child(4) { color: rgba(197, 134, 192, 0.9); }
      .top-nav-links .nav-item:nth-child(4) .ic { color: #C586C0; }
      .top-nav-links .nav-item:nth-child(4).active { color: #DEA8DA; background: rgba(197, 134, 192, 0.16); font-weight: 600; }

      .top-nav-links .nav-item:nth-child(5) { color: rgba(220, 220, 170, 0.9); }
      .top-nav-links .nav-item:nth-child(5) .ic { color: #DCDCAA; }
      .top-nav-links .nav-item:nth-child(5).active { color: #ECECC2; background: rgba(220, 220, 170, 0.16); font-weight: 600; }

      .top-nav-bar .top-setari-btn {
        border: 1px solid rgba(255, 255, 255, 0.14);
        color: #AEB6C2;
        padding: 7px 12px;
      }
      .top-nav-bar .top-setari-btn:hover {
        border-color: rgba(227, 164, 56, 0.5);
        color: #fff;
      }

      body.sidebar-collapsed .sidebar { display: none !important; }
      body.sidebar-collapsed footer::before { display: none !important; }
      body.sidebar-collapsed .top-nav-bar { display: flex !important; }
      body.sidebar-collapsed .top-right-actions { top: 76px !important; }

      @media (max-width: 1024px) {
        .top-nav-left, .top-nav-right { min-width: auto; }
      }
    `;
    document.head.appendChild(style);
  }

  const ICONS = {
    open: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/></svg>',
    close: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/></svg>',
    home: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    cap: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/></svg>',
    wrench: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>',
    file: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>',
    code: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>',
    settings: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  window.aplicaSidebar = function (colapsat) {
    document.body.classList.toggle('sidebar-collapsed', colapsat);
  };

  window.comutaSidebar = function () {
    const colapsat = !document.body.classList.contains('sidebar-collapsed');
    localStorage.setItem('sidebarCollapsed', colapsat ? 'true' : 'false');
    window.aplicaSidebar(colapsat);
  };

  function deschideSetariFallback() {
    if (typeof window.deschideSetari === 'function' && document.getElementById('settings-modal')) {
      window.deschideSetari();
      return;
    }
    const pagina = window.location.pathname.split('/').pop() || 'dashboard.html';
    window.location.href = 'dashboard.html?sectiune=setari&from=' + encodeURIComponent(pagina);
  }

  function detecteazaPaginaActiva() {
    const p = window.location.pathname.toLowerCase();
    if (p.includes('admfacultati') || p.includes('upb') || p.includes('ase') || p.includes('ubb') || p.endsWith('/ub.html')) {
      return 'admitere';
    }
    if (p.includes('convertor')) return 'convertor';
    if (p.includes('memoratoare')) return 'memoratoare';
    return 'acasa';
  }

  function initNavbar() {
    const activ = detecteazaPaginaActiva();

    // Injectează bara de sus dacă nu există deja
    if (!document.getElementById('top-nav-bar')) {
      const header = document.createElement('header');
      header.id = 'top-nav-bar';
      header.className = 'top-nav-bar';
      header.innerHTML = `
        <div class="top-nav-left">
          <button type="button" class="sidebar-toggle-btn" title="Deschide meniul lateral">${ICONS.open}</button>
          <div class="brand">Uni<span>Guide</span></div>
        </div>
        <nav class="top-nav-links">
          <a class="nav-item ${activ === 'acasa' ? 'active' : ''}" href="dashboard.html">
            <span class="ic">${ICONS.home}</span> Acasă
          </a>
          <a class="nav-item ${activ === 'admitere' ? 'active' : ''}" href="admfacultati.html">
            <span class="ic">${ICONS.cap}</span> Admitere Facultăți
          </a>
          <a class="nav-item ${activ === 'convertor' ? 'active' : ''}" href="convertor.html">
            <span class="ic">${ICONS.wrench}</span> Convertor Fișiere
          </a>
          <a class="nav-item ${activ === 'memoratoare' ? 'active' : ''}" href="memoratoare.html">
            <span class="ic">${ICONS.file}</span> Flashcards &amp; Cursuri
          </a>
          <a class="nav-item" href="dashboard.html">
            <span class="ic">${ICONS.code}</span> Compilator C++
          </a>
        </nav>
        <div class="top-nav-right">
          <a class="nav-item top-setari-btn" href="#">
            <span class="ic">${ICONS.settings}</span> Setări
          </a>
        </div>
      `;
      header.querySelector('.sidebar-toggle-btn').addEventListener('click', window.comutaSidebar);
      header.querySelector('.top-setari-btn').addEventListener('click', function (e) {
        e.preventDefault();
        deschideSetariFallback();
      });
      document.body.insertBefore(header, document.body.firstChild);
    }

    // Adaugă automat butonul de închidere lângă UniGuide în .sidebar pe paginile care nu îl au
    const sidebar = document.querySelector('.sidebar');
    if (sidebar && !sidebar.querySelector('.sidebar-toggle-btn')) {
      const brand = sidebar.querySelector('.brand');
      if (brand) {
        const row = document.createElement('div');
        row.className = 'brand-row';
        brand.style.margin = '0';
        brand.parentNode.insertBefore(row, brand);
        row.appendChild(brand);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'sidebar-toggle-btn';
        btn.title = 'Mută meniul sus';
        btn.innerHTML = ICONS.close;
        btn.addEventListener('click', window.comutaSidebar);
        row.appendChild(btn);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initNavbar);
  } else {
    initNavbar();
  }
})();