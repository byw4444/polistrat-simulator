/**
 * Rich Scientific Metadata, Verified 2024 KPU/KPK Campaign Finance Benchmarks,
 * Putra Daerah (Domicile) Model, Thematic SVG Icons, and Comprehensive Framework Guides
 * for PoliStrat Game Theory Simulator — Kota Malang.
 */

export const DOMICILE_OPTIONS = [
  {
    id: 'asli_malang',
    label: 'Asli / Domisili Kota Malang (Putra Daerah)',
    short: 'Putra Daerah Kota Malang',
    badge: 'Bonus Loyalitas Lokal',
    homeBoost: 0.22,
    outsiderPenalty: 0,
    awarenessDelta: 5,
    credibilityDelta: 4,
    desc: 'Memiliki ikatan kultural Arek Malang, jejaring keluarga/alumni lokal, dan efek "Friends-and-Neighbors Voting" (V.O. Key, 1949) yang kuat di kecamatan asal.',
  },
  {
    id: 'malang_raya',
    label: 'Malang Raya (Kab. Malang / Kota Batu)',
    short: 'Malang Raya (Kab. Malang/Batu)',
    badge: 'Netral / Akrab Kultural',
    homeBoost: 0,
    outsiderPenalty: 0.02,
    awarenessDelta: 0,
    credibilityDelta: 1,
    desc: 'Akrab dengan kultur Arek Malang dan isu aglomerasi, namun tidak memiliki basis RT/RW bawaan di satu kecamatan Kota Malang sehingga perlu kelurahan jangkar.',
  },
  {
    id: 'jatim_luar',
    label: 'Luar Malang Raya (Prov. Jawa Timur)',
    short: 'Luar Malang Raya (Jatim)',
    badge: 'Risiko Narasi Orang Luar',
    homeBoost: 0,
    outsiderPenalty: 0.09,
    awarenessDelta: -6,
    credibilityDelta: -4,
    desc: 'Rentan diserang isu "bukan putra daerah" di kantong tradisional (Kedungkandang & Sukun); perlu wakil/koordinator lokal kuat dan penetrasi kampus/urban.',
  },
  {
    id: 'nasional',
    label: 'Luar Jawa Timur / Nasional / Diaspora',
    short: 'Pendatang / Nasional',
    badge: 'Penalti "Calon Parasut"',
    homeBoost: 0,
    outsiderPenalty: 0.15,
    awarenessDelta: -11,
    credibilityDelta: -7,
    desc: 'Menghadapi skeptisisme lokal tinggi di akar rumput; wajib menonjolkan kapasitas teknokratis/jejaring pusat, pasangan asli Malang, dan logistik sosialisasi intensif.',
  },
];

export const KECAMATAN_HOME_NOTES = {
  klojen: {
    name: 'Klojen',
    profile: 'Pusat kota, kelas menengah mapan, pedagang Pasar Besar & diaspora sejarah Malang. Kuat dalam legitimasi simbolik & media, namun DPT terkecil (75,6rb).',
  },
  blimbing: {
    name: 'Blimbing',
    profile: 'Koridor utara urban-komersial & titik rawan banjir tertinggi (Purwodadi, Sutoyo, Blimbing). Basis krusial untuk menyerang celah kinerja petahana.',
  },
  kedungkandang: {
    name: 'Kedungkandang',
    profile: 'Lumbung DPT terbesar (161,8rb), kultur Nahdliyin/akar rumput kuat & area pertumbuhan timur (Sawojajar–Wonokoyo). Efek putra daerah paling terasa di sini.',
  },
  sukun: {
    name: 'Sukun',
    profile: 'Lumbung DPT terbesar kedua (158,3rb), padat pekerja/buruh & ibu rumah tangga. Kedekatan personal di level RW/RT sangat menentukan konversi suara.',
  },
  lowokwaru: {
    name: 'Lowokwaru',
    profile: 'Battleground paling sengit (margin Pilwali 2024 hanya 5,2%!), kawasan kampus UB/UM/UIN & kantong Gen Z/Milenial terbesar. Kuat untuk pemilih rasional.',
  },
};

