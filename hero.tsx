"use client";

import React from "react"

import { useState } from "react";
import { Zap, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeroProps {
  onAnalyze: (url: string) => void;
}

function isBallchasingUrl(url: string): boolean {
  const re =
    /^https?:\/\/(www\.)?ballchasing\.com\/(replay|group|match)\/[A-Za-z0-9-_.]+/i;
  return re.test(url.trim());
}

export function Hero({ onAnalyze }: HeroProps) {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!isBallchasingUrl(url)) {
      setError("Please paste a valid Ballchasing link (replay/group/match).");
      return;
    }

    setIsAnalyzing(true);
    setTimeout(() => {
      onAnalyze(url);
      setIsAnalyzing(false);
      setUrl("");
    }, 1500);
  };

  return (
    <section className="relative overflow-hidden border-b border-border/40">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,255,200,0.08),transparent_50%)]" />

      <div className="relative mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
            <Zap className="h-3.5 w-3.5" />
            <span>AI-Powered Analysis</span>
          </div>

          {/* Heading */}
          <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Analyze Your{" "}
            <span className="text-primary">Rocket League</span> Replays
          </h1>

          {/* Subheading */}
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground">
            Paste your Ballchasing link and get instant AI feedback on your
            performance. Identify weaknesses, track progress, and climb the
            ranks.
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row"
          >
            <div className="relative flex-1">
              <Input
                type="text"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setError("");
                }}
                placeholder="https://ballchasing.com/replay/..."
                className="h-12 bg-input border-border/60 text-foreground placeholder:text-muted-foreground focus-visible:ring-primary/50 focus-visible:border-primary/50 transition-all"
                aria-label="Ballchasing replay link"
              />
            </div>
            <Button
              type="submit"
              disabled={isAnalyzing}
              className="h-12 px-8 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 shadow-[0_0_20px_rgba(0,255,200,0.2)] transition-all hover:shadow-[0_0_30px_rgba(0,255,200,0.3)] disabled:opacity-50"
            >
              {isAnalyzing ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  Analyzing...
                </span>
              ) : (
                "Analyze Replay"
              )}
            </Button>
          </form>

          {/* Error message */}
          {error && (
            <div className="mt-4 flex items-center justify-center gap-2 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
