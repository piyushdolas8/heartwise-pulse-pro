import { Link } from "@tanstack/react-router";
import { Activity } from "lucide-react";

export function Logo({ to = "/", className = "" }: { to?: string; className?: string }) {
  return (
    <Link to={to} className={`flex items-center gap-2 font-semibold tracking-tight ${className}`}>
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-elegant">
        <Activity className="h-4 w-4" strokeWidth={2.5} />
        <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-accent shadow-[0_0_0_3px_var(--background)]" />
      </span>
      <span className="text-[15px]">
        Cardio<span className="text-primary">Vision</span>
      </span>
    </Link>
  );
}