/**
 * Verified 2024 KPU Campaign Finance Data + East Java & National Benchmarks
 * Sources:
 * - LPSDK Pilwali Kota Malang 2024 (KPU Kota Malang / Radar Malang, 1 Nov 2024)
 * - Audit KAP LPPDK Kab. Malang 2024 (Pengumuman KPU Kab. Malang No. 795/PL.02.5-Pu/3507/2024, Des 2024)
 * - Bawaslu RI & KPU LADK/LPPDK Kab/Kota Nasional + Kajian Litbang KPK Biaya Politik Pilkada (Rp 20-30 M)
 * - Kemenkeu & LPEM UI Estimasi Biaya Caleg DPRD Kab/Kota 2024 (Rp 200-500 Jt)
 */
export const CAMPAIGN_FINANCE_BENCHMARKS = {
  pilkada: {
    unit: 'Miliar',
    unitShort: 'M',
    min: 0.2,
    max: 30.0,
    step: 0.2,
    defaultVal: 3.0,
    kpu_malang_2024: [
      { name: 'Wahyu–Ali (WALI · Menang 49,62%)', amount: 0.99, detail: 'Rp 991 Jt (Rp 513 Jt uang + Rp 478 Jt barang/APK — LPSDK KPU Kota Malang Nov 2024)', color: '#13293d' },
      { name: 'M. Anton–Dimyati (ABADI · 32,66%)', amount: 0.95, detail: 'Rp 946 Jt (Rp 700 Jt uang + Rp 246 Jt barang/APK — LPSDK KPU Kota Malang Nov 2024)', color: '#15803d' },
      { name: 'Heri–Ganis (HC-Ganis · 17,72%)', amount: 0.20, detail: 'Rp 200 Jt (100% uang pribadi paslon — LPSDK KPU Kota Malang Nov 2024)', color: '#dc2626' },
    ],
    benchmarks: [
      {
        id: 'malang_kpu',
        label: 'Rata-rata Laporan Resmi KPU Kota Malang 2024',
        amount: 0.71,
        source: 'LPSDK 3 Paslon KPU Kota Malang (Nov 2024)',
        note: 'Rata-rata dari Rp 991 Jt, Rp 946 Jt & Rp 200 Jt. Mayoritas hanya mencatat sebagian dana di RKDK.',
      },
      {
        id: 'nasional_kpu',
        label: 'Rata-rata Laporan Resmi KPU Kab/Kota Nasional',
        amount: 1.85,
        source: 'Agregat Pelaporan RKDK Kab/Kota KPU & Bawaslu',
        note: 'Rentang pelaporan formal di rekening khusus dana kampanye (RKDK) tingkat Kab/Kota se-Indonesia.',
      },
      {
        id: 'jatim_kpu',
        label: 'Rata-rata Laporan Resmi Pilkada Kab/Kota Jawa Timur',
        amount: 2.28,
        source: 'Komparasi LPPDK Kota/Kab Jatim 2024 (incl. Audit KAP Kab. Malang Rp 1–6 M)',
        note: 'Kompetisi urban/padat DPT di Jawa Timur memiliki belanja APK & pertemuan tatap muka di atas rata-rata nasional.',
      },
      {
        id: 'malang_real',
        label: 'Estimasi Biaya Lapangan Efisien Pilwali Kota Malang',
        amount: 10.0,
        source: 'Model Operasional 1.188 TPS × Saksi, Survei, Digital & 4.294 RT',
        note: 'Kebutuhan riil terukur tanpa politik uang: saksi 1.188 TPS, konsolidasi 57 kelurahan, 3 gelombang survei, produksi media.',
      },
      {
        id: 'nasional_kpk',
        label: 'Realitas Ongkos Politik Pilkada Kab/Kota (Kajian KPK)',
        amount: 25.0,
        source: 'Studi Litbang KPK & Kemendagri (Rentang Rp 20–30 Miliar)',
        note: 'Batas kewaspadaan: belanja >Rp 20 M melampaui kemampuan harta rata-rata Cakada (LHKPN Rp 6,7 M) & memicu risiko ketergantungan sponsor/korupsi.',
      },
    ],
  },
  pileg: {
    unit: 'Juta',
    unitShort: 'Jt',
    min: 50,
    max: 3000,
    step: 25,
    defaultVal: 450,
    kpu_malang_2024: [
      { name: 'Caleg Berbasis Modal Sosial/Komunitas', amount: 150, detail: 'Rp 100–200 Jt (APK terfokus, jejaring ormas/kampus, kanvasing organik)', color: '#0f766e' },
      { name: 'Rata-rata Caleg Terpilih DPRD Kota Malang', amount: 450, detail: 'Rp 350–550 Jt (target 3.500–6.000 suara personal di 1 dapil/kecamatan)', color: '#13293d' },
      { name: 'Caleg Petahana / High-Budget Dapil Gemuk', amount: 1200, detail: 'Rp 1,0–1,5 M (Lowokwaru/Kedungkandang/Sukun, saksi penuh & jaringan RT)', color: '#b45309' },
    ],
    benchmarks: [
      {
        id: 'malang_dprd',
        label: 'Rata-rata Kompetitif Caleg DPRD Kota Malang 2024',
        amount: 450,
        source: 'Estimasi Dapil Kota Malang (9–11 Kursi / 200–300 TPS per Dapil)',
        note: 'Mencakup APK dapil, pertemuan 30–60 titik RT/RW, saksi TPS mandiri, dan tim inti dapil.',
      },
      {
        id: 'nasional_kemenkeu',
        label: 'Rata-rata Nasional Caleg DPRD Kab/Kota (Kemenkeu/LPEM UI)',
        amount: 350,
        source: 'Asumsi Kemenkeu & LPEM UI Pemilu 2024 (Rp 200–500 Juta)',
        note: 'Untuk DPRD Provinsi Rp 700 Jt–1,5 M; DPR RI Rp 1–4 M.',
      },
      {
        id: 'jatim_dprd',
        label: 'Rata-rata Caleg Terpilih DPRD Kota/Kab Jawa Timur',
        amount: 650,
        source: 'Komparasi Dapil Urban Jawa Timur (Malang, Surabaya, Sidoarjo, Gresik)',
        note: 'Persaingan internal open-list yang ketat di Jawa Timur mendorong kebutuhan logistik 1,5–2× asumsi dasar.',
      },
      {
        id: 'nasional_kpk',
        label: 'Batas Atas Biaya Politik Legislatif Daerah (Kajian KPK)',
        amount: 1500,
        source: 'Studi Biaya Politik Legislatif KPK (Rp 300 Jt – Rp 6 M lintas tingkatan)',
        note: 'Di atas Rp 1,5 M untuk kursi DPRD Kota memunculkan risiko break-even point tidak rasional terhadap gaji resmi.',
      },
    ],
  },
};

