// Mock data + generators for CardioVision. Replace with real API later.

export function generateECG(samples = 600, hr = 72): { t: number; v: number }[] {
  const fs = 250; // Hz
  const rrSec = 60 / hr;
  const data: { t: number; v: number }[] = [];
  for (let i = 0; i < samples; i++) {
    const t = i / fs;
    const phase = (t % rrSec) / rrSec;
    let v = 0;
    // P wave
    v += 0.1 * Math.exp(-Math.pow((phase - 0.15) / 0.025, 2));
    // Q
    v += -0.15 * Math.exp(-Math.pow((phase - 0.28) / 0.01, 2));
    // R spike
    v += 1.2 * Math.exp(-Math.pow((phase - 0.31) / 0.012, 2));
    // S
    v += -0.25 * Math.exp(-Math.pow((phase - 0.34) / 0.015, 2));
    // T wave
    v += 0.3 * Math.exp(-Math.pow((phase - 0.55) / 0.05, 2));
    // baseline noise
    v += (Math.random() - 0.5) * 0.04;
    data.push({ t: +t.toFixed(3), v: +v.toFixed(4) });
  }
  return data;
}

export function detectPeaks(signal: { t: number; v: number }[], threshold = 0.7) {
  const peaks: { t: number; v: number; idx: number }[] = [];
  for (let i = 2; i < signal.length - 2; i++) {
    const s = signal[i];
    if (
      s.v > threshold &&
      s.v > signal[i - 1].v &&
      s.v > signal[i + 1].v &&
      s.v > signal[i - 2].v &&
      s.v > signal[i + 2].v
    ) {
      peaks.push({ ...s, idx: i });
    }
  }
  return peaks;
}

export const heartRateTimeline = Array.from({ length: 24 }, (_, i) => ({
  hour: `${i.toString().padStart(2, "0")}:00`,
  bpm: 62 + Math.round(Math.sin(i / 3) * 8 + Math.random() * 6),
}));

export const weeklyTrend = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d, i) => ({
  day: d,
  avg: 68 + Math.round(Math.sin(i) * 4 + Math.random() * 3),
  max: 128 + Math.round(Math.random() * 20),
  min: 52 + Math.round(Math.random() * 6),
}));

export const recentAnalyses = [
  { id: "AN-2041", date: "2026-07-05", patient: "J. Alvarez", bpm: 74, status: "Normal", risk: "low" },
  { id: "AN-2040", date: "2026-07-05", patient: "M. Chen", bpm: 112, status: "Tachycardia", risk: "medium" },
  { id: "AN-2039", date: "2026-07-04", patient: "S. Patel", bpm: 58, status: "Bradycardia", risk: "medium" },
  { id: "AN-2038", date: "2026-07-04", patient: "R. Ito", bpm: 71, status: "Normal", risk: "low" },
  { id: "AN-2037", date: "2026-07-03", patient: "L. Novak", bpm: 96, status: "Atrial Fibrillation", risk: "high" },
] as const;

export const reports = [
  { id: "RPT-9021", title: "Holter 24h – J. Alvarez", date: "2026-07-05", size: "2.4 MB", type: "PDF" },
  { id: "RPT-9020", title: "Resting ECG – M. Chen", date: "2026-07-05", size: "812 KB", type: "PDF" },
  { id: "RPT-9019", title: "Stress Test – S. Patel", date: "2026-07-04", size: "3.1 MB", type: "PDF" },
  { id: "RPT-9018", title: "Rhythm Strip – R. Ito", date: "2026-07-04", size: "540 KB", type: "CSV" },
  { id: "RPT-9017", title: "Full analysis – L. Novak", date: "2026-07-03", size: "4.7 MB", type: "PDF" },
];

export const uploads = [
  { name: "patient_2041_lead_ii.csv", size: "1.2 MB", uploaded: "2m ago", status: "processed" },
  { name: "holter_24h_alvarez.mat", size: "18.4 MB", uploaded: "1h ago", status: "processed" },
  { name: "stress_test_patel.txt", size: "820 KB", uploaded: "yesterday", status: "processed" },
];
