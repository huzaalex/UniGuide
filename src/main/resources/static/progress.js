window.UniGuideProgress = (function () {
  const KEY = 'uniguide_progress_v1';
  const TOTALURI = { upb: 1050, ase: 420, ub: 468, ubb: 1872, bac: 526, grila: 365 };

  function citeste() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      return {
        upb: Array.isArray(raw.upb) ? raw.upb : [],
        ase: Array.isArray(raw.ase) ? raw.ase : [],
        ub: Array.isArray(raw.ub) ? raw.ub : [],
        ubb: Array.isArray(raw.ubb) ? raw.ubb : [],
        bac: Array.isArray(raw.bac) ? raw.bac : [],
        grila: Array.isArray(raw.grila) ? raw.grila : [],
        listaMea: Array.isArray(raw.listaMea) ? raw.listaMea : [],
        marcate: Array.isArray(raw.marcate) ? raw.marcate : [],
      };
    } catch {
      return { upb: [], ase: [], ub: [], ubb: [], bac: [], grila: [], listaMea: [], marcate: [] };
    }
  }

  function salveaza(data) {
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  function marcheazaRezolvata(categorie, idUnic) {
    const data = citeste();
    if (!data[categorie]) data[categorie] = [];
    if (!data[categorie].includes(idUnic)) {
      data[categorie].push(idUnic);
      salveaza(data);
    }
    randeaza();
  }

  function reseteaza() {
    localStorage.removeItem(KEY);
    randeaza();
  }

  function randeaza() {
    const data = citeste();
    let totalRezolvate = 0;
    let totalDisponibile = 0;

    Object.keys(TOTALURI).forEach((cat) => {
      const rezolvate = Math.min(TOTALURI[cat], (data[cat] || []).length);
      const total = TOTALURI[cat];
      const pct = Math.round((rezolvate / total) * 100);
      totalRezolvate += rezolvate;
      totalDisponibile += total;

      const card = document.querySelector(`[data-cat="${cat}"]`);
      if (card) {
        const cntEl = card.querySelector('.count-text');
        const pctEl = card.querySelector('.pct-badge');
        const barEl = card.querySelector('.progress-fill');
        if (cntEl) cntEl.textContent = `${rezolvate} / ${total} rezolvate`;
        if (pctEl) pctEl.textContent = `${pct}%`;
        if (barEl) barEl.style.width = `${pct}%`;
      }
    });

    const totalEl = document.getElementById('total-rezolvate');
    if (totalEl) totalEl.textContent = `${totalRezolvate} / ${totalDisponibile}`;

    const listaEl = document.getElementById('count-lista-mea');
    if (listaEl) listaEl.textContent = `${data.listaMea.length} în listă`;

    const marcateEl = document.getElementById('count-marcate');
    if (marcateEl) marcateEl.textContent = `${data.marcate.length} marcate`;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', randeaza);
  } else {
    randeaza();
  }
  window.addEventListener('pageshow', randeaza);
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) randeaza();
  });

  return { marcheazaRezolvata, reseteaza, randeaza, citeste };
})();