export function evaluateFinancialPosition(amount, isPilegRole) {
  if (!isPilegRole) {
    // amount is in Miliar Rp
    const vsMalangKpu = Math.round((amount / 0.71) * 100);
    const vsJatimKpu = Math.round((amount / 2.28) * 100);
    const vsNatKpu = Math.round((amount / 1.85) * 100);
    const vsKpkReal = Math.round((amount / 25.0) * 100);
    let tier = 'Kompetitif Terukur (Efisien)';
    let badgeClass = 'badge-emerald';
    let awarenessBonus = 2;
    let budgetEfficiency = 1.0;
    let advice =
      'Modal Anda melampaui laporan resmi LPSDK Pilwali Malang 2024 (Rp 0,71 M) & setara rata-rata LPPDK Jawa Timur (Rp 2,28 M), namun tetap di bawah biaya tinggi versi KPK (Rp 25 M). Ideal untuk kampanye presisi berbasis data, digital, dan saksi selektif di battleground.';
    if (amount < 1.0) {
      tier = 'Lean / Minimalis (Wajib Viral & Modal Sosial)';
      badgeClass = 'badge-amber';
      awarenessBonus = -6;
      budgetEfficiency = 0.88;
      advice =
        'Modal di bawah Rp 1 M (setara atau di bawah LPSDK resmi WALI Rp 991 Jt / ABADI Rp 946 Jt). Sangat menantang untuk biaya operasional riil 1.188 TPS; wajib mengandalkan relawan organik, mesin partai yang membiayai diri sendiri, dan viralitas digital.';
    } else if (amount >= 8.0 && amount <= 18.0) {
      tier = 'Siap Tempur Penuh (Full-Field Operational)';
      badgeClass = 'badge-emerald';
      awarenessBonus = 6;
      budgetEfficiency = 1.08;
      advice =
        'Modal Anda (Rp ' + amount.toFixed(1) + ' M) berada di zona optimal biaya riil operasional Pilwali Kota Malang (Rp 8–15 M) untuk menutup saksi 1.188 TPS, survei berkala, dan blitz digital tanpa masuk zona pemborosan transaksional.';
    } else if (amount > 18.0) {
      tier = 'High-Cost Warning (Zona Risiko Sponsor/KPK)';
      badgeClass = 'badge-crimson';
      awarenessBonus = 8;
      budgetEfficiency = 1.04;
      advice =
        'Modal Rp ' + amount.toFixed(1) + ' M mendekati/memasuki rentang biaya politik tinggi kajian KPK (Rp 20–30 M). Waspadai risiko audit LPPDK, ketergantungan pada pemodal/cukong, dan diminishing returns jika belanja tidak berbasis target kelurahan.';
    }
    return {
      formatted: `Rp ${amount.toFixed(1).replace('.', ',')} Miliar`,
      tier,
      badgeClass,
      awarenessBonus,
      budgetEfficiency,
      vsMalangKpu,
      vsJatimKpu,
      vsNatKpu,
      vsKpkReal,
      advice,
    };
  }

  // Pileg: amount is in Juta Rp
  const vsMalang = Math.round((amount / 450) * 100);
  const vsJatim = Math.round((amount / 650) * 100);
  const vsNat = Math.round((amount / 350) * 100);
  let tier = 'Kompetitif Dapil Kota Malang';
  let badgeClass = 'badge-emerald';
  let awarenessBonus = 2;
  let budgetEfficiency = 1.0;
  let advice =
    'Modal berada pada rentang kompetitif DPRD Kota Malang (Rp 350–700 Jt), melampaui asumsi dasar Kemenkeu (Rp 350 Jt) dan cukup untuk APK tertarget, pertemuan warga di 3–4 kelurahan kunci, serta pengawalan saksi.';
  if (amount < 250) {
    tier = 'Sangat Hemat (Andalkan Modal Sosial / Komunitas)';
    badgeClass = 'badge-amber';
    awarenessBonus = -5;
    budgetEfficiency = 0.90;
    advice =
      'Modal di bawah rata-rata Kemenkeu (Rp 350 Jt) & DPRD Kota Malang (Rp 450 Jt). Fokuskan 100% energi pada 2–3 kelurahan padat dengan basis komunitas/ormas/kampus organik — hindari perang baliho mahal.';
  } else if (amount > 1200) {
    tier = 'Over-Capitalized (Waspada Efisiensi & ROI)';
    badgeClass = 'badge-crimson';
    awarenessBonus = 6;
    budgetEfficiency = 1.05;
    advice =
      'Modal di atas Rp 1,2 M mendekati batas atas biaya DPRD Kota versi kajian KPK (Rp 1,5 M). Pastikan dana dialihkan ke sistem saksi, data pemilih by-name, dan bukan belanja sporadis yang rawan kanibalisasi internal.';
  }
  return {
    formatted: amount >= 1000 ? `Rp ${(amount / 1000).toFixed(2).replace('.', ',')} Miliar` : `Rp ${amount} Juta`,
    tier,
    badgeClass,
    awarenessBonus,
    budgetEfficiency,
    vsMalangKpu: vsMalang,
    vsJatimKpu: vsJatim,
    vsNatKpu: vsNat,
    vsKpkReal: Math.round((amount / 1500) * 100),
    advice,
  };
}

