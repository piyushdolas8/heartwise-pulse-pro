import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Upload,
  LineChart,
  Activity,
  HeartPulse,
  AlertTriangle,
  FileText,
  User,
  Settings,
  Info,
} from "lucide-react";
import { Logo } from "./logo";

const nav = [
  { section: "Overview", items: [{ to: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard }] },
  {
    section: "Analysis",
    items: [
      { to: "/app/upload", label: "Upload ECG", icon: Upload },
      { to: "/app/visualization", label: "Visualization", icon: LineChart },
      { to: "/app/analysis", label: "Signal Analysis", icon: Activity },
      { to: "/app/heart-rate", label: "Heart Rate", icon: HeartPulse },
      { to: "/app/arrhythmia", label: "Arrhythmia", icon: AlertTriangle },
    ],
  },
  {
    section: "Records",
    items: [{ to: "/app/reports", label: "Reports", icon: FileText }],
  },
  {
    section: "Account",
    items: [
      { to: "/app/profile", label: "Profile", icon: User },
      { to: "/app/settings", label: "Settings", icon: Settings },
      { to: "/app/about", label: "About", icon: Info },
    ],
  },
] as const;

export function AppSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 shrink-0 border-r border-sidebar-border bg-sidebar">
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border">
        <Logo />
      </div>
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {nav.map((group) => (
          <div key={group.section}>
            <div className="px-3 pb-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {group.section}
            </div>
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = pathname === item.to;
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                        active
                          ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                          : "text-sidebar-foreground/80 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${active ? "text-primary" : ""}`} />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="p-4 border-t border-sidebar-border">
        <div className="rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 p-4">
          <div className="text-xs font-medium">Clinical build</div>
          <div className="mt-0.5 text-xs text-muted-foreground">v1.4.2 · Research use</div>
        </div>
      </div>
    </aside>
  );
}
