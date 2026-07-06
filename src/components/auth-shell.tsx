import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Logo } from "@/components/logo";
import { HeartPulse, ShieldCheck } from "lucide-react";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      <div className="flex flex-col p-8 lg:p-12">
        <Logo />
        <div className="flex-1 flex items-center">
          <div className="w-full max-w-sm mx-auto">
            <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-6 text-sm text-muted-foreground text-center">{footer}</div>}
          </div>
        </div>
        <div className="text-xs text-muted-foreground">
          © 2026 CardioVision · <Link to="/" className="hover:text-foreground">Back to site</Link>
        </div>
      </div>
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-primary via-primary to-primary/70 text-primary-foreground p-12">
        <div className="absolute inset-0 bg-grid opacity-10" />
        <div className="relative z-10 flex flex-col justify-between w-full">
          <div className="flex items-center gap-2 text-sm text-primary-foreground/80">
            <ShieldCheck className="h-4 w-4" /> HIPAA-ready · SOC 2 Type II
          </div>
          <div>
            <HeartPulse className="h-10 w-10 mb-6 text-primary-foreground/80" />
            <blockquote className="text-2xl font-medium leading-relaxed max-w-md">
              "CardioVision is the ECG workspace I wish I'd had for the last twenty years."
            </blockquote>
            <div className="mt-6 text-sm text-primary-foreground/80">
              Dr. Elena Reyes · Cardiologist, St. Mary's
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