/**
 * Custom Crisp SVG Visual Icons for 6 Candidate Personas
 */
export const PERSONA_ICONS = {
  politisi: {
    bg: '#fef2f2',
    fg: '#b91c1c',
    border: '#fecaca',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V11l7-5 7 5v10"/><path d="M9 21v-6h6v6"/><path d="M12 3v3"/><circle cx="12" cy="11" r="1.4" fill="currentColor"/></svg>`,
  },
  ekonom: {
    bg: '#f0fdfa',
    fg: '#0f766e',
    border: '#99f6e4',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/><path d="M16 7h4v4"/></svg>`,
  },
  profesional: {
    bg: '#eff6ff',
    fg: '#1d4ed8',
    border: '#bfdbfe',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/><path d="M10 13v2h4v-2"/></svg>`,
  },
  birokrat: {
    bg: '#f1f5f9',
    fg: '#334155',
    border: '#cbd5e1',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h18L12 3 3 10z"/><path d="M5 10v9"/><path d="M9.5 10v9"/><path d="M14.5 10v9"/><path d="M19 10v9"/><path d="M3 19h18"/></svg>`,
  },
  ormas: {
    bg: '#ecfdf5',
    fg: '#15803d',
    border: '#bbf7d0',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-2.5 2.5-5 4.5-5 7.5V20h10v-9.5C17 7.5 14.5 5.5 12 3z"/><path d="M4 20h16"/><path d="M9.5 20v-4a2.5 2.5 0 0 1 5 0v4"/><path d="M12 3V1.5"/></svg>`,
  },
  aktivis: {
    bg: '#fffbeb',
    fg: '#b45309',
    border: '#fde68a',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h2l6 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M16 8.5a4.5 4.5 0 0 1 0 7"/><path d="M19 6a8 8 0 0 1 0 12"/></svg>`,
  },
};

