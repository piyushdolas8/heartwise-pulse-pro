import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Activity, ArrowUpRight, FileText, HeartPulse, TrendingUp, Upload, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AreaMini, EcgChart } from "@/components/ecg-chart";
import { heartRateTimeline, recentAnalyses, weeklyTrend } from "@/lib/mock-data";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/app/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard · CardioVision" }] }),
  component: Dashboard,
});

const stats = [
  { label: "Avg heart rate", value: "72", unit: "BPM", delta: "+1.2%", icon: HeartPulse, color: "var(--primary)" },
  { label: "Analyses today", value: "18", unit: "", delta: "+4", icon: Activity, color: "var(--accent)" },
  { label: "Health score", value: "94", unit: "/100", delta: "+2", icon: TrendingUp, color: "var(--chart-3)" },
  { label: "Reports generated", value: "7", unit: "", delta: "+3", icon: FileText, color: "var(--chart-5)" },
];

const spark = Array.from({ length: 14 }, (_, i) => ({ x: i, y: 60 + Math.sin(i / 2) * 10 + Math.random() * 6 }));

function Dashboard() {
  return (
    <div className="space-y-6 max-w-[1400px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Good morning, Dr. Reyes</h1>
          <p className="text-sm text-muted-foreground">Here's what's happening across your patients today.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline"><Link to="/app/reports"><FileText className="mr-2 h-4 w-4" />Reports</Link></Button>
          <Button asChild><Link to="/app/upload"><Upload className="mr-2 h-4 w-4" />Upload ECG</Link></Button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="text-2xl font-semibold tracking-tight">{s.value}</span>
                      <span className="text-sm text-muted-foreground">{s.unit}</span>
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1 text-xs text-success">
                      <ArrowUpRight className="h-3 w-3" />{s.delta}
                    </div>
                  </div>
                  <div className="rounded-lg p-2" style={{ background: `color-mix(in oklab, ${s.color} 15%, transparent)`, color: s.color }}>
                    <s.icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="-mx-5 -mb-5 mt-3">
                  <AreaMini data={spark} color={s.color} />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Live ECG · Patient #2041</CardTitle>
              <p className="text-xs text-muted-foreground mt-1">Lead II · sinus rhythm · 72 BPM</p>
            </div>
            <Badge variant="outline" className="border-success/40 text-success bg-success/10">Normal</Badge>
          </CardHeader>
          <CardContent>
            <EcgChart height={260} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Heart rate · 24h</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={heartRateTimeline} margin={{ top: 6, right: 6, bottom: 0, left: -18 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="hour" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} interval={3} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="bpm" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle className="text-base">Recent analyses</CardTitle>
            <Button variant="ghost" size="sm" asChild><Link to="/app/reports">View all</Link></Button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y">
              {recentAnalyses.map((a) => (
                <div key={a.id} className="flex items-center gap-4 px-6 py-3 hover:bg-muted/40 transition-colors">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs font-semibold">
                    {a.patient.split(" ").map((p) => p[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium">{a.patient}</div>
                    <div className="text-xs text-muted-foreground">{a.id} · {a.date}</div>
                  </div>
                  <div className="text-sm hidden sm:block"><span className="font-medium">{a.bpm}</span> <span className="text-muted-foreground">BPM</span></div>
                  <Badge
                    variant="outline"
                    className={
                      a.risk === "high"
                        ? "border-destructive/40 text-destructive bg-destructive/10"
                        : a.risk === "medium"
                        ? "border-warning/40 text-warning bg-warning/10"
                        : "border-success/40 text-success bg-success/10"
                    }
                  >
                    {a.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Weekly trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={weeklyTrend} margin={{ top: 6, right: 6, bottom: 0, left: -18 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="2 4" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "var(--muted-foreground)" }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 12 }} />
                <Bar dataKey="avg" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="max" fill="var(--accent)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
              <div className="rounded-md bg-muted/40 py-2"><div className="font-semibold text-sm text-foreground">68</div>Avg</div>
              <div className="rounded-md bg-muted/40 py-2"><div className="font-semibold text-sm text-foreground">142</div>Max</div>
              <div className="rounded-md bg-muted/40 py-2"><div className="font-semibold text-sm text-foreground">52</div>Min</div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Quick actions</CardTitle></CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { to: "/app/upload", label: "Upload ECG", icon: Upload },
            { to: "/app/visualization", label: "Visualize signal", icon: Activity },
            { to: "/app/arrhythmia", label: "Run AI detection", icon: Zap },
            { to: "/app/reports", label: "Generate report", icon: FileText },
          ].map((q) => (
            <Link key={q.to} to={q.to} className="group rounded-xl border p-4 hover:border-primary hover:bg-primary/5 transition-colors">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 text-primary p-2"><q.icon className="h-4 w-4" /></div>
                <div className="text-sm font-medium">{q.label}</div>
                <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground group-hover:text-primary" />
              </div>
            </Link>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
