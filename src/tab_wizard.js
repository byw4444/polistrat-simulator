/**
 * Interactive Campaign Strategy Assessment & Game Theory Simulator Wizard (v2).
 * 4-Step Flow:
 *   Step 1: Role Selection (Cawali/Wawali, Caleg, Timses Kada, Timses Caleg)
 *   Step 2: Candidate Profile (6 SVG-illustrated Personas), Domicile (Putra Daerah + Kecamatan),
 *           Financial Capital vs Real 2024 KPU/Jatim/National/KPK Benchmarks & Coalition/Dapil
 *   Step 3: Campaign Promises & Flagship Programs (with Thematic SVG Icons), Resource Style & Stance
 *   Step 4: Comprehensive Multi-Framework Game Theory Results with Theory Guides, 0-100 Scales,
 *           Nash Best Response Explainer, Dynamic Coalition Impact Table + Column Hover Tooltips,
 *           and Full Executive Report Generation.
 */

import {
  allocateSainteLague,
  analyzeIntraparty,
  evaluateCoalitionMK60,
  evaluateCoalitionImpact,
  solveColonelBlotto,
  simulateSpatialPolicy,
} from './engine.js';
import { renderPartyIcon } from './charts.js';
import {
  DOMICILE_OPTIONS,
  KECAMATAN_HOME_NOTES,
  CAMPAIGN_FINANCE_BENCHMARKS,
  evaluateFinancialPosition,
  PERSONA_ICONS,
  PROMISE_ICONS,
  renderIconBadge,
  TABLE_COL_TOOLTIPS,
} from './sim_metadata.js';

const FMT = new Intl.NumberFormat('id-ID');
const DASHBOARD_URL = 'https://byw4444.github.io/polistrat-malang/';
const SIMULATOR_URL = 'https://byw4444.github.io/polistrat-simulator/';

function renderColHeader(label, tipKey, align = '') {
  const tip = TABLE_COL_TOOLTIPS[tipKey];
  if (!tip) return label;
  const cls = align === 'left' ? 'tip-left' : align === 'right' ? 'tip-right' : '';
  return `<span class="th-tip ${cls}" tabindex="0">${label}<i class="th-tip-icon" aria-hidden="true">i</i><span class="th-tip-box" role="tooltip">${tip}</span></span>`;
}

function renderTheoryIntro(apa, indikator, caraBaca, accent = 'var(--civic-navy)') {
  return `
    <div class="theory-intro-box" style="border-left-color:${accent};">
      <div style="font-weight:700;color:var(--civic-navy);font-size:12px;">📘 Panduan Singkat Membaca &amp; Menganalisis Framework Ini</div>
      <div class="theory-intro-grid">
        <div class="theory-intro-item">
          <div style="font-weight:700;color:var(--civic-navy);margin-bottom:3px;">1. Teori Ini Bicara Soal Apa?</div>
          <div style="color:var(--ink-secondary);">${apa}</div>
        </div>
        <div class="theory-intro-item">
          <div style="font-weight:700;color:var(--civic-navy);margin-bottom:3px;">2. Indikator Utamanya Apa?</div>
          <div style="color:var(--ink-secondary);">${indikator}</div>
        </div>
        <div class="theory-intro-item">
          <div style="font-weight:700;color:var(--civic-navy);margin-bottom:3px;">3. Cara Membaca &amp; Menganalisanya</div>
          <div style="color:var(--ink-secondary);">${caraBaca}</div>
        </div>
      </div>
    </div>
  `;
}

export function derivePlatformFromAssessment(bundle, state) {
  const cfg = bundle.wizard_config;
  const roleObj = cfg.roles.find((r) => r.id === state.wizRole) || cfg.roles[0];
  const isPilegRole = roleObj.mode === 'pileg';
  const persona = cfg.personas.find((p) => p.id === state.wizPersona) || cfg.personas[1];
  const flagship = cfg.flagships.find((f) => f.id === state.wizFlagship) || cfg.flagships[0];
  const stance = cfg.stances.find((s) => s.id === state.wizStance) || cfg.stances[0];
  const chosenPromises = cfg.campaign_promises.filter((pr) => state.wizPromises.includes(pr.id));
  const domicile = DOMICILE_OPTIONS.find((d) => d.id === state.domicileType) || DOMICILE_OPTIONS[0];
  const finAmount = isPilegRole ? state.budgetPilegJuta : state.budgetPilkadaBn;
  const finEval = evaluateFinancialPosition(finAmount, isPilegRole);

  const plat = { banjir: 56, pangan: 56, pasar_parkir: 56, dana_rt: 54, umkm_kerja: 56 };
  for (const pr of chosenPromises) {
    plat[pr.dim] = Math.min(98, (plat[pr.dim] || 56) + pr.boost);
  }
  for (const [dim, bonus] of Object.entries(flagship.dim_bonus || {})) {
    plat[dim] = Math.min(98, (plat[dim] || 56) + bonus);
  }

  // Awareness combines persona baseline + campaign effort + domicile + financial adequacy
  const effectiveAwareness = Math.max(
    30,
    Math.min(
      96,
      Math.round(persona.base_awareness * 0.52 + state.awareness * 0.48 + domicile.awarenessDelta + finEval.awarenessBonus)
    )
  );
  const totalCostBn = chosenPromises.reduce((s, p) => s + p.cost_bn, 0) + flagship.cost_bn;

  // Signaling Game credibility score (Spence / Crawford-Sobel)
  const capexBaselineBn = 224; // Realisasi Belanja Modal APBD TA 2025 = Rp 224 M
  const fiscalRatio = totalCostBn / capexBaselineBn;
  let fiscalPenalty = 0;
  if (fiscalRatio > 1.8) fiscalPenalty = 24;
  else if (fiscalRatio > 1.35) fiscalPenalty = 14;
  else if (fiscalRatio > 1.0) fiscalPenalty = 6;

  // High-cost campaign finance (>Rp 18M Pilwali) slightly hurts anti-corruption signaling credibility
  const financeCredDelta = !isPilegRole && finAmount > 18 ? -5 : 0;

  const avgFeas = chosenPromises.length
    ? chosenPromises.reduce((s, p) => s + p.feasibility, 0) / chosenPromises.length
    : 75;
  const signalingScore = Math.max(
    30,
    Math.min(
      98,
      Math.round(
        persona.credibility_fiscal * 0.4 +
          avgFeas * 0.35 +
          flagship.credibility * 0.25 +
          domicile.credibilityDelta +
          financeCredDelta -
          fiscalPenalty
      )
    )
  );

  // Archetype label
  let archetype = 'The Balanced Strategist';
  if (totalCostBn >= 380) archetype = 'The Populist High-Spender (Rentan Audit Fiskal)';
  else if (domicile.id === 'nasional' && (persona.id === 'ekonom' || persona.id === 'profesional')) {
    archetype = 'The National Technocratic Challenger';
  } else if (persona.id === 'ekonom' || persona.id === 'profesional') archetype = 'The Technocratic Reformer';
  else if (persona.id === 'ormas' || state.wizResourceStyle === 'grassroots') archetype = 'The Grassroots Mobilizer';
  else if (persona.id === 'aktivis') archetype = 'The Digital Golput Converter';
  else if (persona.id === 'politisi') archetype = 'The Coalition Architect';

  return {
    persona,
    flagship,
    stance,
    domicile,
    finEval,
    chosenPromises,
    plat,
    effectiveAwareness,
    totalCostBn,
    fiscalRatio,
    signalingScore,
    archetype,
  };
}