/**
 * Custom Thematic SVG Visual Icons for Campaign Promises & Flagship Programs
 */
export const PROMISE_ICONS = {
  pr_banjir: {
    bg: '#e0f2fe',
    fg: '#0369a1',
    label: 'Infrastruktur & Drainase',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.7l5.2 6.6a6.5 6.5 0 1 1-10.4 0L12 2.7z"/><path d="M3 20c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5"/></svg>`,
  },
  pr_pasar: {
    bg: '#f0fdfa',
    fg: '#0f766e',
    label: 'Pasar Rakyat & Infrastruktur',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 11.5V20h14v-8.5"/><path d="M10 20v-5h4v5"/></svg>`,
  },
  pr_pangan: {
    bg: '#fffbeb',
    fg: '#b45309',
    label: 'Pangan & Sembako HET',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16l-1.5 8a2 2 0 0 1-2 1.6h-9a2 2 0 0 1-2-1.6L4 11z"/><path d="M8 11l2.5-6"/><path d="M16 11l-2.5-6"/><path d="M9 15h6"/></svg>`,
  },
  pr_danart: {
    bg: '#ecfdf5',
    fg: '#15803d',
    label: 'Anggaran Uang & Dana RT',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 10h.01M18 14h.01"/></svg>`,
  },
  pr_umkm: {
    bg: '#eff6ff',
    fg: '#1d4ed8',
    label: 'UMKM & Lapangan Kerja',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="8" width="20" height="12" rx="2"/><path d="M8 8V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M7 15l3-3 2.5 2.5L17 10"/></svg>`,
  },
  pr_brt: {
    bg: '#e0f2fe',
    fg: '#0284c7',
    label: 'Transportasi & Parkir',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/><path d="M6 17v2.5M18 17v2.5"/></svg>`,
  },
  pr_seragam: {
    bg: '#f5f3ff',
    fg: '#6d28d9',
    label: 'Pendidikan & Beasiswa',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3L2 8l10 5 10-5-10-5z"/><path d="M6 10.5V16c0 1.8 2.7 3 6 3s6-1.2 6-3v-5.5"/><path d="M22 8v6"/></svg>`,
  },
  pr_apbd: {
    bg: '#fef2f2',
    fg: '#b91c1c',
    label: 'Reformasi Fiskal APBD',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v10h10A10 10 0 1 1 12 2z"/><path d="M15 2.5A10 10 0 0 1 21.5 9H15V2.5z"/></svg>`,
  },
  fl_drainase: {
    bg: '#e0f2fe',
    fg: '#0369a1',
    label: 'Flagship Infrastruktur',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 17h18"/><path d="M5 17V9l7-4 7 4v8"/><path d="M9 17v-5h6v5"/><path d="M2 21c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5"/></svg>`,
  },
  fl_pasarmurah: {
    bg: '#fffbeb',
    fg: '#b45309',
    label: 'Flagship Pangan & Pasar',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l1.5-4h15L21 8"/><path d="M4 10v10h16V10"/><circle cx="12" cy="15" r="2.5"/><path d="M3 8a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/></svg>`,
  },
  fl_malangkerja: {
    bg: '#eff6ff',
    fg: '#1d4ed8',
    label: 'Flagship Kerja & Digital',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/><path d="M8 12l2.5-2.5L13 12l3.5-3.5"/></svg>`,
  },
  fl_rttransparan: {
    bg: '#ecfdf5',
    fg: '#15803d',
    label: 'Flagship Dana RT',
    svg: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 5 0c0 2-3.5 2-3.5 4"/><path d="M12 17h.01"/></svg>`,
  },
};

