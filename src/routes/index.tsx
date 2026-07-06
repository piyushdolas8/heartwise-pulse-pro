import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  BarChart3,
  Brain,
  FileHeart,
  HeartPulse,
  LineChart,
  Lock,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Zap,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { generateECG } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CardioVision — AI-Powered ECG Signal Analysis" },
      {
        name: "description",
        content:
          "A clinical-grade workspace for cardiologists and researchers: upload ECGs, visualize signals, and detect arrhythmias with AI.",
      },
    ],
  }),
  component: Landing,
});

function HeroWave() {
  const data = generateECG(400, 70);
  const w = 800;
  const h = 180;
  const max = 1.4;
  const min = -0.5;
  const points = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((d.v - min) / (max - min)) * h;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full">
      <defs>
        <linearGradient id="ecg" x1="0" x2="1">
          <stop offset="0" stopColor="var(--primary)" stopOpacity="0" />
          <stop offset="0.15" stopColor="var(--primary)" />
          <stop offset="0.85" stopColor="var(--accent)" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        fill="none"
        stroke="url(#ecg)"
        strokeWidth={2}
        strokeLinejoin="round"
        strokeLinecap="round"
        points={points}
      />
    </svg>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-40 glass border-b">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Logo />
          <nav className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground">Features</a>
            <a href="#how" className="hover:text-foreground">How it works</a>
            <a href="#tech" className="hover:text-foreground">Technology</a>
            <a href="#faq" className="hover:text-foreground">FAQ</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" size="sm">
              <Link to="/login">Sign in</Link>
            </Button>
            <Button asChild size="sm">
              <Link to="/register">Get started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-28">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border bg-card/60 px-3 py-1 text-xs text-muted-foreground shadow-sm">
              <Sparkles className="h-3 w-3 text-accent" />
              New · AI arrhythmia detection v2
            </div>
            <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
              The clinical workspace for
              <br />
              <span className="text-gradient">intelligent ECG analysis</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              CardioVision turns raw ECG recordings into instant, interpretable insights. Upload,
              visualize, and detect arrhythmias — all in one calm, trustworthy interface.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="shadow-glow">
                <Link to="/register">
                  Start free trial <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/app/dashboard">View demo dashboard</Link>
              </Button>
            </div>
            <div className="mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5" /> HIPAA-ready</span>
              <span className="inline-flex items-center gap-1.5"><Lock className="h-3.5 w-3.5" /> SOC 2 Type II</span>
              <span className="inline-flex items-center gap-1.5"><Stethoscope className="h-3.5 w-3.5" /> Clinician-designed</span>
            </div>
          </motion.div>

          {/* Preview card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="mt-16 mx-auto max-w-5xl"
          >
            <div className="rounded-2xl border bg-card shadow-glow overflow-hidden">
              <div className="flex items-center justify-between border-b px-5 py-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-destructive/60" />
                  <span className="h-2 w-2 rounded-full bg-warning/70" />
                  <span className="h-2 w-2 rounded-full bg-success/70" />
                  <span className="ml-2">Lead II · Patient #2041 · 10s window</span>
                </div>
                <div className="text-xs text-muted-foreground">72 BPM · Sinus rhythm</div>
              </div>
              <div className="grid grid-cols-4 border-b divide-x">
                {[
                  { label: "Avg BPM", value: "72" },
                  { label: "Peaks", value: "12" },
                  { label: "RR var", value: "38ms" },
                  { label: "Confidence", value: "97%" },
                ].map((s) => (
                  <div key={s.label} className="px-5 py-3">
                    <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{s.label}</div>
                    <div className="text-lg font-semibold mt-0.5">{s.value}</div>
                  </div>
                ))}
              </div>
              <div className="h-56 bg-muted/30">
                <HeroWave />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="max-w-2xl">
            <div className="text-xs font-medium uppercase tracking-wider text-primary">Platform</div>
            <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
              Every step of ECG interpretation, streamlined.
            </h2>
            <p className="mt-4 text-muted-foreground">
              From raw signal to signed report, CardioVision keeps every step transparent,
              auditable, and fast enough for real clinical workflows.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Activity, title: "Real-time visualization", desc: "Pan, zoom and inspect every complex on interactive Lead II, V1–V6 waveforms." },
              { icon: Brain, title: "AI arrhythmia detection", desc: "Trained on 1M+ annotated strips. Flags AFib, VT, PVCs, and blocks with calibrated confidence." },
              { icon: HeartPulse, title: "Heart rate analytics", desc: "Instant HRV, RR-interval and trend charts across 24h Holter recordings." },
              { icon: FileHeart, title: "Signed PDF reports", desc: "Generate branded, clinician-ready reports in one click. Export CSV for research." },
              { icon: BarChart3, title: "Cohort dashboards", desc: "Track outcomes across patients and studies with filterable dashboards." },
              { icon: ShieldCheck, title: "Privacy by design", desc: "End-to-end encryption, audit logs, granular access. HIPAA & GDPR ready." },
            ].map((f) => (
              <div key={f.title} className="group rounded-2xl border bg-card p-6 shadow-elegant hover:shadow-glow transition-shadow">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-primary">How it works</div>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
                From raw signal to clinical decision, in seconds.
              </h2>
              <ol className="mt-8 space-y-6">
                {[
                  { t: "Upload", d: "Drop CSV, TXT or MAT files from any device or Holter monitor." },
                  { t: "Analyze", d: "Signals are filtered, R-peaks detected, and rhythms classified." },
                  { t: "Review", d: "Explore results in interactive dashboards with full annotations." },
                  { t: "Report", d: "Sign, export and share professional PDF reports in one click." },
                ].map((s, i) => (
                  <li key={s.t} className="flex gap-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
                      {i + 1}
                    </div>
                    <div>
                      <div className="font-medium">{s.t}</div>
                      <div className="text-sm text-muted-foreground mt-0.5">{s.d}</div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="relative">
              <div className="rounded-2xl border bg-card p-6 shadow-elegant">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">Recent analysis</div>
                  <span className="rounded-full bg-success/15 text-success text-xs px-2 py-0.5">Normal</span>
                </div>
                <div className="mt-4 h-40">
                  <HeroWave />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                  {[["72", "BPM"], ["38ms", "RR SD"], ["97%", "Conf."]].map(([v, l]) => (
                    <div key={l} className="rounded-lg bg-muted/40 py-3">
                      <div className="text-lg font-semibold">{v}</div>
                      <div className="text-[11px] uppercase tracking-wider text-muted-foreground">{l}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 rounded-xl border bg-card p-4 shadow-glow hidden md:block">
                <div className="flex items-center gap-2 text-sm">
                  <Zap className="h-4 w-4 text-accent" />
                  <span className="font-medium">Analysis in 1.8s</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-xs font-medium uppercase tracking-wider text-primary">Trusted by clinicians</div>
          <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight max-w-2xl">
            Built with cardiologists, deployed in real clinics.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              { q: "CardioVision replaced three tools in our reading room. The AI flags are calibrated in a way I actually trust.", a: "Dr. Elena Reyes", r: "Cardiologist, St. Mary's" },
              { q: "The interface finally treats an ECG like a first-class object. Our residents onboard in an afternoon.", a: "Dr. Marcus Chen", r: "EP fellow, UCSF" },
              { q: "We plugged in 12,000 Holter recordings for a study. Everything just worked, and the reports look great.", a: "Dr. Priya Patel", r: "Research lead, Karolinska" },
            ].map((t) => (
              <figure key={t.a} className="rounded-2xl border bg-card p-6 shadow-elegant">
                <blockquote className="text-sm leading-relaxed">"{t.q}"</blockquote>
                <figcaption className="mt-5 text-sm">
                  <div className="font-medium">{t.a}</div>
                  <div className="text-muted-foreground">{t.r}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Tech */}
      <section id="tech" className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <div className="text-xs font-medium uppercase tracking-wider text-primary">Technology</div>
              <h2 className="mt-2 text-3xl md:text-4xl font-semibold tracking-tight">
                Engineered for accuracy, built for scale.
              </h2>
              <p className="mt-4 text-muted-foreground max-w-lg">
                A deep learning pipeline built on a curated dataset of over one million annotated
                ECG strips, delivered through a modern React + FastAPI stack.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { k: "1.2M", l: "Annotated strips" },
                { k: "12", l: "Rhythm classes" },
                { k: "99.1%", l: "Peak precision" },
                { k: "<2s", l: "Analysis latency" },
              ].map((s) => (
                <div key={s.l} className="rounded-2xl border bg-card p-6">
                  <div className="text-3xl font-semibold tracking-tight">{s.k}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-primary to-primary/80 p-10 md:p-16 text-primary-foreground shadow-glow">
            <div className="absolute inset-0 bg-grid opacity-10" />
            <div className="relative max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                Ready to see your ECGs in a new light?
              </h2>
              <p className="mt-4 text-primary-foreground/80">
                Start with sample recordings or bring your own. No credit card required.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="secondary">
                  <Link to="/register">Create free account</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  <Link to="/app/dashboard">Open live demo</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/20">
        <div className="mx-auto max-w-7xl px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-muted-foreground max-w-sm">
              CardioVision · AI-powered ECG analysis. For research and clinical decision support.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-8 text-sm">
            <div>
              <div className="font-medium mb-2">Product</div>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><a href="#features" className="hover:text-foreground">Features</a></li>
                <li><Link to="/app/dashboard" className="hover:text-foreground">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <div className="font-medium mb-2">Company</div>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><Link to="/app/about" className="hover:text-foreground">About</Link></li>
                <li><a href="#" className="hover:text-foreground">Contact</a></li>
              </ul>
            </div>
            <div>
              <div className="font-medium mb-2">Legal</div>
              <ul className="space-y-1.5 text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="border-t py-4 text-center text-xs text-muted-foreground">
          © 2026 CardioVision Labs · Not a substitute for professional medical advice.
        </div>
      </footer>
    </div>
  );
}
