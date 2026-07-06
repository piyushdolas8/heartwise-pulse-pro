import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, CheckCircle2, HeartPulse, ShieldCheck } from "lucide-react";
import { EcgChart } from "@/components/ecg-chart";

export const Route = createFileRoute("/app/arrhythmia")({
  head: () => ({ meta: [{ title: "Arrhythmia Analysis · CardioVision" }] }),
  component: Arrhythmia,
});

function Arrhythmia() {
  const preds = [
    { label: "Normal sinus rhythm", value: 82, color: "var(--success)" },
    { label: "Atrial fibrillation", value: 9, color: "var(--warning)" },
    { label: "PVC", value: 6, color: "var(--warning)" },
    { label: "Ventricular tachycardia", value: 3, color: "var(--destructive)" },
  ];
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Arrhythmia analysis</h1>
        <p className="text-sm text-muted-foreground">AI-assisted rhythm classification with calibrated confidence.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-success/10 to-transparent" />
          <CardHeader className="relative flex-row items-start justify-between">
            <div>
              <CardTitle className="text-base flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-success" />
                Prediction: Normal Sinus Rhythm
              </CardTitle>
              <p className="text-xs text-muted-foreground mt-1">Model v2.3 · analyzed at 2026-07-05 08:42</p>
            </div>
            <Badge variant="outline" className="border-success/40 text-success bg-success/10 relative">Low risk</Badge>
          </CardHeader>
          <CardContent className="relative space-y-6">
            <div>
              <div className="flex items-baseline justify-between mb-1">
                <span className="text-xs text-muted-foreground">Confidence</span>
                <span className="text-sm font-semibold">82%</span>
              </div>
              <Progress value={82} className="h-2" />
            </div>
            <EcgChart height={200} showPeaks />
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Class probabilities</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {preds.map((p) => (
              <div key={p.label}>
                <div className="flex items-center justify-between text-sm">
                  <span>{p.label}</span>
                  <span className="font-medium">{p.value}%</span>
                </div>
                <div className="mt-1 h-1.5 rounded-full bg-muted overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${p.value}%`, background: p.color }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Recommendations</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {[
              { icon: ShieldCheck, tone: "success", text: "No immediate intervention required. Rhythm appears normal." },
              { icon: HeartPulse, tone: "primary", text: "Consider a follow-up Holter recording in 30 days for baseline." },
              { icon: AlertTriangle, tone: "warning", text: "Occasional PVCs detected — correlate with patient symptoms." },
            ].map((r, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg border p-3">
                <div className={`rounded-md p-1.5 ${
                  r.tone === "success" ? "bg-success/15 text-success" :
                  r.tone === "warning" ? "bg-warning/15 text-warning" :
                  "bg-primary/15 text-primary"
                }`}>
                  <r.icon className="h-4 w-4" />
                </div>
                <p className="text-sm">{r.text}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Medical notes</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted-foreground space-y-2 leading-relaxed">
            <p>The recording demonstrates a regular sinus rhythm at 72 BPM with narrow QRS complexes and normal P-wave morphology.</p>
            <p>Occasional isolated PVCs are noted without sustained runs. No ST-segment deviation.</p>
            <p className="pt-2 text-xs italic">AI output is decision support only. Clinician review required.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
