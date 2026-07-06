import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { UploadCloud, File as FileIcon, CheckCircle2, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { uploads } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/app/upload")({
  head: () => ({ meta: [{ title: "Upload ECG · CardioVision" }] }),
  component: UploadPage,
});

type Item = { name: string; size: number; progress: number; status: "uploading" | "done" };

function UploadPage() {
  const [dragOver, setDragOver] = useState(false);
  const [items, setItems] = useState<Item[]>([]);

  const handleFiles = useCallback((files: FileList | File[]) => {
    const arr = Array.from(files);
    const invalid = arr.find((f) => !/\.(csv|txt|mat)$/i.test(f.name));
    if (invalid) {
      toast.error(`Unsupported format: ${invalid.name}`);
      return;
    }
    const additions: Item[] = arr.map((f) => ({ name: f.name, size: f.size, progress: 0, status: "uploading" }));
    setItems((p) => [...additions, ...p]);
    additions.forEach((it) => {
      const id = setInterval(() => {
        setItems((prev) =>
          prev.map((x) => {
            if (x.name !== it.name) return x;
            const next = Math.min(100, x.progress + 8 + Math.random() * 14);
            if (next >= 100) {
              clearInterval(id);
              toast.success(`${x.name} processed`);
              return { ...x, progress: 100, status: "done" };
            }
            return { ...x, progress: next };
          }),
        );
      }, 180);
    });
  }, []);

  return (
    <div className="space-y-6 max-w-[1200px] mx-auto">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Upload ECG recordings</h1>
        <p className="text-sm text-muted-foreground">Drop files below or browse from your device. We'll validate and queue analysis automatically.</p>
      </div>

      <Card>
        <CardContent className="p-6">
          <label
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
            }}
            className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed p-14 text-center transition-colors cursor-pointer ${
              dragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary/60 hover:bg-muted/40"
            }`}
          >
            <input type="file" multiple accept=".csv,.txt,.mat" className="hidden" onChange={(e) => e.target.files && handleFiles(e.target.files)} />
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <UploadCloud className="h-7 w-7" />
            </div>
            <div className="mt-4 text-base font-medium">Drop ECG files here, or click to browse</div>
            <p className="mt-1 text-sm text-muted-foreground">CSV · TXT · MAT · up to 200 MB per file</p>
            <div className="mt-4 flex gap-2">
              <Badge variant="outline">CSV</Badge>
              <Badge variant="outline">TXT</Badge>
              <Badge variant="outline">MAT</Badge>
            </div>
          </label>
        </CardContent>
      </Card>

      {items.length > 0 && (
        <Card>
          <CardHeader><CardTitle className="text-base">Uploading</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {items.map((it) => (
              <div key={it.name} className="flex items-center gap-3 rounded-lg border bg-card p-3">
                <FileIcon className="h-5 w-5 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between text-sm">
                    <span className="truncate font-medium">{it.name}</span>
                    <span className="text-xs text-muted-foreground">{Math.round(it.size / 1024)} KB</span>
                  </div>
                  <Progress value={it.progress} className="mt-2 h-1.5" />
                </div>
                {it.status === "done" ? (
                  <CheckCircle2 className="h-5 w-5 text-success" />
                ) : (
                  <button onClick={() => setItems((p) => p.filter((x) => x.name !== it.name))} aria-label="Cancel">
                    <X className="h-4 w-4 text-muted-foreground hover:text-foreground" />
                  </button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <CardTitle className="text-base">Recent uploads</CardTitle>
          <Button variant="ghost" size="sm">View all</Button>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y">
            {uploads.map((u) => (
              <div key={u.name} className="flex items-center gap-4 px-6 py-3">
                <FileIcon className="h-5 w-5 text-muted-foreground" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium truncate">{u.name}</div>
                  <div className="text-xs text-muted-foreground">{u.size} · {u.uploaded}</div>
                </div>
                <Badge variant="outline" className="border-success/40 text-success bg-success/10">Processed</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
