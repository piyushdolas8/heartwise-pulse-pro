import { Bell, Moon, Search, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export function AppTopbar({ title }: { title?: string }) {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/80 backdrop-blur px-4 md:px-8">
      {title && <h1 className="text-base font-semibold hidden md:block">{title}</h1>}
      <div className="ml-auto flex items-center gap-2 md:gap-3">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search patients, reports…" className="pl-9 w-72 h-9 bg-muted/40 border-transparent focus-visible:bg-background" />
        </div>
        <Button variant="ghost" size="icon" aria-label="Toggle theme" onClick={toggle}>
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
        <Button variant="ghost" size="icon" aria-label="Notifications" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-accent" />
        </Button>
        <div className="flex items-center gap-2 pl-2 border-l">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground text-xs">DR</AvatarFallback>
          </Avatar>
          <div className="hidden md:block text-sm leading-tight">
            <div className="font-medium">Dr. Reyes</div>
            <div className="text-xs text-muted-foreground">Cardiology</div>
          </div>
        </div>
      </div>
    </header>
  );
}
