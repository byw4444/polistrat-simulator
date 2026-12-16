import './styles.css';
import BUNDLE from './data/bootstrap_malang.json';
import { solveColonelBlotto } from './engine.js';
import {
  renderWizardTab,
  derivePlatformFromAssessment,
  computeWizardResults,
} from './tab_wizard.js';
import { FRAMEWORK_GUIDES } from './sim_metadata.js';
import {
  renderExecutiveReportModal,
  buildMarkdownReport,
} from './report_generator.js';

export const DASHBOARD_APP_URL = 'https://byw4444.github.io/polistrat-malang/';

const DEFAULT_WEIGHTS = {
  spatialBeta: 2.2,
  incGap: 1.0,
  awarenessBeta: 0.65,
  issueMults: { banjir: 1.0, pangan: 1.0, pasar_parkir: 1.0, dana_rt: 1.0, umkm_kerja: 1.0 },
  contestExponent: 0.72,
  swingGolputRatio: 0.50,
  incumbentFloor: 5.0,
  pilegCoattail: 0.60,
  pilegTurnoutScale: 1.0,
  pilegRivalStrength: 1.0,
};

const savedTheme = typeof localStorage !== 'undefined' ? localStorage.getItem('polistrat_theme') : null;

const state = {
  theme: savedTheme === 'dark' ? 'dark' : 'bright',
  mode: 'pilkada',
  wizStep: 1,
  wizSubmitted: false,
  wizRole: 'cawali',
  wizPersona: 'ekonom',
  // New: Asal Domisili & Kecamatan Asal + Modal Finansial
  domicileType: 'asli_malang',
  homeDistrictId: 'lowokwaru',
  budgetPilkadaBn: 3.0,
  budgetPilegJuta: 450,
  // Promises & Strategy
  wizPromises: ['pr_banjir', 'pr_pangan', 'pr_umkm'],
  wizFlagship: 'fl_drainase',
  wizResourceStyle: 'battleground',
  wizStance: 'oposisi_data',
  platform: { banjir: 88, pangan: 84, pasar_parkir: 80, dana_rt: 78, umkm_kerja: 86 },
  awareness: 70,
  spatialBeta: DEFAULT_WEIGHTS.spatialBeta,
  incGap: DEFAULT_WEIGHTS.incGap,
  awarenessBeta: DEFAULT_WEIGHTS.awarenessBeta,
  issueMults: { ...DEFAULT_WEIGHTS.issueMults },
  showShareCard: false,
  showReportModal: false,
  reportCopied: false,
  blotto: { klojen: 14, blimbing: 26, kedungkandang: 16, sukun: 16, lowokwaru: 28 },
  oppStrat: 'incumbent_defense',
  contestExponent: DEFAULT_WEIGHTS.contestExponent,
  swingGolputRatio: DEFAULT_WEIGHTS.swingGolputRatio,
  incumbentFloor: DEFAULT_WEIGHTS.incumbentFloor,
  coalition: ['PKB', 'PDI-P'],
  dapilId: 'lowokwaru',
  pilegParty: 'PDI-P',
  pilegVoteDelta: 2500,
  pilegPersonalVotes: 4200,
  pilegCoattail: DEFAULT_WEIGHTS.pilegCoattail,
  pilegTurnoutScale: DEFAULT_WEIGHTS.pilegTurnoutScale,
  pilegRivalStrength: DEFAULT_WEIGHTS.pilegRivalStrength,
};

/**
 * 4 Comprehensive Framework Reference Boxes — Positioned at the BOTTOM of the Simulator workspace.
 */
function renderBottomFrameworkGuides() {
  return `
    <section class="framework-guide-section" aria-label="Ensiklopedia 4 Framework Ilmiah Game Theory">
      <div style="margin-bottom:14px;">
        <div class="kpi-label" style="color:var(--civic-emerald);">LANDASAN KEILMUAN &amp; METODOLOGI SIMULATOR</div>
        <h2 class="serif" style="margin:3px 0 4px;font-size:21px;color:var(--civic-navy);">
          Penjelasan Lengkap 4 Framework Game Theory yang Digunakan
        </h2>
        <p style="margin:0;font-size:12.5px;color:var(--ink-secondary);">
          Pelajari maksud, tujuan, indikator utama, dan dampak strategis dari masing-masing kerangka ilmu politik &amp; ekonomi yang menggerakkan hasil simulasi Anda di atas.
        </p>
      </div>

      <div class="framework-guide-grid">
        ${FRAMEWORK_GUIDES.map(
          (fw) => `<article class="framework-guide-card" style="--fw-accent:${fw.accent};">
            <div>
              <span class="badge badge-navy">${fw.num}</span>
              <span style="font-size:11px;color:var(--ink-muted);margin-left:6px;">${fw.authors}</span>
              <h3>${fw.title}</h3>
            </div>
            <div class="fw-meta-block"><strong>Maksud &amp; Konsep Teori:</strong> ${fw.maksud}</div>
            <div class="fw-meta-block"><strong>Tujuan &amp; Digunakan Untuk:</strong> ${fw.tujuan}</div>
            <div class="fw-meta-block"><strong>Indikator Kunci:</strong> ${fw.indikator}</div>
            <div class="fw-meta-block"><strong>Dampak Strategis:</strong> ${fw.dampak}</div>
          </article>`
        ).join('')}
      </div>
    </section>
  `;
}

