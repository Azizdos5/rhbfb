import { Rocket } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card/30">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Rocket className="h-4 w-4 text-primary" />
            <span className="text-sm">
              &copy; 2025 BoostLab. All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a
              href="#"
              className="transition-colors hover:text-foreground"
            >
              Privacy
            </a>
            <a
              href="#"
              className="transition-colors hover:text-foreground"
            >
              Terms
            </a>
            <a
              href="#"
              className="transition-colors hover:text-foreground"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
