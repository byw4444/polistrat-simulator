# PoliStrat Game Theory Simulator — Kota Malang

Aplikasi web mandiri (standalone) untuk **Asesmen Interaktif & Simulasi Game Theory Pilkada (Pilwali) dan Pileg (DPR/DPRD)** berbasis data riil Kota Malang 2024–2026 (KPU, BPS, Perda APBD 2026, BPBD).

- **Live Simulator:** https://byw4444.github.io/polistrat-simulator/
- **Dashboard Intelijen Politik Utama:** https://byw4444.github.io/polistrat-malang/

## Kerangka Keilmuan yang Terintegrasi
1. **Signaling Game & Audit Kredibilitas Fiskal** (*Spence 1973; Crawford–Sobel 1982*) — Menguji konsistensi janji kampanye terhadap realitas Belanja Modal APBD Kota Malang (Rp 224 M / 8,54%).
2. **Downsian Spatial Voting & Fiorina Retrospective Voting** (*Downs 1957; Fiorina 1981*) — Dengan bobot kustom (`β`, `γ`, `awareness`) dan penjelasan diagnostik real-time.
3. **Colonel Blotto Game & Nash Best Response** (*Borel 1921; Tullock CSF*) — Optimasi alokasi logistik kampanye di 5 kecamatan Kota Malang terhadap strategi lawan.
4. **Cooperative Game Theory & Sistem Pemilu** — *Shapley-Shubik / Banzhaf Power Index* + simulasi syarat **MK No. 60/2024 (7,5%)** untuk Pilkada, serta **Sainte-Laguë exact 45/45 kursi** & *Intraparty Open-List Competition (Carey & Shugart 1995)* untuk Pileg.

## Pengembangan Lokal
```bash
npm install
npm run dev
npm run build
```