export function renderIconBadge(iconObj, size = 34) {
  if (!iconObj) return '';
  return `<span class="visual-icon-badge" title="${iconObj.label || ''}" style="width:${size}px;height:${size}px;background:${iconObj.bg};color:${iconObj.fg};border-color:${iconObj.border || iconObj.fg + '33'};">
    ${iconObj.svg}
  </span>`;
}

/**
 * Comprehensive 4 Framework Reference Cards (Rendered at the BOTTOM of Simulator Workspace)
 */
export const FRAMEWORK_GUIDES = [
  {
    num: 'Framework 1',
    title: 'Signaling Game & Audit Kredibilitas',
    authors: 'Michael Spence (1973) · Crawford & Sobel (1982)',
    accent: 'var(--civic-navy)',
    maksud:
      'Model teori permainan dengan informasi asimetris yang membedakan antara "Costly/Credible Signal" (janji realistis yang didukung kapasitas fiskal & rekam jejak) dan "Cheap Talk" (janji muluk tanpa dasar anggaran yang tidak dipercaya pemilih kritis).',
    tujuan:
      'Menguji apakah paket janji kampanye, program unggulan, latar belakang kandidat, dan status domisili Anda masuk akal secara APBD Kota Malang (Belanja Modal 2025 = Rp 224 M / 8,54%) sebelum dipresentasikan di debat publik.',
    indikator:
      'Signaling Credibility Score (0–100), Rasio Beban Janji vs Belanja Modal APBD (%), Kredibilitas Fiskal Profil, dan Faktor Domisili/Putra Daerah.',
    dampak:
      'Skor ≥72 membangun kepercayaan segmen rasional (Lowokwaru, Klojen, media nasional) dan kebal serangan "omong kosong". Skor <72 membuka celah counter-attack lawan di debat dan menurunkan konversi swing voters.',
  },
  {
    num: 'Framework 2',
    title: 'Downsian Spatial & Fiorina Retrospective Voting',
    authors: 'Anthony Downs (1957) · Morris Fiorina (1981)',
    accent: 'var(--civic-emerald)',
    maksud:
      'Menggabungkan teori kedekatan kebijakan pemilih (Downsian: pemilih memilih kandidat yang paling dekat dengan preferensi median voter) dan evaluasi kinerja masa lalu petahana (Fiorina: pemilih menghukum petahana jika terjadi kegagalan layanan publik seperti 298 titik banjir).',
    tujuan:
      'Memproyeksikan perolehan suara di 5 kecamatan Kota Malang, mengukur tingkat resonansi tiap isu, dan mensimulasikan berapa banyak pemilih Golput (35,36% atau 234rb suara) yang berhasil diaktifkan.',
    indikator:
      'Skor Prioritas Isu (0–100), Resonansi Isu per Kecamatan (%), Sensitivitas Downs (β), Hukuman Petahana Fiorina (γ), Awareness, Bonus Putra Daerah, dan Proyeksi Elektabilitas (%).',
    dampak:
      'Menunjukkan secara presisi isu mana yang paling efektif menggeser swing voters di tiap kecamatan dan seberapa besar kerentanan petahana bisa dikonversi menjadi suara riil.',
  },
  {
    num: 'Framework 3',
    title: 'Colonel Blotto Game & Nash Best Response',
    authors: 'Émile Borel (1921) · John Nash (1950) · Gordon Tullock CSF',
    accent: 'var(--civic-amber)',
    maksud:
      'Permainan strategis alokasi sumber daya terbatas (total 100% anggaran, timses, saksi, iklan, logistik) di 5 medan tempur simultan (5 kecamatan Kota Malang) melawan alokasi sumber daya kandidat lawan.',
    tujuan:
      'Mencegah pemborosan biaya kampanye (misalnya menumpuk anggaran di wilayah yang sudah pasti kalah/menang telak) dan menemukan titik Nash Best Response untuk memaksimalkan total suara.',
    indikator:
      'Persentase Alokasi per Kecamatan (0–60%, total 100%), Tullock Contest Exponent (r), Fokus Swing vs Golput, Incumbent Floor, Nash Best Allocation (%), dan Efficiency Gap (potensi tambahan suara).',
    dampak:
      'Menggeser anggaran menuju komposisi Nash Best Response dapat menambah ribuan hingga puluhan ribu suara tanpa perlu menambah 1 rupiah pun total dana kampanye.',
  },
  {
    num: 'Framework 4',
    title: 'Cooperative Game Theory & Sistem Pemilu',
    authors: 'Shapley & Shubik (1954) · Banzhaf (1965) · Sainte-Laguë (1910) · Carey & Shugart (1995)',
    accent: 'var(--signal-crimson)',
    maksud:
      'Mengukur kekuatan tawar riil (pivotal power) tiap partai dalam membentuk koalisi pemenang & mayoritas DPRD (Pilkada), serta memodelkan konversi suara menjadi kursi dan kompetisi internal antar-caleg separtai (Pileg Open-List).',
    tujuan:
      'Untuk Pilkada: merancang poros koalisi lolos MK No. 60/2024 (≥7,5% = 37.792 suara) & mengamankan ≥23/45 kursi DPRD tanpa terjebak veto satu partai. Untuk Pileg: menghitung suara aman kursi Sainte-Laguë & mencegah kanibalisasi internal.',
    indikator:
      'Indeks Shapley-Shubik (%), Indeks Banzhaf (%), Bonus Tawar (%), Status Veto Player, Quotient & Cutoff Sainte-Laguë, serta Peringkat Internal Caleg.',
    dampak:
      'Menghindari koalisi gemuk yang boros mahar politik namun rapuh secara veto, atau kekalahan tipis caleg akibat salah membaca kursi terakhir (cutoff) dan rival separtai.',
  },
];

