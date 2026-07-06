import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EcgChart } from "@/components/ecg-chart";
import { Badge } from "@/components/ui/badge";
import { Download, Maximize2, Minus, Plus } from "lucide-react";

export const Route = createFileRoute("/app/visualization")({
  head: () => ({ meta: [{ title: "ECG Visualization · CardioVision" }] }),
  component: Visualization,
});

function Visualization() {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">ECG Visualization</h1>
          <p className="text-sm text-muted-foreground">Patient #2041 · Recorded 2026-07-05 · 10-second window</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm"><Minus className="h-4 w-4" /></Button>
          <Button variant="outline" size="sm"><Plus className="h-4 w-4" /></Button>
          <Button variant="outline" size="sm"><Maximize2 className="mr-2 h-4 w-4" />Fullscreen</Button>
          <Button size="sm"><Download className="mr-2 h-4 w-4" />Export PNG</Button>
        </div>
      </div>

      <Tabs defaultValue="lead-ii">
        <TabsList>
          <TabsTrigger value="lead-ii">Lead II</TabsTrigger>
          <TabsTrigger value="v1">V1</TabsTrigger>
          <TabsTrigger value="v5">V5</TabsTrigger>
          <TabsTrigger value="overlay">Overlay</TabsTrigger>
        </TabsList>
        <TabsContent value="lead-ii" className="mt-4">
          <Card>
            <CardContent className="p-4">
              <EcgChart height={360} />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="v1" className="mt-4">
          <Card><CardContent className="p-4"><EcgChart height={360} /></CardContent></Card>
        </TabsContent>
        <TabsContent value="v5" className="mt-4">
          <Card><CardContent className="p-4"><EcgChart height={360} /></CardContent></Card>
        </TabsContent>
        <TabsContent value="overlay" className="mt-4">
          <Card><CardContent className="p-4"><EcgChart height={360} showFiltered /></CardContent></Card>
        </TabsContent>
      </Tabs>

      <div className="grid gap-4 md:grid-cols-3">
        {[
          { l: "Duration", v: "10.0 s" },
          { l: "Sampling rate", v: "250 Hz" },
          { l: "Amplitude range", v: "-0.4 to 1.3 mV" },
          { l: "Baseline drift", v: "Low" },
          { l: "Noise level", v: "0.04 mV RMS" },
          { l: "Detected leads", v: "Lead II, V1, V5" },
        ].map((s) => (
          <Card key={s.l}>
            <CardContent className="p-5">
              <div className="text-xs text-muted-foreground">{s.l}</div>
              <div className="mt-1 text-lg font-semibold">{s.v}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Annotations</CardTitle>
          <Badge variant="outline">3 events</Badge>
        </CardHeader>
        <CardContent className="p-0 divide-y">
          {[
            { t: "0.42s", type: "R-peak", note: "Normal QRS complex" },
            { t: "3.15s", type: "PVC", note: "Premature ventricular contraction" },
            { t: "7.80s", type: "R-peak", note: "Normal QRS complex" },
          ].map((a) => (
            <div key={a.t} className="flex items-center gap-4 px-6 py-3 text-sm">
              <span className="font-mono text-xs text-muted-foreground w-16">{a.t}</span>
              <Badge variant="outline">{a.type}</Badge>
              <span className="text-muted-foreground">{a.note}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
