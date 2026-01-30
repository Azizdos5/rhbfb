"use client";

import { CheckCircle2, AlertTriangle, Brain, ChevronDown } from "lucide-react";
import { useState } from "react";
import type { FeedbackItem } from "@/app/page";

interface FeedbackCardProps {
  feedback: FeedbackItem;
}

function getIcon(text: string) {
  const lowerText = text.toLowerCase();
  if (
    lowerText.includes("great") ||
    lowerText.includes("strong") ||
    lowerText.includes("good")
  ) {
    return <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />;
  }
  if (
    lowerText.includes("missed") ||
    lowerText.includes("improve") ||
    lowerText.includes("work on") ||
    lowerText.includes("wasted")
  ) {
    return <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />;
  }
  return <Brain className="h-4 w-4 shrink-0 text-primary" />;
}

export function FeedbackCard({ feedback }: FeedbackCardProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <article className="group rounded-xl border border-border/40 bg-secondary/30 p-4 transition-all hover:border-primary/30 hover:bg-secondary/50">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex w-full items-center justify-between text-left"
      >
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_rgba(0,255,200,0.5)]" />
          <h4 className="font-semibold text-foreground">{feedback.title}</h4>
        </div>
        <ChevronDown
          className={`h-4 w-4 text-muted-foreground transition-transform ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {isExpanded && (
        <ul className="mt-4 space-y-2.5 pl-5">
          {feedback.bullets.map((bullet, index) => (
            <li key={index} className="flex items-start gap-3 text-sm">
              {getIcon(bullet)}
              <span className="text-muted-foreground leading-relaxed">
                {bullet}
              </span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
