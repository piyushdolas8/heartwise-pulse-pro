import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EcgChart } from "@/components/ecg-chart";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/app/analysis")({
  head: () => ({ meta: [{ title: "Signal Analysis · CardioVision" }] }),
  component: Analysis,
});

function Analysis() {
  const rr = Array.from({ length: 12 }, (_, i) => ({ n: i + 1, ms: 780 + Math.round(Math.sin(i) * 40 + Math.random() * 30) }));
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Signal analysis</h1>
        <p className="text-sm text-muted-foreground">Filtering pipeline, R-peak detection and RR interval analysis.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle className="text-base">Original signal</CardTitle></CardHeader>
          <CardContent><EcgChart height={220} /></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Filtered signal</CardTitle></CardHeader>
          <CardContent><EcgChart height={220} showFiltered /></CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Detected R-peaks</CardTitle>
            <Badge variant="outline" className="border-accent/40 text-accent bg-accent/10">12 peaks</Badge>
          </CardHeader>
          <CardContent><EcgChart height={260} showPeaks /></CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-base">RR intervals (ms)</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
              {rr.map((r) => (
                <div key={r.n} className="rounded-md bg-muted p-2 text-center">
                  <div className="text-[10px] text-muted-foreground">#{r.n}</div>
                  <div className="text-sm font-semibold">{r.ms}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Signal statistics</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            {[
              ["Mean amplitude", "0.42 mV"],
              ["Peak-to-peak", "1.68 mV"],
              ["SNR", "24.6 dB"],
              ["Baseline wander", "Low"],
              ["Powerline noise", "Filtered (50 Hz)"],
              ["RR SD (SDNN)", "38 ms"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b pb-2 last:border-0">
                <span className="text-muted-foreground">{k}</span>
                <span className="font-medium">{v}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Processing summary</CardTitle></CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-4 text-sm">
          {[
            ["Bandpass", "0.5 – 40 Hz"],
            ["Notch filter", "50 Hz"],
            ["Peak detector", "Pan-Tompkins"],
            ["Processing time", "1.8 s"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-muted/40 p-4">
              <div className="text-xs text-muted-foreground">{k}</div>
              <div className="mt-1 font-medium">{v}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