export function computeWizardResults(bundle, state) {
  const cfg = bundle.wizard_config;
  const roleObj = cfg.roles.find((r) => r.id === state.wizRole) || cfg.roles[0];
  const isPilegRole = roleObj.mode === 'pileg';
  const derived = derivePlatformFromAssessment(bundle, state);

  const spatial = simulateSpatialPolicy(
    bundle.districts,
    state.platform,
    derived.effectiveAwareness,
    state.incGap * derived.stance.inc_gap_mult,
    {
      spatialBeta: state.spatialBeta,
      awarenessBeta: state.awarenessBeta,
      issueMults: state.issueMults,
      domicileType: state.domicileType,
      homeDistrictId: state.homeDistrictId,
      budgetEfficiency: derived.finEval.budgetEfficiency,
    }
  );

  const blotto = solveColonelBlotto(bundle.districts, state.blotto, state.oppStrat, {
    contestExponent: state.contestExponent,
    swingGolputRatio: state.swingGolputRatio,
    incumbentFloor: state.incumbentFloor,
  });

  const coalitionImpact = evaluateCoalitionImpact(
    state.coalition,
    bundle.parties,
    bundle.coalition_power.parties
  );
  const mk60 = coalitionImpact.base;

  // Pileg computation
  const dist = bundle.districts.find((d) => d.id === state.dapilId) || bundle.districts[4];
  const scaledBaseVotes = {};
  for (const [k, v] of Object.entries(dist.pileg_votes_2024)) {
    scaledBaseVotes[k] = Math.round(v * state.pilegTurnoutScale);
  }
  const simVotes = { ...scaledBaseVotes };
  simVotes[state.pilegParty] = Math.max(
    0,
    (simVotes[state.pilegParty] || 0) + state.pilegVoteDelta + Math.round((state.pilegCoattail - 0.6) * state.pilegPersonalVotes)
  );
  const baseAlloc = allocateSainteLague(dist.pileg_votes_2024, dist.seats_dprd);
  const simAlloc = allocateSainteLague(simVotes, dist.seats_dprd);
  const teammates = dist.top_dprd_incumbents
    .filter((i) => i.party === state.pilegParty)
    .map((i) => Math.round(i.votes * state.pilegRivalStrength));
  const intra = analyzeIntraparty(
    simVotes[state.pilegParty] || 0,
    simAlloc.seats[state.pilegParty] || 0,
    state.pilegPersonalVotes,
    teammates
  );

  const dashLink = `<a href="${DASHBOARD_URL}" target="_blank" rel="noopener noreferrer" style="color:var(--civic-navy);font-weight:700;">Dashboard PoliStrat ↗</a>`;
  const homeKecName = KECAMATAN_HOME_NOTES[state.homeDistrictId]?.name || 'Lowokwaru';
  const domicileAction =
    state.domicileType === 'asli_malang'
      ? `Kunci basis rumah sendiri di Kec. ${homeKecName} sebagai jangkar relawan organik, lalu ekspansi lintas kecamatan agar tidak terjebak basis sempit.`
      : `Redam isu "calon luar Malang" dengan menggandeng pasangan/koordinator asli Arek Malang dari Kedungkandang–Sukun & perbanyak dialog komunitas lokal.`;

  const actionPlan =
    roleObj.id === 'cawali'
      ? [
          `Amankan tiket koalisi MK 60/2024 (${mk60.eligible ? 'sudah lolos ' + mk60.votePct + '%' : 'URGENT: tambah partai agar ≥7,5%'}) & kelola partai veto (${coalitionImpact.vetoMK60List.join(', ') || coalitionImpact.vetoMajorityList.join(', ') || 'aman'}).`,
          domicileAction,
          `Disiplinkan belanja modal finansial (${derived.finEval.formatted} — ${derived.finEval.tier}) pada 1.188 TPS prioritas, saksi terverifikasi, dan kampanye digital terukur.`,
          `Fokuskan skrip debat pada Program Unggulan "${derived.flagship.label}" dengan bukti sumber dana APBD (cek Audit APBD & 6 Tema Debat di ${dashLink}).`,
        ]
      : roleObj.id === 'timses_kada'
      ? [
          `Terapkan alokasi logistik Nash Equilibrium (Lowokwaru ${blotto.nashBest.lowokwaru}%, Blimbing ${blotto.nashBest.blimbing}%, Kedungkandang ${blotto.nashBest.kedungkandang}%) untuk menutup gap +${FMT.format(blotto.efficiencyGap)} suara (target share ${blotto.nashSharePct}%).`,
          domicileAction,
          `Aktifkan Radar Anti-Buzzer (modul Sosmed & SNA di ${dashLink}) & kerahkan konten video lapangan 45 detik di TikTok/IG untuk mengonversi Golput 35,36%.`,
          `Unggah database relawan RW/RT/TPS via CSV di ${dashLink} (dilindungi UU PDP Guard) dan kendalikan burn-rate anggaran (${derived.finEval.formatted}).`,
        ]
      : roleObj.id === 'caleg'
      ? [
          `Kunci suara personal minimal ${FMT.format(Math.max(state.pilegPersonalVotes, (teammates[0] || 3500) + 300))} di ${dist.dapil} (${dist.name}) agar aman di peringkat #1–#${simAlloc.seats[state.pilegParty] || 1} internal ${state.pilegParty}.`,
          domicileAction,
          `Hindari bentrok TPS dengan petahana separtai (${dist.top_dprd_incumbents.filter((i) => i.party === state.pilegParty).map((x) => x.name).join(', ') || 'rival internal'}) — pilih 3–4 kelurahan target eksklusif di Peta RW/RT ${dashLink}.`,
          `Kelola modal ${derived.finEval.formatted} (${derived.finEval.tier}) secara disiplin untuk saksi TPS, door-to-door RW/RT & isu paling tajam di ${dist.name} (${dist.key_issues[0]}).`,
        ]
      : [
          `Hitung ketat Cutoff Kursi #${dist.seats_dprd} ${dist.dapil} (${FMT.format(Math.round(simAlloc.cutoff))} quotient) & kawal suara partai ${state.pilegParty} (+${FMT.format(simAlloc.marginalToGain[state.pilegParty] || 0)} suara untuk kursi tambahan).`,
          domicileAction,
          `Rekrut koordinator saksi per RW/RT di kelurahan ber-DPT besar ${dist.name} dengan efisiensi modal ${derived.finEval.formatted} dan pantau sentimen hyperlocal di ${dashLink}.`,
          `Latih caleg menggunakan 6 tema debat riil di Debate Warbook ${dashLink} agar unggul di forum warga & media lokal.`,
        ];

  return {
    roleObj,
    isPilegRole,
    derived,
    spatial,
    blotto,
    coalitionImpact,
    mk60,
    dist,
    baseAlloc,
    simAlloc,
    teammates,
    intra,
    actionPlan,
  };
}

