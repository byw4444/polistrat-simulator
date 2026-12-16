/**
 * Executive Strategy Report Generator (Modal Preview + Print/PDF + Download .md + Copy Text)
 * Synthesizes all 4 assessment steps & 4 Game Theory frameworks into a consultant-grade dossier.
 */

import {
  DOMICILE_OPTIONS,
  KECAMATAN_HOME_NOTES,
  CAMPAIGN_FINANCE_BENCHMARKS,
  evaluateFinancialPosition,
} from './sim_metadata.js';

const FMT = new Intl.NumberFormat('id-ID');

export function buildMarkdownReport(bundle, state, computed) {
  const {
    roleObj,
    isPilegRole,
    derived,
    spatial,
    blotto,
    coalitionImpact,
    dist,
    simAlloc,
    intra,
    actionPlan,
  } = computed;

  const domObj = DOMICILE_OPTIONS.find((d) => d.id === state.domicileType) || DOMICILE_OPTIONS[0];
  const homeKec = state.domicileType === 'asli_malang' ? KECAMATAN_HOME_NOTES[state.homeDistrictId] : null;
  const finAmount = isPilegRole ? state.budgetPilegJuta : state.budgetPilkadaBn;
  const finEval = evaluateFinancialPosition(finAmount, isPilegRole);
  const nowStr = new Date().toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' });

  const lines = [
    `# LAPORAN EKSEKUTIF STRATEGI KAMPANYE — KOTA MALANG`,
    `Dihasilkan oleh **PoliStrat Game Theory Simulator** · ${nowStr}`,
    ``,
    `---`,
    `## 1. RINGKASAN EKSEKUTIF & IDENTITAS SIMULASI`,
    `- **Peran Kontestasi:** ${roleObj.label} (${isPilegRole ? 'Arena Pileg DPRD Kota Malang' : 'Arena Pilwali Kota Malang'})`,
    `- **Latar Belakang Profil:** ${derived.persona.label}`,
    `- **Status Asal Domisili:** ${domObj.label}${homeKec ? ` — Kecamatan Asal: **${homeKec.name}**` : ''}`,
    `- **Arketipe Strategi:** ${derived.archetype}`,
    `- **Target Awareness:** ${state.awareness}% (Efektif: ${derived.effectiveAwareness}%)`,
    `- **Modal Finansial Kampanye:** ${finEval.formatted} — *${finEval.tier}*`,
    `- **Verdict Utama:** ${
      isPilegRole
        ? `${intra.status} (Peringkat #${intra.rank} internal ${state.pilegParty} di ${dist.dapil}, proyeksi partai ${simAlloc.seats[state.pilegParty] || 0} kursi)`
        : `Proyeksi Elektabilitas ${spatial.sharePct}% (${FMT.format(spatial.totCand)} suara) · Konversi Golput +${FMT.format(spatial.golputMobilized)} (Turnout ${spatial.turnoutPct}%)`
    }`,
    ``,
    `## 2. ANALISIS DOMISILI ("PUTRA DAERAH") & MODAL FINANSIAL vs DATA KPU 2024`,
    `- **Dampak Domisili:** ${domObj.desc}${homeKec ? ` Profil basis asal (${homeKec.name}): ${homeKec.profile}` : ''}`,
    `- **Audit Finansial:** ${finEval.advice}`,
    ...(isPilegRole
      ? [
          `- **Perbandingan Modal Caleg DPRD:** Anda ${finEval.formatted} vs Rata-rata DPRD Kota Malang Rp 450 Jt (${finEval.vsMalangKpu}%) · Rata-rata DPRD Jatim Rp 650 Jt (${finEval.vsJatimKpu}%) · Asumsi Kemenkeu/Nasional Rp 350 Jt (${finEval.vsNatKpu}%) · Batas Atas Kajian KPK Rp 1,5 M.`,
        ]
      : [
          `- **Perbandingan Modal Pilwali vs Data Riil KPU 2024:** Anda ${finEval.formatted} vs Rata-rata LPSDK Pilwali Malang 2024 Rp 0,71 M (${finEval.vsMalangKpu}%) · WALI Rp 0,99 M · ABADI Rp 0,95 M · HC-Ganis Rp 0,20 M.`,
          `- **Pembanding Regional & Nasional:** Rata-rata LPPDK Kab/Kota Jawa Timur Rp 2,28 M (${finEval.vsJatimKpu}%) · Rata-rata RKDK Nasional Rp 1,85 M (${finEval.vsNatKpu}%) · Estimasi Operasional Efisien 1.188 TPS Malang Rp 10 M · Realitas Ongkos Politik Kajian KPK Rp 20–30 M.`,
        ]),
    ``,
    `## 3. PAKET JANJI KAMPANYE, PROGRAM UNGGULAN & FRAMEWORK 1 (SIGNALING GAME)`,
    `- **Program Unggulan (Flagship):** ${derived.flagship.label} (~Rp ${derived.flagship.cost_bn} M/thn)`,
    `- **Janji Kampanye Terpilih (${derived.chosenPromises.length}):**`,
    ...derived.chosenPromises.map((p) => `  - ${p.label} (~Rp ${p.cost_bn} M, Kelayakan ${p.feasibility}/100)`),
    `- **Stance Komunikasi:** ${derived.stance.label}`,
    `- **Signaling Credibility Score:** **${derived.signalingScore}/100** (${derived.signalingScore >= 72 ? 'Credible Signal — Dipercaya Pemilih Kritis' : 'Peringatan: Risiko Cheap Talk Tinggi!'})`,
    `- **Beban Fiskal Janji vs Belanja Modal APBD 2025 (Rp 224 M / 8,54%):** Rp ${derived.totalCostBn} Miliar/tahun (${(derived.fiscalRatio * 100).toFixed(0)}% dari Belanja Modal).`,
    ``,
    `## 4. FRAMEWORK 2 — DOWNSIAN SPATIAL & FIORINA RETROSPECTIVE VOTING`,
    `- **Parameter Model:** Downs β = ${state.spatialBeta.toFixed(1)}, Fiorina γ = ${state.incGap.toFixed(2)}×, Awareness = ${state.awarenessBeta.toFixed(2)}`,
    `- **Intensitas Platform (0–100):** Banjir ${state.platform.banjir}, Pangan ${state.platform.pangan}, Pasar/Parkir ${state.platform.pasar_parkir}, Dana RT ${state.platform.dana_rt}, UMKM/Kerja ${state.platform.umkm_kerja}`,
    `- **Proyeksi per Kecamatan:**`,
    ...spatial.rows.map(
      (r) => `  - **${r.name}:** Resonansi ${r.resonancePct}% | Suara Anda ${FMT.format(r.candVotes)} (${r.candSharePct}%) | Golput Aktif +${FMT.format(r.golputMobilized)} | Status Domisili: ${r.domicileTag}`
    ),
    ``,
    `## 5. FRAMEWORK 3 — COLONEL BLOTTO GAME & NASH BEST RESPONSE`,
    `- **Strategi Lawan:** ${state.oppStrat} · Tullock r = ${state.contestExponent.toFixed(2)} · Fokus Golput ${Math.round(state.swingGolputRatio * 100)}% · Incumbent Floor +${state.incumbentFloor.toFixed(1)}`,
    `- **Performa Alokasi Anda:** ${blotto.mySharePct}% (${FMT.format(blotto.myTot)} suara) vs **Nash Best Response:** ${blotto.nashSharePct}% (Efficiency Gap: +${FMT.format(blotto.efficiencyGap)} suara)`,
    `- **Perbandingan Alokasi per Kecamatan (Anda vs Lawan vs Nash Best):**`,
    ...blotto.rows.map(
      (r) => `  - **${r.name}:** Anda ${r.myBudget}% | Lawan ${r.oppBudget}% | Nash Best ${blotto.nashBest[r.id]}% | Proyeksi Share ${r.myShare}%`
    ),
    ``,
    isPilegRole
      ? `## 6. FRAMEWORK 4 — SAINTE-LAGUË & OPEN-LIST INTRAPARTY (${dist.dapil} · ${dist.name})`
      : `## 6. FRAMEWORK 4 — COOPERATIVE GAME THEORY (SHAPLEY-SHUBIK, BANZHAF & MK 60/2024)`,
    ...(isPilegRole
      ? [
          `- **Partai Target:** ${state.pilegParty} · Proyeksi Kursi di ${dist.dapil}: **${simAlloc.seats[state.pilegParty] || 0} kursi** (Cutoff Kursi #${dist.seats_dprd}: ${FMT.format(Math.round(simAlloc.cutoff))} quotient).`,
          `- **Marginal Tambah 1 Kursi:** +${FMT.format(simAlloc.marginalToGain[state.pilegParty] || 0)} suara partai.`,
          `- **Posisi Internal Caleg:** Target ${FMT.format(state.pilegPersonalVotes)} suara pribadi → Peringkat #${intra.rank} (${intra.status}).`,
        ]
      : [
          `- **Poros Koalisi Terpilih (${state.coalition.length} Partai):** ${state.coalition.join(', ') || '(Belum memilih partai)'}`,
          `- **Total Suara & Kursi:** ${FMT.format(coalitionImpact.base.votes)} suara (${coalitionImpact.base.votePct}%) · **${coalitionImpact.base.seats}/45 kursi DPRD** (${coalitionImpact.base.gov})`,
          `- **Status Tiket MK No. 60/2024 (≥7,5% = 37.792 suara):** ${coalitionImpact.base.eligible ? 'LOLOS SYARAT PENDAFTARAN' : `BELUM LOLOS (kurang ${FMT.format(coalitionImpact.votesToMK60)} suara)`}`,
          `- **Partai Veto Player (Pivotal di Koalisi Anda):** Tiket MK 60: ${coalitionImpact.vetoMK60List.join(', ') || 'Tidak ada veto tunggal'} | Mayoritas DPRD ≥23k: ${coalitionImpact.vetoMajorityList.join(', ') || (coalitionImpact.base.seats >= 23 ? 'Surplus aman tanpa veto tunggal' : `Belum mayoritas, kurang ${coalitionImpact.seatsToMajority} kursi`)}`,
        ]),
    ``,
    `## 7. REKOMENDASI AKSI TAKTIS 90 HARI`,
    ...actionPlan.map((a, idx) => `${idx + 1}. ${a.replace(/<[^>]+>/g, '')}`),
    ``,
    `---`,
    `*Referensi Data Riil: KPU Kota Malang 2024 (Hasil Pilwali/Pileg & LPSDK Nov 2024), BPS Kota Malang 2025–2026, Perda APBD 2026, BPBD Kota Malang, Kajian Litbang KPK & Kemenkeu.*`,
    `*Dashboard Intelijen Politik Lengkap: https://byw4444.github.io/polistrat-malang/*`,
  ];

  return lines.join('\n');
}

