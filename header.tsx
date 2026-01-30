"use client";

import { Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-card/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Rocket className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-primary">
            BoostLab
          </span>
        </div>

        <nav className="flex items-center gap-2">
          <Button
            variant="ghost"
            className="text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            Login
          </Button>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(0,255,200,0.2)] transition-all hover:shadow-[0_0_30px_rgba(0,255,200,0.3)]">
            Sign Up
          </Button>
        </nav>
      </div>
    </header>
  );
}