/**
 * Hover Tooltips for Framework 4 Tables (Pilkada & Pileg)
 */
export const TABLE_COL_TOOLTIPS = {
  partai: 'Nama & logo resmi partai politik pemilik kursi DPRD Kota Malang hasil Pemilu 2024.',
  suara2024: 'Total suara sah Pileg DPRD Kota Malang 2024 (basis syarat pendaftaran Pilwali MK No. 60/2024 sebesar 7,5% = 37.792 suara).',
  kursi: 'Jumlah kursi resmi di DPRD Kota Malang periode 2024–2029 (total 45 kursi; mayoritas efektif pemerintahan = ≥23 kursi).',
  shapley: 'Shapley-Shubik Power Index (%): Peluang sebuah partai menjadi penentu terakhir (pivotal) yang membuat sebuah koalisi menembus mayoritas ≥23 kursi DPRD dari seluruh kemungkinan urutan koalisi. Makin tinggi %, makin besar daya tawar politiknya.',
  banzhaf: 'Banzhaf Power Index (%): Mengukur seberapa sering suatu partai bisa membatalkan kemenangan koalisi (swing vote) jika ia keluar dari koalisi mayoritas. Mengukur kekuatan veto murni tanpa melihat urutan bergabung.',
  bonusTawar: 'Selisih antara Daya Tawar Riil (Shapley-Shubik %) dikurangi proporsi kursi aslinya (Kursi/45). Nilai positif (+) artinya partai punya daya tawar "lebih mahal" dari jumlah kursinya (kingmaker); negatif (−) berarti daya tawarnya lebih kecil dari porsi kursinya.',
  mk60: 'Putusan MK No. 60/PUU-XXII/2024: Di Kota Malang (DPT 500rb–1jt), ambang batas usung calon adalah 7,5% suara sah (37.792 suara). 5 partai terbesar bisa mengusung sendiri; 4 partai lain wajib berkoalisi.',
  dampakKoalisi: 'Simulasi dinamis dampak partai ini terhadap poros koalisi yang sedang Anda klik di atas: apakah ia menjadi Veto Player (keluar → gagal tiket/mayoritas) atau target rekrutmen strategis untuk menembus 7,5% / 23 kursi.',
  rank: 'Urutan perolehan hasil bagi (quotient) tertinggi di Dapil. Urutan #1 s.d. jumlah kursi dapil berhak atas kursi DPRD.',
  pembagi: 'Bilangan pembagi ganjil metode Sainte-Laguë (÷1, ÷3, ÷5, ÷7, ...) sesuai UU No. 7/2017. Kursi ke-1 dibagi 1, kursi ke-2 dibagi 3, dst.',
  quotient: 'Nilai hasil bagi = Total Suara Partai ÷ Pembagi Ganjil. Nilai quotient pada kursi terakhir dapil disebut "Cutoff" (batas aman perolehan kursi).',
  statusKursi: 'KURSI = lolos mendapat kursi DPRD pada simulasi ini; RUNNER-UP = urutan tepat di bawah batas kursi (target rebutan marginal).',
};