export function renderExecutiveReportModal(bundle, state, computed) {
  if (!state.showReportModal) return '';
  const {
    roleObj,
    isPilegRole,
    derived,
    spatial,
    blotto,
    coalitionImpact,
    dist,
    simAlloc,
    intra,
    actionPlan,
  } = computed;

  const domObj = DOMICILE_OPTIONS.find((d) => d.id === state.domicileType) || DOMICILE_OPTIONS[0];
  const homeKec = state.domicileType === 'asli_malang' ? KECAMATAN_HOME_NOTES[state.homeDistrictId] : null;
  const finAmount = isPilegRole ? state.budgetPilegJuta : state.budgetPilkadaBn;
  const finEval = evaluateFinancialPosition(finAmount, isPilegRole);
  const finBench = isPilegRole ? CAMPAIGN_FINANCE_BENCHMARKS.pileg : CAMPAIGN_FINANCE_BENCHMARKS.pilkada;
  const nowStr = new Date().toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' });

  return `
    <div class="report-modal-backdrop" id="reportModalBackdrop" role="dialog" aria-modal="true" aria-label="Executive Strategy Report">
      <div class="report-modal">
        <div class="report-toolbar no-print">
          <div>
            <span class="badge badge-emerald">Executive Strategy Dossier</span>
            <strong style="margin-left:8px;font-size:14px;color:var(--civic-navy);">Laporan Rangkuman Keseluruhan Simulasi</strong>
          </div>
          <div style="display:flex;gap:7px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="printReportBtn">🖨 Cetak / Simpan PDF</button>
            <button type="button" class="btn" id="downloadMdReportBtn">⬇ Unduh Laporan (.md)</button>
            <button type="button" class="btn" id="copyReportBtn">${state.reportCopied ? '✓ Tersalin!' : '📋 Salin Teks'}</button>
            <button type="button" class="btn" id="closeReportModalBtn">✕ Tutup</button>
          </div>
        </div>

        <div class="report-sheet" id="printableReportSheet">
          <div class="report-header">
            <div>
              <div class="kpi-label" style="color:var(--civic-emerald);">POLISTRAT INTELLIGENCE · KOTA MALANG (JAWA TIMUR)</div>
              <h2 class="serif" style="margin:3px 0 4px;font-size:24px;color:var(--civic-navy);">
                Laporan Eksekutif Strategi Kampanye &amp; Game Theory
              </h2>
              <div style="font-size:12px;color:var(--ink-secondary);">
                Dicetak: ${nowStr} · Role: <strong>${roleObj.label}</strong> · Arketipe: <strong>${derived.archetype}</strong>
              </div>
            </div>
            <div style="text-align:right;">
              <div class="kpi-label">${isPilegRole ? `Proyeksi ${dist.dapil}` : 'Proyeksi Elektabilitas'}</div>
              <div class="mono" style="font-size:26px;font-weight:700;color:${(isPilegRole ? intra.wins : spatial.sharePct >= 50) ? 'var(--civic-emerald)' : 'var(--civic-amber)'};">
                ${isPilegRole ? `${intra.wins ? 'LOLOS' : 'TERANCAM'} (#${intra.rank})` : `${spatial.sharePct}%`}
              </div>
              <div style="font-size:11.5px;color:var(--ink-secondary);">Signaling Credibility: <strong class="mono">${derived.signalingScore}/100</strong></div>
            </div>
          </div>

          <!-- 1. Profil, Domisili & Finansial -->
          <section class="report-sec">
            <h3>1. Profil Kandidat, Analisis Putra Daerah (Domisili) &amp; Modal Finansial</h3>
            <div class="grid-equal" style="gap:12px;">
              <div class="kpi-card">
                <div class="kpi-label">Profil &amp; Asal Domisili</div>
                <p style="margin:6px 0 4px;font-size:12.5px;">
                  <strong>Latar Belakang:</strong> ${derived.persona.label}<br />
                  <strong>Status Domisili:</strong> ${domObj.label}${homeKec ? ` — <strong>Kec. ${homeKec.name}</strong>` : ''}<br />
                  <strong>Awareness Efektif:</strong> <span class="mono">${derived.effectiveAwareness}%</span> (Target input ${state.awareness}%)
                </p>
                <p style="margin:4px 0 0;font-size:11.5px;color:var(--ink-secondary);">${domObj.desc}${homeKec ? ` ${homeKec.profile}` : ''}</p>
              </div>
              <div class="kpi-card">
                <div class="kpi-label">Audit Modal Finansial vs Data Riil KPU 2024</div>
                <p style="margin:6px 0 4px;font-size:12.5px;">
                  <strong>Modal Anda:</strong> <span class="mono">${finEval.formatted}</span> <span class="badge ${finEval.badgeClass}">${finEval.tier}</span><br />
                  <strong>vs Rata-rata Kota Malang 2024:</strong> <span class="mono">${finEval.vsMalangKpu}%</span> ·
                  <strong>vs Jatim:</strong> <span class="mono">${finEval.vsJatimKpu}%</span> ·
                  <strong>vs Nasional:</strong> <span class="mono">${finEval.vsNatKpu}%</span>
                </p>
                <p style="margin:4px 0 0;font-size:11.5px;color:var(--ink-secondary);">${finEval.advice}</p>
              </div>
            </div>
            <div class="table-wrap" style="margin-top:10px;">
              <table>
                <thead><tr><th>Tolok Ukur Dana Kampanye (${isPilegRole ? 'Pileg DPRD' : 'Pilwali / Pilkada'})</th><th>Nominal</th><th>Sumber &amp; Makna Strategis</th></tr></thead>
                <tbody>
                  <tr style="background:var(--badge-navy-bg);">
                    <td><strong>Modal Kampanye Anda</strong></td>
                    <td class="mono"><strong>${finEval.formatted}</strong></td>
                    <td>Posisi Anda saat ini dalam simulasi (${finEval.tier})</td>
                  </tr>
                  ${finBench.benchmarks
                    .map(
                      (b) => `<tr>
                      <td>${b.label}</td>
                      <td class="mono"><strong>Rp ${isPilegRole ? `${b.amount} Jt` : `${b.amount.toFixed(2).replace('.', ',')} M`}</strong></td>
                      <td style="font-size:11.5px;color:var(--ink-secondary);">${b.source}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </section>

          <!-- 2. Paket Janji & Signaling Game -->
          <section class="report-sec">
            <h3>2. Framework 1 — Signaling Game &amp; Audit Fiskal APBD Kota Malang</h3>
            <p style="margin:0 0 8px;font-size:12.5px;">
              <strong>Flagship Unggulan:</strong> ${derived.flagship.label} (<span class="mono">Rp ${derived.flagship.cost_bn} M</span>) ·
              <strong>Stance:</strong> ${derived.stance.label} ·
              <strong>Total Beban Janji:</strong> <span class="mono">Rp ${derived.totalCostBn} M/thn</span> (${(derived.fiscalRatio * 100).toFixed(0)}% dari realisasi Belanja Modal APBD 2025 sebesar Rp 224 M).
            </p>
            <ul style="margin:0 0 8px 18px;padding:0;font-size:12px;">
              ${derived.chosenPromises.map((p) => `<li><strong>${p.label}</strong> — estimasi Rp ${p.cost_bn} M · kelayakan fiskal ${p.feasibility}/100</li>`).join('')}
            </ul>
            <div class="callout ${derived.signalingScore >= 72 ? 'good' : 'warn'}" style="font-size:12px;">
              <strong>Verdict Signaling Game (${derived.signalingScore}/100):</strong>
              ${
                derived.totalCostBn > 340
                  ? 'Paket janji melebihi kapasitas Belanja Modal murni APBD Kota Malang (Rp 224 M) — berisiko tinggi dicap "Cheap Talk" oleh pemilih terdidik kecuali disertai skema pemangkasan belanja pegawai & KPBU.'
                  : 'Paket janji terukur terhadap kapasitas APBD Rp 2,63 T — membentuk Costly/Credible Signal yang kuat di debat publik.'
              }
            </div>
          </section>

          <!-- 3. Framework 2: Downsian & Fiorina -->
          <section class="report-sec">
            <h3>3. Framework 2 — Proyeksi Elektabilitas Downsian Spatial &amp; Fiorina Retrospective</h3>
            <p style="margin:0 0 8px;font-size:12px;color:var(--ink-secondary);">
              Parameter: Downs β=${state.spatialBeta.toFixed(1)}, Fiorina γ=${state.incGap.toFixed(2)}×, Awareness=${state.awarenessBeta.toFixed(2)} ·
              Platform (0–100): Banjir ${state.platform.banjir} · Pangan ${state.platform.pangan} · Pasar/Parkir ${state.platform.pasar_parkir} · Dana RT ${state.platform.dana_rt} · UMKM/Kerja ${state.platform.umkm_kerja}.
            </p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Kecamatan</th><th>Efek Domisili</th><th>Resonansi Isu</th><th>Suara Anda</th><th>Share</th><th>Aktivasi Golput</th></tr></thead>
                <tbody>
                  ${spatial.rows
                    .map(
                      (r) => `<tr>
                      <td><strong>${r.name}</strong></td>
                      <td style="font-size:11.5px;">${r.domicileTag}</td>
                      <td class="mono">${r.resonancePct}%</td>
                      <td class="mono">${FMT.format(r.candVotes)}</td>
                      <td class="mono ${r.candSharePct >= 50 ? 'text-emerald' : 'text-crimson'}"><strong>${r.candSharePct}%</strong></td>
                      <td class="mono">+${FMT.format(r.golputMobilized)}</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </section>

          <!-- 4. Framework 3: Colonel Blotto & Nash -->
          <section class="report-sec">
            <h3>4. Framework 3 — Alokasi Sumber Daya Colonel Blotto vs Nash Best Response</h3>
            <p style="margin:0 0 8px;font-size:12.5px;">
              Strategi Lawan: <strong>${state.oppStrat}</strong> · Perolehan Alokasi Anda: <strong class="mono">${blotto.mySharePct}% (${FMT.format(blotto.myTot)} suara)</strong> vs
              <strong>Nash Best Response: <span class="mono text-emerald">${blotto.nashSharePct}%</span></strong> (potensi penghematan/tambahan <strong class="mono">+${FMT.format(blotto.efficiencyGap)} suara</strong> tanpa tambah dana).
            </p>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Kecamatan</th><th>Alokasi Anda</th><th>Alokasi Lawan</th><th>Nash Best Optimal</th><th>Share Proyeksi</th></tr></thead>
                <tbody>
                  ${blotto.rows
                    .map(
                      (r) => `<tr>
                      <td><strong>${r.name}</strong></td>
                      <td class="mono">${r.myBudget}%</td>
                      <td class="mono">${r.oppBudget}%</td>
                      <td class="mono text-emerald"><strong>${blotto.nashBest[r.id]}%</strong></td>
                      <td class="mono">${r.myShare}%</td>
                    </tr>`
                    )
                    .join('')}
                </tbody>
              </table>
            </div>
          </section>

          <!-- 5. Framework 4: Koalisi / Pileg -->
          <section class="report-sec">
            <h3>5. Framework 4 — ${isPilegRole ? `Sainte-Laguë & Kompetisi Internal (${dist.dapil})` : 'Struktur Koalisi MK 60/2024, Shapley-Shubik & Veto Players'}</h3>
            ${
              !isPilegRole
                ? `<p style="margin:0 0 8px;font-size:12.5px;">
                    <strong>Poros Koalisi Anda:</strong> ${state.coalition.join(', ') || 'Belum dipilih'} ·
                    <strong>Total:</strong> <span class="mono">${FMT.format(coalitionImpact.base.votes)} suara (${coalitionImpact.base.votePct}%)</span> ·
                    <strong class="mono">${coalitionImpact.base.seats}/45 kursi DPRD</strong> (${coalitionImpact.base.gov}).<br />
                    <strong>Partai Veto Tiket MK 60:</strong> ${coalitionImpact.vetoMK60List.join(', ') || 'Tidak ada veto tunggal'} ·
                    <strong>Partai Veto Mayoritas DPRD (≥23k):</strong> ${coalitionImpact.vetoMajorityList.join(', ') || (coalitionImpact.base.seats >= 23 ? 'Surplus aman' : `Kurang ${coalitionImpact.seatsToMajority} kursi untuk mayoritas`)}.
                  </p>`
                : `<p style="margin:0 0 8px;font-size:12.5px;">
                    <strong>Dapil &amp; Partai:</strong> ${dist.dapil} (${dist.name}) — ${state.pilegParty} ·
                    <strong>Proyeksi Kursi Partai:</strong> <span class="mono">${simAlloc.seats[state.pilegParty] || 0} kursi</span> (Cutoff Kursi #${dist.seats_dprd}: <span class="mono">${FMT.format(Math.round(simAlloc.cutoff))}</span>) ·
                    <strong>Target Suara Personal:</strong> <span class="mono">${FMT.format(state.pilegPersonalVotes)}</span> → Peringkat <strong>#${intra.rank}</strong> (<strong>${intra.status}</strong>).
                  </p>`
            }
          </section>

          <!-- 6. Action Plan 90 Hari -->
          <section class="report-sec" style="margin-bottom:0;">
            <h3>6. Rekomendasi Aksi Taktis 90 Hari (${roleObj.label})</h3>
            <ol style="margin:0 0 0 18px;padding:0;font-size:12.5px;">
              ${actionPlan.map((a) => `<li style="margin-bottom:5px;">${a}</li>`).join('')}
            </ol>
          </section>
        </div>
      </div>
    </div>
  `;
}