export function renderWizardTab(bundle, state) {
  const cfg = bundle.wizard_config;
  const roleObj = cfg.roles.find((r) => r.id === state.wizRole) || cfg.roles[0];
  const isPilegRole = roleObj.mode === 'pileg';
  const partyColors = Object.fromEntries(bundle.parties.map((p) => [p.party, p.color]));

  const stepsMeta = [
    { n: 1, title: '1. Pilih Peran (Role)' },
    { n: 2, title: '2. Profil, Domisili & Modal' },
    { n: 3, title: '3. Janji & Program Unggulan' },
    { n: 4, title: '4. Hasil Analisis Game Theory' },
  ];

  const stepperHtml = `
    <div class="wizard-stepper" role="tablist" aria-label="Tahapan Simulator Game Theory">
      ${stepsMeta
        .map((st) => {
          const isAct = state.wizStep === st.n;
          const isDone = st.n < state.wizStep || (st.n < 4 && state.wizSubmitted);
          const locked = st.n === 4 && !state.wizSubmitted;
          return `<button type="button" class="wizard-step ${isAct ? 'active' : ''} ${isDone && !isAct ? 'done' : ''}" data-wiz-step="${st.n}" ${locked ? 'disabled style="opacity:0.55;cursor:not-allowed;"' : ''}>
            <span class="wizard-step-num">${isDone && !isAct ? '✓' : st.n}</span>
            <span>${st.title}</span>
          </button>`;
        })
        .join('')}
    </div>
  `;

  // =========================================================================
  // STEP 1: ROLE SELECTION
  // =========================================================================
  if (state.wizStep === 1) {
    return `
      ${stepperHtml}
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Tahap 1 — Pilih Peran Anda dalam Simulasi Politik Kota Malang</h2>
            <p class="panel-desc">Simulator ini bersifat interaktif layaknya <em>campaign war-game</em> berbasis data riil Kota Malang (KPU, BPS, APBD, BPBD). Pilih peran Anda untuk menentukan arena dan kerangka Game Theory yang dipakai.</p>
          </div>
          <span class="badge badge-navy">Tahap 1 dari 3 Asesmen</span>
        </div>

        <div class="choice-grid" style="margin-bottom:16px;">
          ${cfg.roles
            .map(
              (r) => `<button type="button" class="choice-card ${state.wizRole === r.id ? 'selected' : ''}" data-wiz-role="${r.id}">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                <strong style="font-size:15px;color:var(--civic-navy);">${r.icon} ${r.label}</strong>
                <span class="badge ${r.mode === 'pilkada' ? 'badge-amber' : 'badge-emerald'}">${r.mode === 'pilkada' ? 'Arena Pilwali' : 'Arena Pileg DPRD'}</span>
              </div>
              <p style="margin:0;font-size:12.5px;color:var(--ink-secondary);">${r.desc}</p>
            </button>`
            )
            .join('')}
        </div>

        <div style="display:flex;justify-content:flex-end;">
          <button type="button" class="btn btn-primary" data-wiz-next="2" style="padding:10px 18px;font-size:13px;">Lanjut ke Tahap 2: Profil, Domisili &amp; Modal →</button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // STEP 2: PROFILE (WITH SVG ICONS), DOMICILE (PUTRA DAERAH) & FINANCIAL BENCHMARK
  // =========================================================================
  if (state.wizStep === 2) {
    const mk60 = evaluateCoalitionMK60(state.coalition, bundle.parties);
    const domObj = DOMICILE_OPTIONS.find((d) => d.id === state.domicileType) || DOMICILE_OPTIONS[0];
    const homeInfo = KECAMATAN_HOME_NOTES[state.homeDistrictId] || KECAMATAN_HOME_NOTES.lowokwaru;
    const finCfg = isPilegRole ? CAMPAIGN_FINANCE_BENCHMARKS.pileg : CAMPAIGN_FINANCE_BENCHMARKS.pilkada;
    const finAmount = isPilegRole ? state.budgetPilegJuta : state.budgetPilkadaBn;
    const finEval = evaluateFinancialPosition(finAmount, isPilegRole);
    const maxChartVal = isPilegRole ? Math.max(1600, finAmount) : Math.max(26, finAmount);

    const chartBars = [
      { label: 'Modal Finansial Anda', val: finAmount, col: 'var(--civic-emerald)', bold: true },
      ...finCfg.benchmarks.map((b) => ({
        label: b.label,
        val: b.amount,
        col: b.id.includes('kpk') ? 'var(--signal-crimson)' : b.id.includes('malang') ? 'var(--civic-navy)' : 'var(--civic-amber)',
        bold: false,
      })),
    ];

    return `
      ${stepperHtml}
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Tahap 2 — Profil Latar Belakang, Asal Domisili &amp; Modal Kampanye (${roleObj.icon} ${roleObj.label})</h2>
            <p class="panel-desc">Latar belakang profil, status <strong>Putra Daerah (asal kecamatan)</strong>, dan <strong>modal finansial</strong> akan langsung mempengaruhi kredibilitas <em>Signaling Game</em>, loyalitas lokal, dan daya tempur logistik Anda.</p>
          </div>
          <span class="badge badge-navy">Tahap 2 dari 3 Asesmen</span>
        </div>

        <!-- A. 6 PROFIL DENGAN IKON ILUSTRASI RELEVAN -->
        <div class="kpi-label" style="margin-bottom:8px;">A. Pilih Latar Belakang Utama Kandidat (6 Arketipe Profil)</div>
        <div class="grid-3" style="margin-bottom:18px;">
          ${cfg.personas
            .map(
              (p) => `<button type="button" class="choice-card ${state.wizPersona === p.id ? 'selected' : ''}" data-wiz-persona="${p.id}">
              <div style="display:flex;gap:10px;align-items:flex-start;margin-bottom:8px;">
                ${renderIconBadge(PERSONA_ICONS[p.id], 40)}
                <div style="flex:1;min-width:0;">
                  <strong style="font-size:13.5px;color:var(--civic-navy);display:block;line-height:1.3;">${p.label}</strong>
                  <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:5px;">
                    <span class="badge badge-navy mono">Aware ${p.base_awareness}%</span>
                    <span class="badge badge-emerald mono">Fiskal ${p.credibility_fiscal}</span>
                    <span class="badge badge-amber mono">Gen Z ${p.genz_bonus}×</span>
                  </div>
                </div>
              </div>
              <p style="margin:0;font-size:11.5px;color:var(--ink-secondary);line-height:1.45;">${p.desc}</p>
            </button>`
            )
            .join('')}
        </div>

        <!-- B. ASAL DOMISILI & KECAMATAN ASAL ("PUTRA DAERAH" ANALYSIS) -->
        <div style="padding:14px 16px;background:var(--surface-subtle);border:1px solid var(--border);border-radius:10px;margin-bottom:18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <div class="kpi-label">B. Asal Domisili Kandidat — Analisis "Putra Daerah" (Friends-and-Neighbors Voting)</div>
            <span class="badge ${state.domicileType === 'asli_malang' ? 'badge-emerald' : state.domicileType === 'malang_raya' ? 'badge-navy' : 'badge-amber'}">${domObj.badge}</span>
          </div>
          <div class="choice-grid" style="margin-bottom:10px;">
            ${DOMICILE_OPTIONS.map(
              (d) => `<button type="button" class="choice-card ${state.domicileType === d.id ? 'selected' : ''}" data-domicile-type="${d.id}" style="padding:10px 12px;">
                <div style="display:flex;justify-content:space-between;gap:6px;align-items:center;margin-bottom:3px;">
                  <strong style="font-size:12.5px;color:var(--civic-navy);">${state.domicileType === d.id ? '●' : '○'} ${d.label}</strong>
                </div>
                <div style="font-size:11px;color:var(--ink-secondary);">${d.desc}</div>
              </button>`
            ).join('')}
          </div>

          ${
            state.domicileType === 'asli_malang'
              ? `<div style="padding:10px 12px;background:var(--surface);border:1px solid var(--border);border-radius:8px;">
                  <div class="kpi-label" style="margin-bottom:6px;">Pilih Kecamatan Asal / Basis Domisili Anda di Kota Malang:</div>
                  <div class="party-grid" style="margin-bottom:8px;">
                    ${bundle.districts
                      .map(
                        (d) => `<button type="button" class="party-toggle ${state.homeDistrictId === d.id ? 'checked' : ''}" data-home-dist="${d.id}">
                        📍 Kec. ${d.name} (${FMT.format(d.dpt)} DPT)
                      </button>`
                      )
                      .join('')}
                  </div>
                  <div class="callout good" style="margin:0;font-size:12px;">
                    <strong>Analisis Basis Asal — Kec. ${homeInfo.name}:</strong> ${homeInfo.profile}
                  </div>
                </div>`
              : `<div class="callout warn" style="margin:0;font-size:12px;">
                  <strong>Catatan Strategis Non-Putra Daerah:</strong> Di Kota Malang, kantong tradisional <strong>Kedungkandang &amp; Sukun</strong> memiliki sensitivitas tinggi terhadap figur lokal ("Arek Malang"), sedangkan <strong>Lowokwaru &amp; Klojen</strong> lebih rasional-programatik. Imbangi dengan pasangan/koordinator lokal asli Malang!
                </div>`
          }
        </div>

        <!-- C. MODAL FINANSIAL vs DATA RIIL DANA KAMPANYE KPU 2024 (MALANG, JATIM, NASIONAL) -->
        <div style="padding:14px 16px;background:var(--surface-subtle);border:1px solid var(--border);border-radius:10px;margin-bottom:18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <div>
              <div class="kpi-label">C. Modal Finansial Kampanye vs Data Riil Dana Kampanye KPU 2024 (Malang · Jawa Timur · Nasional)</div>
              <div style="font-size:11.5px;color:var(--ink-secondary);margin-top:2px;">Bandingkan kesiapan dana Anda dengan laporan resmi KPU 2024 &amp; realitas biaya operasional lapangan (Kajian KPK / Kemenkeu).</div>
            </div>
            <span class="badge ${finEval.badgeClass}">${finEval.tier}</span>
          </div>

          <div class="slider-row" style="margin-bottom:12px;">
            <div class="slider-meta">
              <label for="budgetSlider"><strong>Estimasi Modal Finansial Anda (${isPilegRole ? 'Caleg DPRD Kota Malang' : 'Paslon Pilwali Kota Malang'})</strong></label>
              <span class="mono" style="font-size:15px;color:var(--civic-navy);"><strong>${finEval.formatted}</strong></span>
            </div>
            <input type="range" id="budgetSlider" min="${finCfg.min}" max="${finCfg.max}" step="${finCfg.step}" value="${finAmount}" />
            <div class="scale-legend">
              <span>Min: Rp ${finCfg.min} ${finCfg.unitShort}</span>
              <span>${isPilegRole ? 'Rata-rata DPRD Malang: Rp 450 Jt · Jatim: Rp 650 Jt' : 'LPSDK Malang: Rp 0,71 M · Jatim: Rp 2,28 M · Efisien Lapangan: Rp 10 M'}</span>
              <span>Max: Rp ${finCfg.max} ${finCfg.unitShort}</span>
            </div>
          </div>

          <div class="grid-equal" style="gap:14px;margin-bottom:10px;">
            <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:12px;">
              <div class="kpi-label" style="margin-bottom:8px;">Visual Komparasi Modal Anda vs Benchmark 2024</div>
              <div class="finance-bar-list">
                ${chartBars
                  .map((bar) => {
                    const pct = Math.max(4, Math.min(100, Math.round((bar.val / maxChartVal) * 100)));
                    const valTxt = isPilegRole
                      ? bar.val >= 1000
                        ? `Rp ${(bar.val / 1000).toFixed(1).replace('.', ',')} M`
                        : `Rp ${bar.val} Jt`
                      : `Rp ${bar.val.toFixed(2).replace('.', ',')} M`;
                    return `<div class="finance-bar-row">
                      <div style="${bar.bold ? 'font-weight:700;color:var(--civic-navy);' : 'color:var(--ink-secondary);'}">${bar.label}</div>
                      <div class="finance-bar-track"><div class="finance-bar-fill" style="width:${pct}%;background:${bar.col};"></div></div>
                      <div class="mono" style="text-align:right;${bar.bold ? 'font-weight:700;color:var(--civic-emerald);' : ''}">${valTxt}</div>
                    </div>`;
                  })
                  .join('')}
              </div>
            </div>

            <div style="background:var(--surface);border:1px solid var(--border);border-radius:8px;padding:12px;">
              <div class="kpi-label" style="margin-bottom:6px;">${isPilegRole ? 'Rujukan Biaya Caleg DPRD Kota Malang & Nasional 2024' : 'Data Riil Laporan Dana Kampanye Pilwali Kota Malang 2024 (KPU)'}</div>
              ${finCfg.kpu_malang_2024
                .map(
                  (item) => `<div style="padding:6px 8px;border-left:3px solid ${item.color};background:var(--surface-subtle);border-radius:0 6px 6px 0;margin-bottom:6px;font-size:11.5px;">
                  <div style="display:flex;justify-content:space-between;gap:6px;">
                    <strong>${item.name}</strong>
                    <span class="mono"><strong>${isPilegRole ? `Rp ${item.amount} Jt` : `Rp ${item.amount.toFixed(2).replace('.', ',')} M`}</strong></span>
                  </div>
                  <div style="color:var(--ink-secondary);font-size:11px;">${item.detail}</div>
                </div>`
                )
                .join('')}
              <div style="font-size:11px;color:var(--ink-muted);margin-top:4px;">
                ${
                  isPilegRole
                    ? 'Sumber: Asumsi Kemenkeu & LPEM UI 2024 (DPRD Kab/Kota Rp 200–500 Jt; Provinsi Rp 700 Jt–1,5 M; DPR RI Rp 1–4 M) & Kajian KPK.'
                    : 'Catatan: Laporan LPSDK/LPPDK resmi KPU (rata-rata Malang Rp 712 Jt, Jatim Rp 2,28 M, Nasional Rp 1,85 M) umumnya jauh di bawah belanja lapangan riil (Kajian Litbang KPK: Rp 20–30 Miliar).'
                }
              </div>
            </div>
          </div>

          <div class="callout ${finEval.badgeClass === 'badge-emerald' ? 'good' : 'warn'}" style="margin:0;font-size:12px;">
            <strong>Diagnosis Finansial (${finEval.formatted}):</strong> ${finEval.advice}
          </div>
        </div>

        <!-- D. KOALISI PARTAI / DAPIL PILEG + AWARENESS -->
        ${
          !isPilegRole
            ? `<div style="padding:14px 16px;background:var(--surface-subtle);border:1px solid var(--border);border-radius:10px;margin-bottom:16px;">
                <div class="kpi-label" style="margin-bottom:6px;">D. Rancang Poros Koalisi Partai Pengusung (Syarat Putusan MK No. 60/2024: ≥7,5% = 37.792 Suara)</div>
                <div class="party-grid" style="margin-bottom:10px;">
                  ${bundle.parties
                    .map(
                      (p) => `<button type="button" class="party-toggle ${state.coalition.includes(p.party) ? 'checked' : ''}" data-coal="${p.party}">
                      ${renderPartyIcon(p.party, 22)}<span>${p.party} (${p.seats}k · ${p.pct}%)</span>
                    </button>`
                    )
                    .join('')}
                </div>
                <div class="callout ${mk60.eligible ? 'good' : 'warn'}" style="margin-bottom:12px;">
                  <strong>Status Tiket Pilwali:</strong> ${mk60.eligible ? '✓ LOLOS SYARAT PENDAFTARAN' : '✕ BELUM CUKUP'} ·
                  Total <strong class="mono">${FMT.format(mk60.votes)} suara (${mk60.votePct}%)</strong> ·
                  <strong class="mono">${mk60.seats}/45 kursi DPRD</strong> (${mk60.gov})
                </div>
                <div class="slider-row" style="margin-bottom:0;">
                  <div class="slider-meta">
                    <label for="wizAwSlider">Target Awareness Publik Anda (Sosialisasi + Media + Mesin Partai)</label>
                    <span class="mono"><strong>${state.awareness}%</strong></span>
                  </div>
                  <input type="range" id="wizAwSlider" min="35" max="95" value="${state.awareness}" />
                </div>
              </div>`
            : `<div style="padding:14px 16px;background:var(--surface-subtle);border:1px solid var(--border);border-radius:10px;margin-bottom:16px;">
                <div class="kpi-label" style="margin-bottom:8px;">D. Pilih Dapil, Partai &amp; Target Suara Pribadi Caleg DPRD Kota Malang</div>
                <div class="grid-3">
                  <div>
                    <label class="kpi-label" style="display:block;margin-bottom:4px;">Dapil Pertarungan</label>
                    <select id="dapilSelect" style="width:100%;">
                      ${bundle.districts.map((d) => `<option value="${d.id}" ${d.id === state.dapilId ? 'selected' : ''}>${d.dapil} — ${d.name} (${d.seats_dprd} Kursi)</option>`).join('')}
                    </select>
                  </div>
                  <div>
                    <label class="kpi-label" style="display:block;margin-bottom:4px;">Partai Target</label>
                    <select id="pilegPartySelect" style="width:100%;">
                      ${bundle.parties.map((p) => `<option value="${p.party}" ${p.party === state.pilegParty ? 'selected' : ''}>${p.party} (${p.seats} kursi kota)</option>`).join('')}
                    </select>
                  </div>
                  <div class="slider-row" style="margin:0;">
                    <div class="slider-meta"><label for="personalVotesSlider">Target Suara Pribadi Caleg</label><span class="mono"><strong>${FMT.format(state.pilegPersonalVotes)}</strong></span></div>
                    <input type="range" id="personalVotesSlider" min="500" max="9000" step="100" value="${state.pilegPersonalVotes}" />
                  </div>
                </div>
              </div>`
        }

        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn" data-wiz-next="1">← Kembali ke Tahap 1</button>
          <button type="button" class="btn btn-primary" data-wiz-next="3" style="padding:10px 18px;font-size:13px;">Lanjut ke Tahap 3: Janji &amp; Program Unggulan →</button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // STEP 3: CAMPAIGN PROMISES & FLAGSHIPS (WITH THEMATIC VISUAL ICONS)
  // =========================================================================
  if (state.wizStep === 3) {
    const preview = derivePlatformFromAssessment(bundle, state);
    return `
      ${stepperHtml}
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Tahap 3 — Asesmen Janji Kampanye, Program Unggulan &amp; Gaya Manuver</h2>
            <p class="panel-desc">Pilih <strong>hingga 3–4 janji kampanye utama</strong> dan <strong>1 program unggulan ikonik</strong>. Hati-hati: janji populis berbiaya tinggi akan diaudit oleh <em>Signaling Game</em> terhadap realitas Belanja Modal APBD Kota Malang (Rp 224 M / 8,54%)!</p>
          </div>
          <span class="badge ${preview.totalCostBn > 340 ? 'badge-crimson' : 'badge-emerald'} mono">Estimasi Biaya Janji: Rp ${preview.totalCostBn} M/thn</span>
        </div>

        <div class="kpi-label" style="margin-bottom:8px;">A. Pilih Janji Kampanye Utama Anda (Terpilih: ${state.wizPromises.length} janji · Rekomendasi 3 janji tajam)</div>
        <div class="choice-grid" style="margin-bottom:16px;">
          ${cfg.campaign_promises
            .map((pr) => {
              const on = state.wizPromises.includes(pr.id);
              return `<button type="button" class="choice-card ${on ? 'selected' : ''}" data-wiz-promise="${pr.id}">
                <div style="display:flex;gap:10px;align-items:flex-start;">
                  ${renderIconBadge(PROMISE_ICONS[pr.id], 36)}
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:4px;">
                      <strong style="font-size:12.5px;color:var(--civic-navy);line-height:1.35;">${on ? '☑' : '☐'} ${pr.label}</strong>
                      <span class="badge ${pr.cost_bn >= 180 ? 'badge-crimson' : 'badge-navy'} mono" style="flex-shrink:0;">~Rp ${pr.cost_bn}M</span>
                    </div>
                    <div style="font-size:11px;color:var(--ink-secondary);">Daya Tarik: ${pr.salience} · Kelayakan Fiskal: <strong class="mono">${pr.feasibility}/100</strong></div>
                  </div>
                </div>
              </button>`;
            })
            .join('')}
        </div>

        <div class="kpi-label" style="margin-bottom:8px;">B. Pilih 1 Program Unggulan Ikonik (Flagship Headline Debat &amp; Baliho)</div>
        <div class="choice-grid" style="margin-bottom:16px;">
          ${cfg.flagships
            .map((fl) => {
              const on = state.wizFlagship === fl.id;
              return `<button type="button" class="choice-card ${on ? 'selected' : ''}" data-wiz-flagship="${fl.id}">
                <div style="display:flex;gap:10px;align-items:flex-start;">
                  ${renderIconBadge(PROMISE_ICONS[fl.id], 38)}
                  <div style="flex:1;min-width:0;">
                    <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:4px;">
                      <strong style="font-size:13px;color:var(--civic-navy);line-height:1.35;">${on ? '●' : '○'} ${fl.label}</strong>
                      <span class="badge ${fl.cost_bn >= 250 ? 'badge-crimson' : 'badge-emerald'} mono" style="flex-shrink:0;">Rp ${fl.cost_bn}M</span>
                    </div>
                    <p style="margin:0;font-size:11.5px;color:var(--ink-secondary);">${fl.desc}</p>
                  </div>
                </div>
              </button>`;
            })
            .join('')}
        </div>

        <div class="grid-equal" style="margin-bottom:18px;">
          <div style="padding:12px 14px;background:var(--surface-subtle);border:1px solid var(--border);border-radius:8px;">
            <div class="kpi-label" style="margin-bottom:8px;">C. Gaya Alokasi Sumber Daya / Logistik (Colonel Blotto)</div>
            ${cfg.resource_styles
              .map(
                (rs) => `<label style="display:flex;gap:8px;align-items:flex-start;margin-bottom:7px;cursor:pointer;font-size:12px;">
                <input type="radio" name="wizResStyle" value="${rs.id}" ${state.wizResourceStyle === rs.id ? 'checked' : ''} data-wiz-resstyle="${rs.id}" style="margin-top:3px;" />
                <span><strong>${rs.label}</strong><br /><span style="color:var(--ink-secondary);font-size:11px;">${rs.desc}</span></span>
              </label>`
              )
              .join('')}
          </div>

          <div style="padding:12px 14px;background:var(--surface-subtle);border:1px solid var(--border);border-radius:8px;">
            <div class="kpi-label" style="margin-bottom:8px;">D. Stance / Posisi Komunikasi terhadap Petahana</div>
            ${cfg.stances
              .map(
                (st) => `<label style="display:flex;gap:8px;align-items:flex-start;margin-bottom:7px;cursor:pointer;font-size:12px;">
                <input type="radio" name="wizStance" value="${st.id}" ${state.wizStance === st.id ? 'checked' : ''} data-wiz-stance="${st.id}" style="margin-top:3px;" />
                <span><strong>${st.label}</strong><br /><span style="color:var(--ink-secondary);font-size:11px;">${st.desc}</span></span>
              </label>`
              )
              .join('')}
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn" data-wiz-next="2">← Kembali ke Tahap 2</button>
          <button type="button" class="btn btn-primary" id="submitWizardBtn" style="padding:11px 22px;font-size:13.5px;">🚀 Submit Asesmen &amp; Jalankan Analisis Game Theory →</button>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // STEP 4: COMPREHENSIVE MULTI-FRAMEWORK GAME THEORY RESULTS
  // =========================================================================
  const computed = computeWizardResults(bundle, state);
  const {
    derived,
    spatial,
    blotto,
    coalitionImpact,
    mk60,
    dist,
    baseAlloc,
    simAlloc,
    intra,
    actionPlan,
  } = computed;

  const blottoOppById = Object.fromEntries(blotto.rows.map((r) => [r.id, r.oppBudget]));
  const blottoSum = Object.values(state.blotto).reduce((s, v) => s + v, 0);
  const winsMain = isPilegRole ? intra.wins : spatial.sharePct >= 50;
  const homeKecInfo = state.domicileType === 'asli_malang' ? KECAMATAN_HOME_NOTES[state.homeDistrictId] : null;

  // Dynamic Nash Best situational explanation based on selected opponent strategy
  const nashSorted = Object.entries(blotto.nashBest)
    .sort((a, b) => b[1] - a[1])
    .map(([id, pct]) => `${bundle.districts.find((d) => d.id === id)?.name || id} (${pct}%)`);

  const oppSituationText =
    state.oppStrat === 'incumbent_defense'
      ? `<strong>Situasi Lawan — Pertahanan Petahana:</strong> Lawan menumpuk logistik pada basis historis & DPT besar (Kedungkandang & Sukun). Oleh karena itu, <strong>Nash Best Response</strong> menyarankan Anda melakukan serangan asimetris di <strong>${nashSorted[0]}</strong> &amp; <strong>${nashSorted[1]}</strong> di mana biaya marginal merebut 1 suara <em>swing</em>/Golput jauh lebih murah daripada adu uang langsung di benteng lawan.`
      : state.oppStrat === 'dpt_proportional'
      ? `<strong>Situasi Lawan — Proporsional DPT:</strong> Lawan membagi anggaran secara normatif mengikuti ukuran DPT tanpa melihat tingkat volatilitas pemilih. <strong>Nash Best Response</strong> mengeksploitasi kelengahan lawan dengan memusatkan fokus pada <strong>${nashSorted[0]}</strong> &amp; <strong>${nashSorted[1]}</strong> yang memiliki gabungan <em>swing index</em> &amp; Golput tertinggi.`
      : `<strong>Situasi Lawan — Blitz Battleground (Swing):</strong> Lawan sama-sama agresif menyerbu wilayah <em>swing</em> (Lowokwaru &amp; Blimbing). <strong>Nash Best Response</strong> menyeimbangkan pertahanan pada <strong>${nashSorted[0]}</strong> sambil mencuri suara di kecamatan yang mulai ditinggalkan lawan (<strong>${nashSorted[2]}</strong>) agar total suara Anda tetap maksimal.`;

  return `
    ${stepperHtml}

    <!-- EXECUTIVE VERDICT HERO -->
    <div class="verdict-hero">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;">
        <div>
          <span class="badge" style="background:rgba(56,189,248,0.2);color:#7dd3fc;border-color:rgba(56,189,248,0.35);margin-bottom:6px;">
            HASIL ASESMEN GAME THEORY · ${roleObj.icon} ${roleObj.label.toUpperCase()}
          </span>
          <h2 style="margin:2px 0 4px;font-family:var(--font-serif);font-size:23px;color:#ffffff;">
            Arketipe Strategi Anda: ${derived.archetype}
          </h2>
          <p style="margin:0;font-size:12.5px;color:#cbd5e1;">
            Profil: <strong>${derived.persona.label}</strong> · Domisili: <strong>${derived.domicile.short}${homeKecInfo ? ` (Kec. ${homeKecInfo.name})` : ''}</strong> · Modal: <strong>${derived.finEval.formatted}</strong>
          </p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn" data-wiz-next="1" style="background:rgba(255,255,255,0.12);color:#ffffff;border-color:rgba(255,255,255,0.28);">← Ubah Asesmen</button>
          <button type="button" class="btn" id="toggleShareCardBtn" style="background:rgba(56,189,248,0.22);color:#e0f2fe;border-color:rgba(125,211,252,0.45);">Bagikan Kartu</button>
          <button type="button" class="btn" id="openReportBtnTop" style="background:#2dd4bf;color:#061414;border-color:#2dd4bf;font-weight:700;">📄 Generate Report Lengkap</button>
        </div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;margin-top:14px;">
        <div style="background:rgba(255,255,255,0.08);padding:10px 12px;border-radius:8px;">
          <div style="font-size:10.5px;text-transform:uppercase;color:#94a3b8;">${isPilegRole ? `Proyeksi Kursi ${dist.dapil}` : 'Proyeksi Elektabilitas'}</div>
          <div class="mono" style="font-size:22px;font-weight:700;color:${winsMain ? '#2dd4bf' : '#fbbf24'};">
            ${isPilegRole ? `${intra.wins ? 'LOLOS' : 'TERANCAM'} (#${intra.rank})` : `${spatial.sharePct}%`}
          </div>
          <div style="font-size:11px;color:#cbd5e1;">${isPilegRole ? `${state.pilegParty}: ${simAlloc.seats[state.pilegParty] || 0} kursi` : `${FMT.format(spatial.totCand)} suara`}</div>
        </div>
        <div style="background:rgba(255,255,255,0.08);padding:10px 12px;border-radius:8px;">
          <div style="font-size:10.5px;text-transform:uppercase;color:#94a3b8;">Signaling Credibility</div>
          <div class="mono" style="font-size:22px;font-weight:700;color:${derived.signalingScore >= 72 ? '#2dd4bf' : '#f87171'};">${derived.signalingScore}/100</div>
          <div style="font-size:11px;color:#cbd5e1;">${derived.signalingScore >= 72 ? 'Credible Signal (Dipercaya)' : 'Risiko Cheap Talk Tinggi!'}</div>
        </div>
        <div style="background:rgba(255,255,255,0.08);padding:10px 12px;border-radius:8px;">
          <div style="font-size:10.5px;text-transform:uppercase;color:#94a3b8;">Modal vs KPU Malang 2024</div>
          <div class="mono" style="font-size:22px;font-weight:700;color:#7dd3fc;">${derived.finEval.formatted}</div>
          <div style="font-size:11px;color:#cbd5e1;">${derived.finEval.vsMalangKpu}% dr rata-rata Malang · ${derived.finEval.vsJatimKpu}% Jatim</div>
        </div>
        <div style="background:rgba(255,255,255,0.08);padding:10px 12px;border-radius:8px;">
          <div style="font-size:10.5px;text-transform:uppercase;color:#94a3b8;">${isPilegRole ? 'Target Suara Personal' : 'Konversi Blok Golput'}</div>
          <div class="mono" style="font-size:22px;font-weight:700;color:#fbbf24;">+${FMT.format(isPilegRole ? state.pilegPersonalVotes : spatial.golputMobilized)}</div>
          <div style="font-size:11px;color:#cbd5e1;">${isPilegRole ? 'Target suara personal caleg' : `Turnout naik → ${spatial.turnoutPct}%`}</div>
        </div>
      </div>

      ${
        state.showShareCard
          ? `<div style="margin-top:12px;padding:12px 14px;background:rgba(15,23,42,0.55);border:1px dashed rgba(125,211,252,0.5);border-radius:8px;font-size:12px;">
              <strong>📲 Kartu Ringkas Siap Bagikan (Threads / X / IG Story):</strong><br />
              “Saya baru mencoba <strong>PoliStrat Game Theory Simulator — Kota Malang</strong> sebagai <em>${roleObj.label} (${derived.persona.label}, ${derived.domicile.short})</em>! Arketipe: <strong>${derived.archetype}</strong> · Proyeksi: <strong>${isPilegRole ? `${intra.status} di ${dist.dapil}` : `${spatial.sharePct}%`}</strong> · Signaling Credibility: <strong>${derived.signalingScore}/100</strong> · Modal: <strong>${derived.finEval.formatted}</strong>. Uji strategimu di ${SIMULATOR_URL}”
            </div>`
          : ''
      }
    </div>

    <!-- FRAMEWORK 1: SIGNALING GAME, DOMISILI & AUDIT FINANSIAL -->
    <div class="panel" style="margin-bottom:18px;">
      <div class="panel-head">
        <div>
          <h2 class="panel-title">Framework 1 — Signaling Game, Putra Daerah &amp; Audit Kredibilitas Fiskal</h2>
          <p class="panel-desc">Michael Spence (1973) &amp; Crawford–Sobel (1982) + V.O. Key (1949) <em>Friends-and-Neighbors Voting</em>.</p>
        </div>
        <span class="badge ${derived.signalingScore >= 72 ? 'badge-emerald' : 'badge-crimson'} mono">Credibility Score: ${derived.signalingScore}/100</span>
      </div>

      ${renderTheoryIntro(
        'Signaling Game memodelkan situasi di mana pemilih tidak bisa melihat langsung kualitas asli kandidat, sehingga mereka menilai "sinyal" yang dikirim: apakah janji kampanye masuk akal secara APBD, apakah rekam jejak kandidat cocok, dan apakah kandidat paham kultur lokal.',
        'Skor Kredibilitas (0–100), Rasio Beban Janji vs Belanja Modal APBD 2025 (Rp 224 M / 8,54%), Status Putra Daerah (Asal Kecamatan), dan Kecukupan Modal Finansial vs data KPU 2024.',
        'Skor ≥72 berarti sinyal Anda dinilai "Credible" (dipercaya pemilih kritis & aman di debat). Jika beban janji >Rp 340 M (>150% Belanja Modal), pemilih terdidik menganggapnya "Cheap Talk" (janji kosong) kecuali Anda siapkan skema pembiayaan KPBU/efisiensi belanja pegawai.',
        'var(--civic-navy)'
      )}

      <div class="grid-equal" style="margin-bottom:12px;">
        <div class="callout ${derived.signalingScore >= 72 ? 'good' : 'warn'}" style="margin:0;">
          <strong>Diagnosis Signaling Fiskal &amp; Rekam Jejak:</strong><br />
          Profil <strong>${derived.persona.label}</strong> (kredibilitas dasar ${derived.persona.credibility_fiscal}/100) dengan total biaya janji + flagship <strong>Rp ${derived.totalCostBn} Miliar/tahun</strong> (${(derived.fiscalRatio * 100).toFixed(0)}% dari Belanja Modal 2025 sebesar Rp 224 M)
          ${
            derived.totalCostBn > 340
              ? `<strong>MELAMPAUI kapasitas Belanja Modal murni APBD Kota Malang!</strong> Di mata kelas menengah Klojen & akademisi Lowokwaru, janji ini rawan diserang lawan sebagai <em>Cheap Talk</em> kecuali Anda membuktikan pemangkasan belanja pegawai (43–49%) & KPBU.`
              : `<strong>REALISTIS & TERUKUR</strong> terhadap kapasitas APBD Rp 2,63 T (ditopang optimalisasi kekurangan pajak Rp 167 M & efisiensi belanja seremonial). Ini membentuk <em>Costly/Credible Signal</em> yang sangat kuat di panggung debat.`
          }
          <hr style="border:0;border-top:1px solid var(--border);margin:8px 0;" />
          <strong>Analisis Putra Daerah &amp; Finansial:</strong><br />
          • <strong>Domisili (${derived.domicile.short}${homeKecInfo ? ` — Kec. ${homeKecInfo.name}` : ''}):</strong> ${homeKecInfo ? `Memberi keuntungan lokal langsung di ${homeKecInfo.name}. ${homeKecInfo.profile}` : derived.domicile.desc}<br />
          • <strong>Modal Finansial (${derived.finEval.formatted} · ${derived.finEval.tier}):</strong> ${derived.finEval.advice}
        </div>
        <div class="kpi-card">
          <div class="kpi-label" style="margin-bottom:6px;">Rekomendasi Aksi Taktis 90 Hari Khusus Role: ${roleObj.label}</div>
          <ol style="margin:0 0 0 16px;padding:0;font-size:12.5px;">
            ${actionPlan.map((a) => `<li style="margin-bottom:6px;">${a}</li>`).join('')}
          </ol>
        </div>
      </div>
    </div>

    <!-- FRAMEWORK 2 & 3: DOWNSIAN/FIORINA + COLONEL BLOTTO -->
    <div class="grid-equal" style="margin-bottom:18px;">
      <!-- FRAMEWORK 2 -->
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Framework 2 — Downsian Spatial &amp; Fiorina Retrospective Voting</h2>
            <p class="panel-desc">Anthony Downs (1957) &amp; Morris Fiorina (1981): jarak platform isu Anda terhadap pemilih median 5 kecamatan + evaluasi kinerja petahana.</p>
          </div>
          <span class="badge ${spatial.sharePct >= 50 ? 'badge-emerald' : 'badge-amber'} mono">${spatial.sharePct}% (${FMT.format(spatial.totCand)})</span>
        </div>

        ${renderTheoryIntro(
          'Downsian Spatial menjelaskan bahwa pemilih memilih kandidat yang posisi kebijakannya paling dekat dengan kebutuhan mereka. Fiorina Retrospective menambahkan bahwa pemilih juga "menghukum" petahana bila layanan publik bermasalah (298 titik banjir, belanja modal 8,54%).',
          'Skor Intensitas Platform (0–100) di 5 isu utama, Resonansi per Kecamatan (%), Sensitivitas Downs (β), Hukuman Fiorina (γ), Awareness, dan Aktivasi Golput.',
          'Geser skor tiap isu mendekati kebutuhan riil warga (80–95 pada isu krisis) untuk mengecilkan jarak spasial. Makin tinggi Resonansi %, makin besar suara aktif & pemilih Golput yang terkonversi.',
          'var(--civic-emerald)'
        )}

        <div class="kpi-label" style="margin-bottom:6px;">Cara Membaca &amp; Menggeser Bar Prioritas Platform Isu (Skala 0 – 100)</div>
        <div class="scale-guide-pill">
          <div><strong class="text-crimson">0 – 30 (Abaikan / Pasif)</strong><br />Isu tidak masuk kampanye &amp; APBD. Pemilih terdampak menjauh karena merasa diabaikan.</div>
          <div><strong class="text-amber">50 (Standar / Normatif)</strong><br />Janji umum setara status quo; tidak cukup kuat membedakan Anda dari petahana.</div>
          <div><strong class="text-emerald">80 – 100 (Prioritas Total)</strong><br />Agenda utama debat, baliho &amp; anggaran. Resonansi maksimal di kecamatan terdampak!</div>
        </div>

        ${[
          ['banjir', 'Prioritas Drainase & Penuntasan Banjir (298 titik)', 'Kritis di Blimbing & Lowokwaru'],
          ['pangan', 'Stabilitas Harga Pangan HET & Seragam Gratis', 'Kritis bagi Perempuan 51,1% & Sukun'],
          ['pasar_parkir', 'Revitalisasi Pasar Besar, BRT & Parkir Digital', 'Kritis di Klojen & koridor kampus'],
          ['dana_rt', 'Reformasi Dana Rp 50 Jt/RT Transparan', 'Kritis di akar rumput Kedungkandang'],
          ['umkm_kerja', 'UMKM, Tekan TPT 5,69% & Kawal UMK Rp 4,008 Jt', 'Kritis bagi Gen Z/Milenial 54,4%'],
        ]
          .map(([k, lbl, rel]) => {
            const v = state.platform[k];
            const tag = v <= 30 ? 'Diabaikan' : v <= 60 ? 'Moderat/Normatif' : v <= 85 ? 'Prioritas Kuat' : 'Prioritas Total All-Out';
            return `<div class="slider-row">
              <div class="slider-meta">
                <label for="sl_${k}">${lbl} <span style="font-size:10.5px;color:var(--ink-muted);font-weight:400;">(${rel})</span></label>
                <span class="mono"><strong>${v}/100</strong> · <em>${tag}</em></span>
              </div>
              <input type="range" id="sl_${k}" data-platform="${k}" min="0" max="100" value="${v}" />
              <div class="scale-legend">
                <span>0 = Diabaikan</span>
                <span>50 = Normatif / Status Quo</span>
                <span>100 = Prioritas Absolut</span>
              </div>
            </div>`;
          })
          .join('')}

        <div style="margin:12px 0;padding:10px 12px;background:var(--surface-subtle);border:1px solid var(--border);border-radius:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="font-size:12px;color:var(--civic-navy);">Uji Sensitivitas Bobot Teori (Asumsi Perilaku Pemilih)</strong>
            <button type="button" class="btn" id="resetSpatialWeightsBtn" style="padding:3px 8px;font-size:11px;">Reset Default</button>
          </div>
          <div class="slider-row">
            <div class="slider-meta"><label for="w_spatial">Sensitivitas Isu Downsian (β · default 2.2)</label><span class="mono">${state.spatialBeta.toFixed(1)}</span></div>
            <input type="range" id="w_spatial" min="0.8" max="4.0" step="0.1" value="${state.spatialBeta}" />
            <div class="scale-legend"><span>0.8 = Pemilih Emosional/Patronase</span><span>2.2 = Kalibrasi Malang</span><span>4.0 = Sangat Rasional/Programatik</span></div>
          </div>
          <div class="slider-row">
            <div class="slider-meta"><label for="w_retro">Hukuman Kinerja Petahana Fiorina (γ · default 1.0×)</label><span class="mono">${state.incGap.toFixed(2)}×</span></div>
            <input type="range" id="w_retro" min="0.4" max="2.0" step="0.05" value="${state.incGap}" />
            <div class="scale-legend"><span>0.4× = Pemilih Puas Petahana</span><span>1.0× = Normal</span><span>2.0× = Gelombang Ketidakpuasan</span></div>
          </div>
          <div class="slider-row" style="margin-bottom:0;">
            <div class="slider-meta"><label for="w_aware">Bobot Popularitas / Awareness (default 0.65)</label><span class="mono">${state.awarenessBeta.toFixed(2)}</span></div>
            <input type="range" id="w_aware" min="0.2" max="1.3" step="0.05" value="${state.awarenessBeta}" />
            <div class="scale-legend"><span>0.20 = Program Menang atas Nama</span><span>0.65 = Seimbang</span><span>1.30 = Figur Populer Dominan</span></div>
          </div>
        </div>

        <div class="callout good" style="margin-bottom:12px;">
          <strong>Live Diagnostic Downsian, Fiorina &amp; Putra Daerah:</strong>
          <ul style="margin:5px 0 0 16px;padding:0;font-size:12px;">
            ${spatial.explanations.map((n) => `<li style="margin-bottom:3px;">${n}</li>`).join('')}
          </ul>
        </div>

        <div class="table-wrap">
          <table>
            <thead><tr><th>Kecamatan</th><th>Efek Domisili</th><th>Resonansi</th><th>Suara Anda</th><th>Share</th><th>Golput Aktif</th></tr></thead>
            <tbody>
              ${spatial.rows
                .map(
                  (d) => `<tr style="${d.isHomeDistrict ? 'background:var(--civic-emerald-soft);' : ''}">
                  <td><strong>${d.name}</strong>${d.isHomeDistrict ? ' <span class="badge badge-emerald">Asal</span>' : ''}</td>
                  <td style="font-size:11px;color:var(--ink-secondary);">${d.domicileTag}</td>
                  <td class="mono">${d.resonancePct}%</td>
                  <td class="mono">${FMT.format(d.candVotes)}</td>
                  <td class="mono ${d.candSharePct >= 50 ? 'text-emerald' : 'text-crimson'}"><strong>${d.candSharePct}%</strong></td>
                  <td class="mono">+${FMT.format(d.golputMobilized)}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- FRAMEWORK 3 -->
      <div class="panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Framework 3 — Colonel Blotto Game &amp; Nash Best Response</h2>
            <p class="panel-desc">Émile Borel (1921), John Nash (1950) &amp; Gordon Tullock CSF: perang alokasi sumber daya terbatas di 5 medan tempur simultan.</p>
          </div>
          <select id="oppStratSelect" aria-label="Strategi Lawan">
            <option value="incumbent_defense" ${state.oppStrat === 'incumbent_defense' ? 'selected' : ''}>Lawan: Pertahanan Petahana</option>
            <option value="dpt_proportional" ${state.oppStrat === 'dpt_proportional' ? 'selected' : ''}>Lawan: Proporsional DPT</option>
            <option value="swing_blitz" ${state.oppStrat === 'swing_blitz' ? 'selected' : ''}>Lawan: Blitz Battleground (Swing)</option>
          </select>
        </div>

        ${renderTheoryIntro(
          'Colonel Blotto memodelkan strategi membagi 100% total amunisi kampanye Anda (dana, timses, saksi, APK, iklan) ke 5 kecamatan melawan alokasi lawan. Anda tidak mungkin menang mutlak di semua tempat dengan biaya terbatas — yang dicari adalah kombinasi pemaksimal total suara.',
          'Alokasi Anda (%), Alokasi Lawan (%), Nash Best Response (%), Efficiency Gap (+suara potensial), Contest Exponent (r), dan Incumbent Floor.',
          'Bandingkan bar alokasi Anda dengan angka hijau "Nash Best". Jika selisih suara (Efficiency Gap) masih besar, artinya anggaran Anda sedang salah sasaran — klik tombol "Terapkan Nash Best Response" untuk melihat distribusi optimalnya.',
          'var(--civic-amber)'
        )}

        <div class="kpi-label" style="margin-bottom:6px;">Cara Membaca Persentase Alokasi Sumber Daya per Kecamatan (Total 100%)</div>
        <div class="scale-guide-pill">
          <div><strong class="text-crimson">0% (Ditinggalkan / Pasif)</strong><br />Tidak ada operasi darat/iklan di kecamatan ini — lawan menyapu bersih swing &amp; Golput.</div>
          <div><strong class="text-amber">20% (Proporsional Rata)</strong><br />Porsi standar jika 100% dibagi rata ke 5 kecamatan tanpa melihat peluang margin.</div>
          <div><strong class="text-emerald">30–60% (Serangan Blitz)</strong><br />Konsentrasi tinggi timses &amp; logistik; ampuh di battleground, tapi awas jenuh (diminishing returns).</div>
        </div>

        ${bundle.districts
          .map(
            (d) => `<div class="slider-row">
              <div class="slider-meta">
                <label for="bl_${d.id}">Alokasi Kec. ${d.name} <span style="color:var(--ink-muted);font-weight:400;">(DPT ${(d.dpt / 1000).toFixed(0)}rb · Swing ${Math.round(d.swing_index * 100)}%)</span></label>
                <span class="mono">Anda <strong>${state.blotto[d.id]}%</strong> · Lawan ${blottoOppById[d.id]}% · <strong class="text-emerald">Nash ${blotto.nashBest[d.id]}%</strong></span>
              </div>
              <input type="range" id="bl_${d.id}" data-blotto="${d.id}" min="0" max="60" value="${state.blotto[d.id]}" />
              <div class="scale-legend">
                <span>0% = Pasif/Lepas</span>
                <span>20% = Rata 5 Kec.</span>
                <span>40–60% = All-In Blitz</span>
              </div>
            </div>`
          )
          .join('')}

        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 12px;">
          <span class="badge ${blottoSum === 100 ? 'badge-emerald' : 'badge-amber'} mono">Total Alokasi Anda: ${blottoSum}% ${blottoSum !== 100 ? '(otomatis dinormalisasi ke 100%)' : '(Pas 100%)'}</span>
          <button type="button" class="btn btn-primary" id="applyNashBtn">⚡ Terapkan Nash Best Response (${blotto.nashSharePct}%)</button>
        </div>

        <!-- DEDICATED EXPLANATION OF NASH BEST & CURRENT BATTLEFIELD SITUATION -->
        <div class="callout" style="margin-bottom:12px;background:var(--civic-emerald-soft);border-color:var(--badge-emerald-border);color:var(--ink);">
          <strong style="color:var(--civic-emerald);">🎯 Apa Itu "Nash Best Response" &amp; Bagaimana Situasinya Sekarang?</strong><br />
          <div style="font-size:12px;margin-top:4px;line-height:1.5;">
            <strong>Definisi:</strong> <em>Nash Best Response</em> adalah titik keseimbangan matematis di mana setiap 1% sumber daya Anda menghasilkan tambahan suara marginal (<em>marginal vote gain</em>) tertinggi melawan posisi lawan saat ini — memindahkan 1% saja ke kecamatan lain justru menurunkan total suara Anda.<br />
            ${oppSituationText}
          </div>
        </div>

        <div style="margin-bottom:12px;padding:10px 12px;background:var(--surface-subtle);border:1px solid var(--border);border-radius:8px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="font-size:12px;color:var(--civic-navy);">Customize Parameter Blotto (Tullock r, Swing/Golput, Floor)</strong>
            <button type="button" class="btn" id="resetBlottoWeightsBtn" style="padding:3px 8px;font-size:11px;">Reset Default</button>
          </div>
          <div class="slider-row">
            <div class="slider-meta"><label for="bl_r">Tullock Contest Exponent (r · default 0.72)</label><span class="mono">${state.contestExponent.toFixed(2)}</span></div>
            <input type="range" id="bl_r" min="0.35" max="1.40" step="0.05" value="${state.contestExponent}" />
            <div class="scale-legend"><span>0.35 = Cepat Jenuh (Sebar Rata)</span><span>0.72 = Standar</span><span>1.40 = Winner-Take-All (Fokus 1-2 Kec)</span></div>
          </div>
          <div class="slider-row">
            <div class="slider-meta"><label for="bl_sg">Fokus Aktivasi Golput vs Swing (default 50%)</label><span class="mono">${Math.round(state.swingGolputRatio * 100)}% Golput</span></div>
            <input type="range" id="bl_sg" min="0.15" max="0.85" step="0.05" value="${state.swingGolputRatio}" />
            <div class="scale-legend"><span>15% = Buru Pemilih Mengambang</span><span>50% = Seimbang</span><span>85% = Bangunkan Golput 234rb</span></div>
          </div>
          <div class="slider-row" style="margin-bottom:0;">
            <div class="slider-meta"><label for="bl_inc">Incumbent Floor Advantage (default +5.0)</label><span class="mono">+${state.incumbentFloor.toFixed(1)}</span></div>
            <input type="range" id="bl_inc" min="0" max="12" step="0.5" value="${state.incumbentFloor}" />
            <div class="scale-legend"><span>0 = Tanpa Keunggulan Petahana</span><span>+5 = Normal</span><span>+12 = Dominasi Birokrasi/Baliho Kuat</span></div>
          </div>
        </div>

        <div class="callout ${blotto.efficiencyGap <= 1500 ? 'good' : 'warn'}" style="margin-bottom:0;">
          <strong>Hasil Blotto Anda: ${blotto.mySharePct}% (${FMT.format(blotto.myTot)} suara)</strong> · Nash Optimal: <strong>${blotto.nashSharePct}%</strong> (potensi perbaikan <strong class="mono">+${FMT.format(blotto.efficiencyGap)} suara</strong> tanpa tambah dana).
          <ul style="margin:5px 0 0 16px;padding:0;font-size:12px;">
            ${blotto.explanations.map((n) => `<li style="margin-bottom:3px;">${n}</li>`).join('')}
          </ul>
        </div>
      </div>
    </div>

    <!-- FRAMEWORK 4: COOPERATIVE COALITION (PILKADA) OR SAINTE-LAGUË + OPEN-LIST (PILEG) -->
    ${
      !isPilegRole
        ? `<div class="panel">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">Framework 4 — Cooperative Game Theory: Shapley-Shubik, Banzhaf &amp; MK No. 60/2024</h2>
                <p class="panel-desc">Lloyd Shapley &amp; Martin Shubik (1954) + John Banzhaf (1965): klik partai di bawah untuk melihat <strong>dampak langsung ke tabel veto, daya tawar internal &amp; target rekrutmen!</strong> Arahkan kursor (<em>hover</em>) pada ikon <strong>ⓘ</strong> di tiap judul kolom untuk membaca penjelasannya.</p>
              </div>
              <span class="badge ${mk60.eligible ? 'badge-emerald' : 'badge-crimson'}">${mk60.eligible ? 'LOLOS MK 60/2024 (' + mk60.votePct + '%)' : 'BELUM LOLOS 7,5%'}</span>
            </div>

            ${renderTheoryIntro(
              'Cooperative Game Theory mengukur kekuasaan riil tiap partai dalam koalisi — bukan sekadar melihat jumlah kursi, melainkan seberapa sering sebuah partai menjadi "penentu hidup-mati" (pivotal/veto player) agar koalisi lolos syarat MK 60 (7,5%) dan menguasai mayoritas DPRD (≥23 dari 45 kursi).',
              'Indeks Shapley-Shubik (%), Indeks Banzhaf (%), Bonus Tawar (selisih daya tawar vs proporsi kursi), Status Veto Player, dan Dampak Tambah/Lepas Partai pada tabel bawah.',
              'Klik tombol partai untuk menyusun poros koalisi Anda. Baris HIJAU = anggota koalisi aman, MERAH = Partai Veto (berbahaya bila keluar!), KUNING = target rekrutmen paling strategis untuk meloloskan tiket atau menembus mayoritas 23 kursi.',
              'var(--signal-crimson)'
            )}

            <div class="kpi-label" style="margin-bottom:6px;">Klik Partai untuk Simulasi Koalisi Anda (Langsung Mengubah Analisis &amp; Tabel di Bawah):</div>
            <div class="party-grid" style="margin-bottom:12px;">
              ${bundle.parties
                .map(
                  (p) => `<button type="button" class="party-toggle ${state.coalition.includes(p.party) ? 'checked' : ''}" data-coal="${p.party}">
                  ${renderPartyIcon(p.party, 22)}<span>${p.party} (${p.seats}k · ${p.pct}%)</span>
                </button>`
                )
                .join('')}
            </div>

            <!-- LIVE COALITION IMPACT SUMMARY BANNER (REACTS TO EVERY PARTY CLICK!) -->
            <div class="grid-3" style="margin-bottom:12px;">
              <div class="kpi-card" style="padding:10px 12px;">
                <div class="kpi-label">Poros Koalisi Terpilih (${state.coalition.length} Partai)</div>
                <div class="mono" style="font-size:18px;font-weight:700;color:${mk60.eligible ? 'var(--civic-emerald)' : 'var(--signal-crimson)'};margin-top:2px;">
                  ${mk60.votePct}% Suara · ${mk60.seats}/45 Kursi
                </div>
                <div style="font-size:11.5px;color:var(--ink-secondary);margin-top:2px;">
                  ${mk60.eligible ? '✓ Lolos MK 60 (≥7,5%)' : `✕ Kurang ${FMT.format(coalitionImpact.votesToMK60)} suara lagi untuk daftar`} ·
                  ${coalitionImpact.seatsToMajority === 0 ? '✓ Mayoritas DPRD Aman' : `Kurang ${coalitionImpact.seatsToMajority} kursi untuk mayoritas 23k`}
                </div>
              </div>
              <div class="kpi-card" style="padding:10px 12px;">
                <div class="kpi-label">Partai Veto Player di Koalisi Anda</div>
                <div style="font-size:13px;font-weight:700;color:${coalitionImpact.vetoMK60List.length || coalitionImpact.vetoMajorityList.length ? 'var(--signal-crimson)' : 'var(--civic-emerald)'};margin-top:4px;">
                  ${
                    coalitionImpact.vetoMK60List.length
                      ? `⚠ Veto Tiket: ${coalitionImpact.vetoMK60List.join(', ')}`
                      : coalitionImpact.vetoMajorityList.length
                      ? `⚠ Veto Mayoritas: ${coalitionImpact.vetoMajorityList.join(', ')}`
                      : state.coalition.length
                      ? '✓ Tidak Ada Veto Tunggal (Koalisi Stabil)'
                      : 'Pilih minimal 1 partai di atas'
                  }
                </div>
                <div style="font-size:11px;color:var(--ink-secondary);margin-top:2px;">
                  Partai veto memegang daya tawar tertinggi untuk menuntut posisi Cawawali / jabatan strategis.
                </div>
              </div>
              <div class="kpi-card" style="padding:10px 12px;">
                <div class="kpi-label">Akumulasi Kekuatan Shapley-Shubik</div>
                <div class="mono" style="font-size:18px;font-weight:700;color:var(--civic-navy);margin-top:2px;">
                  ${coalitionImpact.totalSelectedPower}% Daya Tawar Kota
                </div>
                <div style="font-size:11px;color:var(--ink-secondary);margin-top:2px;">
                  Status Pemerintahan: <strong>${mk60.gov}</strong>
                </div>
              </div>
            </div>

            <div class="table-wrap-tips">
              <table>
                <thead>
                  <tr>
                    <th>${renderColHeader('Partai', 'partai', 'left')}</th>
                    <th>${renderColHeader('Suara 2024', 'suara2024')}</th>
                    <th>${renderColHeader('Kursi', 'kursi')}</th>
                    <th>${renderColHeader('Shapley-Shubik', 'shapley')}</th>
                    <th>${renderColHeader('Banzhaf', 'banzhaf')}</th>
                    <th>${renderColHeader('Bonus Tawar', 'bonusTawar')}</th>
                    <th>${renderColHeader('Usung MK 60', 'mk60')}</th>
                    <th>${renderColHeader('Dampak ke Koalisi Anda', 'dampakKoalisi', 'right')}</th>
                  </tr>
                </thead>
                <tbody>
                  ${coalitionImpact.rows
                    .map((row) => {
                      const rowCls =
                        row.impactTone === 'veto'
                          ? 'coal-row-veto'
                          : row.inCoalition
                          ? 'coal-row-selected'
                          : row.impactTone === 'unlock'
                          ? 'coal-row-unlock'
                          : '';
                      const impBadge =
                        row.impactTone === 'veto'
                          ? 'badge-crimson'
                          : row.impactTone === 'safe'
                          ? 'badge-emerald'
                          : row.impactTone === 'unlock'
                          ? 'badge-amber'
                          : 'badge-navy';
                      return `<tr class="${rowCls}">
                        <td>
                          <span style="display:inline-flex;align-items:center;gap:7px;">
                            ${renderPartyIcon(row.party, 22)}
                            <strong style="color:${partyColors[row.party]};">${row.party}</strong>
                            ${row.inCoalition ? '<span class="badge badge-emerald">Dipilih</span>' : ''}
                          </span>
                        </td>
                        <td class="mono">${FMT.format(row.pInfo.votes)} (${row.pInfo.pct}%)</td>
                        <td class="mono"><strong>${row.seats}</strong>${row.inCoalition ? ` <span style="font-size:10.5px;color:var(--ink-muted);">(${row.internalSeatPct}% int)</span>` : ''}</td>
                        <td class="mono"><strong>${row.shapley_shubik_pct}%</strong></td>
                        <td class="mono">${row.banzhaf_pct}%</td>
                        <td class="mono ${row.bargaining_premium >= 0 ? 'text-emerald' : 'text-crimson'}">${row.bargaining_premium >= 0 ? '+' : ''}${row.bargaining_premium}%</td>
                        <td><span class="badge ${row.pInfo.can_solo_mk60 ? 'badge-emerald' : 'badge-navy'}">${row.pInfo.can_solo_mk60 ? 'Ya (≥7,5%)' : 'Koalisi'}</span></td>
                        <td><span class="badge ${impBadge}" style="white-space:normal;line-height:1.3;">${row.impactLabel}</span></td>
                      </tr>`;
                    })
                    .join('')}
                </tbody>
              </table>
            </div>
          </div>`
        : `<div class="panel" style="margin-bottom:18px;">
            <div class="panel-head">
              <div>
                <h2 class="panel-title">Framework 4 — Sainte-Laguë &amp; Intraparty Open-List Competition (${dist.dapil} · ${dist.name})</h2>
                <p class="panel-desc">André Sainte-Laguë (1910) &amp; Carey–Shugart (1995): konversi exact suara partai ke kursi DPRD &amp; duel suara personal sesama caleg separtai. <em>Hover ikon ⓘ pada header kolom tabel untuk penjelasan istilah.</em></p>
              </div>
              <span class="badge ${intra.wins ? 'badge-emerald' : 'badge-crimson'}">${intra.status}</span>
            </div>

            ${renderTheoryIntro(
              'Pada sistem Proporsional Terbuka Indonesia (UU No. 7/2017), caleg menghadapi DUA pertarungan sekaligus: (1) Partai harus memenangkan kursi lewat pembagi ganjil Sainte-Laguë (÷1, ÷3, ÷5...), dan (2) Caleg harus menang adu suara terbanyak melawan teman separtai sendiri (Carey & Shugart, 1995).',
              'Cutoff Kursi Terakhir (quotient minimal), Marginal Suara (+suara untuk tambah 1 kursi), Peringkat Internal Caleg (#1, #2...), Coattail Effect, dan Agresivitas Rival Internal.',
              'Pastikan partai Anda lolos batas Cutoff Sainte-Laguë terlebih dahulu, lalu geser Target Suara Pribadi & Agresivitas Rival untuk melihat batas aman agar tidak terkena "kanibalisasi internal" oleh petahana separtai.',
              'var(--signal-crimson)'
            )}

            <div class="grid-equal">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                  <strong style="font-size:13.5px;color:var(--civic-navy);">4A. Simulator Sainte-Laguë Dapil ${dist.dapil} (${dist.seats_dprd} Kursi)</strong>
                  <select id="dapilSelect">
                    ${bundle.districts.map((d) => `<option value="${d.id}" ${d.id === state.dapilId ? 'selected' : ''}>${d.dapil} — ${d.name} (${d.seats_dprd}k)</option>`).join('')}
                  </select>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1.4fr;gap:10px;margin-bottom:12px;">
                  <select id="pilegPartySelect">${bundle.parties.map((p) => `<option value="${p.party}" ${p.party === state.pilegParty ? 'selected' : ''}>Partai: ${p.party}</option>`).join('')}</select>
                  <div class="slider-row" style="margin:0;">
                    <div class="slider-meta"><label for="pilegDeltaSlider">Simulasi Δ Suara Partai</label><span class="mono">${state.pilegVoteDelta >= 0 ? '+' : ''}${FMT.format(state.pilegVoteDelta)}</span></div>
                    <input type="range" id="pilegDeltaSlider" min="-6000" max="12000" step="250" value="${state.pilegVoteDelta}" />
                  </div>
                </div>
                <div class="callout good" style="margin-bottom:12px;">
                  Kursi <strong>${state.pilegParty}</strong>: <span class="mono">${baseAlloc.seats[state.pilegParty]} → ${simAlloc.seats[state.pilegParty]}</span> ·
                  Cutoff Kursi #${dist.seats_dprd}: <span class="mono">${FMT.format(Math.round(simAlloc.cutoff))}</span> (${simAlloc.lastSeatParty}) ·
                  Butuh <strong class="mono">+${FMT.format(simAlloc.marginalToGain[state.pilegParty] || 0)}</strong> suara lagi untuk tambah 1 kursi.
                </div>
                <div class="table-wrap-tips">
                  <table>
                    <thead>
                      <tr>
                        <th>${renderColHeader('Rank', 'rank', 'left')}</th>
                        <th>${renderColHeader('Partai', 'partai')}</th>
                        <th>${renderColHeader('Pembagi', 'pembagi')}</th>
                        <th>${renderColHeader('Quotient', 'quotient')}</th>
                        <th>${renderColHeader('Status', 'statusKursi', 'right')}</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${simAlloc.topQuotients
                        .map(
                          (q) => `<tr class="${q.party === state.pilegParty && q.won ? 'coal-row-selected' : ''}">
                          <td class="mono">#${q.rank}</td>
                          <td><span style="display:inline-flex;align-items:center;gap:6px;">${renderPartyIcon(q.party, 20)}<strong style="color:${partyColors[q.party] || 'inherit'};">${q.party}</strong></span></td>
                          <td class="mono">÷ ${q.divisor}</td>
                          <td class="mono">${FMT.format(Math.round(q.quotient))}</td>
                          <td><span class="badge ${q.won ? 'badge-emerald' : 'badge-amber'}">${q.won ? 'KURSI' : 'RUNNER-UP'}</span></td>
                        </tr>`
                        )
                        .join('')}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <div style="margin-bottom:10px;">
                  <strong style="font-size:13.5px;color:var(--civic-navy);">4B. Persaingan Internal Caleg ${state.pilegParty} (${dist.dapil})</strong>
                </div>
                <div class="slider-row">
                  <div class="slider-meta"><label for="personalVotesSlider">Target Suara Pribadi Caleg</label><span class="mono"><strong>${FMT.format(state.pilegPersonalVotes)}</strong></span></div>
                  <input type="range" id="personalVotesSlider" min="500" max="9000" step="100" value="${state.pilegPersonalVotes}" />
                </div>
                <div class="slider-row">
                  <div class="slider-meta"><label for="pl_turnout">Skala Turnout Dapil</label><span class="mono">${state.pilegTurnoutScale.toFixed(2)}×</span></div>
                  <input type="range" id="pl_turnout" min="0.80" max="1.20" step="0.05" value="${state.pilegTurnoutScale}" />
                </div>
                <div class="slider-row">
                  <div class="slider-meta"><label for="pl_rival">Agresivitas Rival Internal</label><span class="mono">${state.pilegRivalStrength.toFixed(2)}×</span></div>
                  <input type="range" id="pl_rival" min="0.75" max="1.35" step="0.05" value="${state.pilegRivalStrength}" />
                </div>
                <div class="slider-row">
                  <div class="slider-meta"><label for="pl_coattail">Coattail Effect Personal → Partai</label><span class="mono">${Math.round(state.pilegCoattail * 100)}%</span></div>
                  <input type="range" id="pl_coattail" min="0.20" max="1.00" step="0.05" value="${state.pilegCoattail}" />
                </div>
                <div class="table-wrap" style="margin-top:10px;">
                  <table>
                    <thead><tr><th>Petahana DPRD ${dist.dapil}</th><th>Partai</th><th>Suara (Simulasi)</th></tr></thead>
                    <tbody>
                      ${dist.top_dprd_incumbents
                        .map((inc) => {
                          const isMine = inc.party === state.pilegParty;
                          const adjV = isMine ? Math.round(inc.votes * state.pilegRivalStrength) : inc.votes;
                          return `<tr style="${isMine ? 'background:var(--rival-row-bg);' : ''}">
                            <td><strong>${inc.name}</strong> ${isMine ? '<span class="badge badge-amber">Rival Internal</span>' : ''}</td>
                            <td><span style="display:inline-flex;align-items:center;gap:6px;">${renderPartyIcon(inc.party, 20)}<span>${inc.party}</span></span></td>
                            <td class="mono"><strong>${FMT.format(adjV)}</strong></td>
                          </tr>`;
                        })
                        .join('')}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>`
    }

    <!-- BOTTOM GENERATE REPORT CTA BAR -->
    <div class="panel" style="margin-top:18px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;border-left:5px solid var(--civic-emerald);">
      <div>
        <div class="kpi-label" style="color:var(--civic-emerald);">EXPORT &amp; PRESENTASI KLIEN / TIMSES</div>
        <h3 class="serif" style="margin:2px 0 3px;font-size:18px;color:var(--civic-navy);">Generate Executive Strategy Report (Rangkuman Lengkap)</h3>
        <p style="margin:0;font-size:12.5px;color:var(--ink-secondary);">Gabungkan seluruh profil, analisis Putra Daerah, audit modal finansial KPU 2024, hasil 4 Framework Game Theory, dan Rencana Aksi 90 Hari ke dalam satu dokumen siap cetak PDF / unduh Markdown / salin.</p>
      </div>
      <button type="button" class="btn btn-primary" id="openReportBtnBottom" style="padding:11px 20px;font-size:13.5px;">📄 Generate Executive Report Sekarang →</button>
    </div>
  `;
}