function renderApp() {
  document.documentElement.setAttribute('data-theme', state.theme);
  const app = document.getElementById('app');
  const reportHtml = state.showReportModal
    ? renderExecutiveReportModal(BUNDLE, state, computeWizardResults(BUNDLE, state))
    : '';

  app.innerHTML = `
    <header class="topbar">
      <div class="topbar-inner">
        <div class="brand">
          <h1>PoliStrat Game Theory Simulator</h1>
          <span class="brand-sub">Asesmen Interaktif Pilkada &amp; Pileg · Kota Malang (Data Riil 2024–2026)</span>
        </div>
        <div class="controls-cluster">
          <a href="${DASHBOARD_APP_URL}" target="_blank" rel="noopener noreferrer" class="btn-app-shortcut" title="Buka Dashboard Intelijen Politik Utama (Peta RW/RT, LKPJ, APBD, Sosmed SNA, KOL & Debat)">
            📊 Dashboard Intelijen Politik ↗
          </a>
          <div class="segmented" role="group" aria-label="Tampilan Display">
            <button type="button" class="${state.theme === 'bright' ? 'active' : ''}" data-theme-toggle="bright" title="Mode Terang (Bright)">☀ Bright</button>
            <button type="button" class="${state.theme === 'dark' ? 'active' : ''}" data-theme-toggle="dark" title="Mode Gelap (Dark)">☾ Dark</button>
          </div>
        </div>
      </div>
    </header>

    <main class="workspace">
      ${renderWizardTab(BUNDLE, state)}

      ${renderBottomFrameworkGuides()}

      <footer style="margin-top:22px;padding:16px 20px;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-md);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="font-size:12.5px;color:var(--ink-secondary);">
          <strong>Butuh data mentah lapangan untuk memvalidasi hasil simulasi Anda?</strong>
          Jelajahi Peta 57 Kelurahan &amp; RW/RT, Audit LKPJ/APBD &amp; Pasar, Sosmed 7-Kanal/SNA, Profil KOL berlogo partai resmi, dan 6 Tema Debate Warbook di Dashboard utama.
        </div>
        <a href="${DASHBOARD_APP_URL}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="text-decoration:none;">
          Buka PoliStrat Intelligence Dashboard ↗
        </a>
      </footer>
    </main>

    ${reportHtml}
  `;

  bindEvents();
}

