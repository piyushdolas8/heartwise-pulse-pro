import { createFileRoute } from "@tanstack/react-router";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity } from "lucide-react";

export const Route = createFileRoute("/app/about")({
  head: () => ({ meta: [{ title: "About · CardioVision" }] }),
  component: About,
});

function About() {
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-elegant">
          <Activity className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">About CardioVision</h1>
          <p className="text-sm text-muted-foreground">AI-powered ECG analysis for modern clinical teams.</p>
        </div>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Project</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
          <p>CardioVision is a clinical-grade web application for uploading, visualizing and analyzing ECG signals. It helps cardiologists and researchers detect arrhythmias, monitor heart rate metrics, and generate professional medical reports.</p>
          <p>The frontend is designed for a FastAPI backend and can be connected via a dedicated Axios service layer.</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle className="text-base">Technology stack</CardTitle></CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {["React 19", "TypeScript", "TanStack Router", "TanStack Query", "Tailwind CSS v4", "shadcn/ui", "Recharts", "Framer Motion", "React Hook Form", "Zod", "Axios", "Lucide Icons"].map((t) => (
            <Badge key={t} variant="outline">{t}</Badge>
          ))}
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card><CardContent className="p-5"><div className="text-xs text-muted-foreground">Version</div><div className="mt-1 text-lg font-semibold">1.4.2</div></CardContent></Card>
        <Card><CardContent className="p-5"><div className="text-xs text-muted-foreground">License</div><div className="mt-1 text-lg font-semibold">Proprietary · Research use</div></CardContent></Card>
      </div>

      <Card>
        <CardHeader><CardTitle className="text-base">Contact</CardTitle></CardHeader>
        <CardContent className="text-sm space-y-2">
          <div><span className="text-muted-foreground">Email · </span>support@cardiovision.io</div>
          <div><span className="text-muted-foreground">Docs · </span>docs.cardiovision.io</div>
          <div><span className="text-muted-foreground">Status · </span>status.cardiovision.io</div>
        </CardContent>
      </Card>
    </div>
  );
}
