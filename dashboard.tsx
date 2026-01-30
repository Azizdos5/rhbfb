"use client";

import {
  LayoutDashboard,
  Upload,
  History,
  Settings,
  ChevronRight,
} from "lucide-react";
import { FeedbackCard } from "@/components/feedback-card";
import type { FeedbackItem } from "@/app/page";

interface DashboardProps {
  feedbackItems: FeedbackItem[];
}

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Upload, label: "Upload Replay", active: false },
  { icon: History, label: "Replay History", active: false },
  { icon: Settings, label: "Settings", active: false },
];

export function Dashboard({ feedbackItems }: DashboardProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full shrink-0 lg:w-64">
          <div className="rounded-xl border border-border/40 bg-card/50 p-4 backdrop-blur-sm">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Navigation
            </h3>
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className={`group flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                    item.active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </span>
                  <ChevronRight
                    className={`h-4 w-4 opacity-0 transition-opacity ${
                      item.active
                        ? "opacity-100"
                        : "group-hover:opacity-50"
                    }`}
                  />
                </button>
              ))}
            </nav>
          </div>

          {/* Stats Card */}
          <div className="mt-4 rounded-xl border border-border/40 bg-card/50 p-4 backdrop-blur-sm">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Quick Stats
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Replays Analyzed
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {feedbackItems.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Avg. Score
                </span>
                <span className="text-sm font-semibold text-primary">B+</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Streak</span>
                <span className="text-sm font-semibold text-foreground">
                  3 days
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <div className="rounded-xl border border-border/40 bg-card/50 p-6 backdrop-blur-sm">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                Recent Feedback
              </h2>
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {feedbackItems.length} reports
              </span>
            </div>

            <div className="space-y-4">
              {feedbackItems.map((item) => (
                <FeedbackCard key={item.id} feedback={item} />
              ))}
            </div>

            {feedbackItems.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-muted-foreground">
                  No replays analyzed yet. Paste a Ballchasing link above to get
                  started.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
