"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Dashboard } from "@/components/dashboard";
import { Footer } from "@/components/footer";

export interface FeedbackItem {
  id: string;
  title: string;
  bullets: string[];
  timestamp: Date;
}

export default function Home() {
  const [feedbackItems, setFeedbackItems] = useState<FeedbackItem[]>([
    {
      id: "1",
      title: "Game on 2025-09-06",
      bullets: [
        "Great boost control throughout the match",
        "Missed rotations in midfield transitions",
        "Tendency to overcommit on 50/50s",
      ],
      timestamp: new Date("2025-09-06"),
    },
    {
      id: "2",
      title: "Game on 2025-09-03",
      bullets: [
        "Strong defensive awareness",
        "Improve midfield positioning",
        "Work on first-touch control",
      ],
      timestamp: new Date("2025-09-03"),
    },
  ]);

  const handleAnalyze = (url: string) => {
    const newFeedback: FeedbackItem = {
      id: Date.now().toString(),
      title: "AI Report (demo)",
      bullets: [
        "Kickoff: delay cheat worked 3/4 times; try standard cheat on diagonal",
        "Boost: average 58% — good, but wasted ~170 boost on aimless supersonic",
        "Defense: 5 saves, but double-committed twice on back-post rotations",
        "Offense: 42% shot accuracy; prefer low far-post shots vs near-post blasts",
      ],
      timestamp: new Date(),
    };
    setFeedbackItems((prev) => [newFeedback, ...prev]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero onAnalyze={handleAnalyze} />
        <Dashboard feedbackItems={feedbackItems} />
      </main>
      <Footer />
    </div>
  );
}