function bindEvents() {
  // Theme switcher
  document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.onclick = () => {
      state.theme = btn.dataset.themeToggle === 'dark' ? 'dark' : 'bright';
      try { localStorage.setItem('polistrat_theme', state.theme); } catch (_) {}
      document.documentElement.setAttribute('data-theme', state.theme);
      renderApp();
    };
  });

  // 4-Step Wizard Navigation & Choices
  document.querySelectorAll('[data-wiz-step]').forEach((btn) => {
    btn.onclick = () => {
      const n = Number(btn.dataset.wizStep);
      if (n === 4 && !state.wizSubmitted) return;
      state.wizStep = n;
      renderApp();
    };
  });
  document.querySelectorAll('[data-wiz-next]').forEach((btn) => {
    btn.onclick = () => {
      state.wizStep = Number(btn.dataset.wizNext);
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });
  document.querySelectorAll('[data-wiz-role]').forEach((btn) => {
    btn.onclick = () => {
      state.wizRole = btn.dataset.wizRole;
      const roleObj = BUNDLE.wizard_config.roles.find((r) => r.id === state.wizRole);
      if (roleObj) state.mode = roleObj.mode;
      renderApp();
    };
  });
  document.querySelectorAll('[data-wiz-persona]').forEach((btn) => {
    btn.onclick = () => { state.wizPersona = btn.dataset.wizPersona; renderApp(); };
  });

  // Step 2: Domicile ("Putra Daerah") & Home Kecamatan + Financial Capital Slider
  document.querySelectorAll('[data-domicile-type]').forEach((btn) => {
    btn.onclick = () => { state.domicileType = btn.dataset.domicileType; renderApp(); };
  });
  document.querySelectorAll('[data-home-dist]').forEach((btn) => {
    btn.onclick = () => { state.homeDistrictId = btn.dataset.homeDist; renderApp(); };
  });
  const budgetSlider = document.getElementById('budgetSlider');
  if (budgetSlider) {
    budgetSlider.oninput = (e) => {
      const val = Number(e.target.value);
      const roleObj = BUNDLE.wizard_config.roles.find((r) => r.id === state.wizRole) || BUNDLE.wizard_config.roles[0];
      if (roleObj.mode === 'pileg') state.budgetPilegJuta = val;
      else state.budgetPilkadaBn = val;
      renderApp();
    };
  }

  const wizAw = document.getElementById('wizAwSlider');
  if (wizAw) wizAw.oninput = (e) => { state.awareness = Number(e.target.value); renderApp(); };
  document.querySelectorAll('[data-wiz-promise]').forEach((btn) => {
    btn.onclick = () => {
      const id = btn.dataset.wizPromise;
      if (state.wizPromises.includes(id)) {
        if (state.wizPromises.length > 1) state.wizPromises = state.wizPromises.filter((x) => x !== id);
      } else if (state.wizPromises.length < 4) {
        state.wizPromises = [...state.wizPromises, id];
      }
      renderApp();
    };
  });
  document.querySelectorAll('[data-wiz-flagship]').forEach((btn) => {
    btn.onclick = () => { state.wizFlagship = btn.dataset.wizFlagship; renderApp(); };
  });
  document.querySelectorAll('[data-wiz-resstyle]').forEach((inp) => {
    inp.onchange = () => { state.wizResourceStyle = inp.dataset.wizResstyle; renderApp(); };
  });
  document.querySelectorAll('[data-wiz-stance]').forEach((inp) => {
    inp.onchange = () => { state.wizStance = inp.dataset.wizStance; renderApp(); };
  });

  const submitWiz = document.getElementById('submitWizardBtn');
  if (submitWiz) {
    submitWiz.onclick = () => {
      const derived = derivePlatformFromAssessment(BUNDLE, state);
      state.platform = { ...derived.plat };
      const rs = BUNDLE.wizard_config.resource_styles.find((x) => x.id === state.wizResourceStyle);
      if (rs) {
        if (rs.id === 'nash_auto') {
          const bl = solveColonelBlotto(BUNDLE.districts, rs.alloc, state.oppStrat, {
            contestExponent: state.contestExponent,
            swingGolputRatio: state.swingGolputRatio,
            incumbentFloor: state.incumbentFloor,
          });
          state.blotto = { ...bl.nashBest };
        } else {
          state.blotto = { ...rs.alloc };
        }
      }
      state.wizSubmitted = true;
      state.wizStep = 4;
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  }

  // Post-submit Simulator Tuning & Custom Weights
  document.querySelectorAll('[data-platform]').forEach((inp) => {
    inp.oninput = (e) => { state.platform[inp.dataset.platform] = Number(e.target.value); renderApp(); };
  });
  const wSp = document.getElementById('w_spatial'); if (wSp) wSp.oninput = (e) => { state.spatialBeta = Number(e.target.value); renderApp(); };
  const wRe = document.getElementById('w_retro'); if (wRe) wRe.oninput = (e) => { state.incGap = Number(e.target.value); renderApp(); };
  const wAw = document.getElementById('w_aware'); if (wAw) wAw.oninput = (e) => { state.awarenessBeta = Number(e.target.value); renderApp(); };
  const rSp = document.getElementById('resetSpatialWeightsBtn');
  if (rSp) rSp.onclick = () => {
    state.spatialBeta = DEFAULT_WEIGHTS.spatialBeta;
    state.incGap = DEFAULT_WEIGHTS.incGap;
    state.awarenessBeta = DEFAULT_WEIGHTS.awarenessBeta;
    renderApp();
  };
  const shareBtn = document.getElementById('toggleShareCardBtn');
  if (shareBtn) shareBtn.onclick = () => { state.showShareCard = !state.showShareCard; renderApp(); };

  document.querySelectorAll('[data-blotto]').forEach((inp) => {
    inp.oninput = (e) => { state.blotto[inp.dataset.blotto] = Number(e.target.value); renderApp(); };
  });
  const oppSel = document.getElementById('oppStratSelect'); if (oppSel) oppSel.onchange = (e) => { state.oppStrat = e.target.value; renderApp(); };
  const blR = document.getElementById('bl_r'); if (blR) blR.oninput = (e) => { state.contestExponent = Number(e.target.value); renderApp(); };
  const blSg = document.getElementById('bl_sg'); if (blSg) blSg.oninput = (e) => { state.swingGolputRatio = Number(e.target.value); renderApp(); };
  const blInc = document.getElementById('bl_inc'); if (blInc) blInc.oninput = (e) => { state.incumbentFloor = Number(e.target.value); renderApp(); };
  const rBl = document.getElementById('resetBlottoWeightsBtn');
  if (rBl) rBl.onclick = () => {
    state.contestExponent = DEFAULT_WEIGHTS.contestExponent;
    state.swingGolputRatio = DEFAULT_WEIGHTS.swingGolputRatio;
    state.incumbentFloor = DEFAULT_WEIGHTS.incumbentFloor;
    renderApp();
  };
  const nashBtn = document.getElementById('applyNashBtn');
  if (nashBtn) nashBtn.onclick = () => {
    const bl = solveColonelBlotto(BUNDLE.districts, state.blotto, state.oppStrat, {
      contestExponent: state.contestExponent,
      swingGolputRatio: state.swingGolputRatio,
      incumbentFloor: state.incumbentFloor,
    });
    state.blotto = { ...bl.nashBest };
    renderApp();
  };

  document.querySelectorAll('[data-coal]').forEach((btn) => {
    btn.onclick = () => {
      const p = btn.dataset.coal;
      state.coalition = state.coalition.includes(p) ? state.coalition.filter((x) => x !== p) : [...state.coalition, p];
      renderApp();
    };
  });
  const dapilSel = document.getElementById('dapilSelect'); if (dapilSel) dapilSel.onchange = (e) => { state.dapilId = e.target.value; renderApp(); };
  const pPartySel = document.getElementById('pilegPartySelect'); if (pPartySel) pPartySel.onchange = (e) => { state.pilegParty = e.target.value; renderApp(); };
  const pDelta = document.getElementById('pilegDeltaSlider'); if (pDelta) pDelta.oninput = (e) => { state.pilegVoteDelta = Number(e.target.value); renderApp(); };
  const pPers = document.getElementById('personalVotesSlider'); if (pPers) pPers.oninput = (e) => { state.pilegPersonalVotes = Number(e.target.value); renderApp(); };
  const plTurn = document.getElementById('pl_turnout'); if (plTurn) plTurn.oninput = (e) => { state.pilegTurnoutScale = Number(e.target.value); renderApp(); };
  const plRiv = document.getElementById('pl_rival'); if (plRiv) plRiv.oninput = (e) => { state.pilegRivalStrength = Number(e.target.value); renderApp(); };
  const plCoat = document.getElementById('pl_coattail'); if (plCoat) plCoat.oninput = (e) => { state.pilegCoattail = Number(e.target.value); renderApp(); };

  // =========================================================================
  // EXECUTIVE REPORT MODAL (OPEN, CLOSE, PRINT/PDF, DOWNLOAD .MD, COPY)
  // =========================================================================
  const openReport = () => {
    state.showReportModal = true;
    state.reportCopied = false;
    renderApp();
  };
  const rTop = document.getElementById('openReportBtnTop'); if (rTop) rTop.onclick = openReport;
  const rBot = document.getElementById('openReportBtnBottom'); if (rBot) rBot.onclick = openReport;

  const closeReport = () => {
    state.showReportModal = false;
    state.reportCopied = false;
    renderApp();
  };
  const cRep = document.getElementById('closeReportModalBtn'); if (cRep) cRep.onclick = closeReport;
  const repBackdrop = document.getElementById('reportModalBackdrop');
  if (repBackdrop) repBackdrop.onclick = (e) => { if (e.target === repBackdrop) closeReport(); };

  const printBtn = document.getElementById('printReportBtn');
  if (printBtn) printBtn.onclick = () => { window.print(); };

  const dlBtn = document.getElementById('downloadMdReportBtn');
  if (dlBtn) {
    dlBtn.onclick = () => {
      const md = buildMarkdownReport(BUNDLE, state, computeWizardResults(BUNDLE, state));
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `PoliStrat_Report_KotaMalang_${state.wizRole}.md`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    };
  }

  const copyBtn = document.getElementById('copyReportBtn');
  if (copyBtn) {
    copyBtn.onclick = async () => {
      const md = buildMarkdownReport(BUNDLE, state, computeWizardResults(BUNDLE, state));
      try {
        await navigator.clipboard.writeText(md);
      } catch (_) {
        const ta = document.createElement('textarea');
        ta.value = md;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (_e) {}
        ta.remove();
      }
      state.reportCopied = true;
      renderApp();
    };
  }
}

renderApp();
