// /live — public live bet tracker page. Renders the client component below
// inside the standard site layout (Nav + Footer from layout.tsx). While the
// backend is offline (TRACKING_PAUSED) it shows a notice instead of polling.

import type { Metadata } from "next";
import { TRACKER_URL, TRACKING_PAUSED } from "@/lib/config";
import LiveTracker from "./LiveTracker";

export const metadata: Metadata = {
  title: "Live Tracker",
  description:
    "Watch every active NovaLine bet in real time. Live status, current stats, game clock — all updating automatically.",
};

export default function LivePage() {
  if (!TRACKING_PAUSED) return <LiveTracker />;
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="text-balance text-4xl font-semibold tracking-tight md:text-5xl">
        Live <span className="text-accent">tracker</span>
      </h1>
      <div className="mt-8 rounded-2xl border border-card-border bg-card p-12 text-center">
        <div className="text-2xl">⏸️</div>
        <div className="mt-3 text-lg font-medium">Live tracking is paused</div>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          NovaLine isn&apos;t tracking bets right now. Live status will be back here when tracking resumes.
          The full record so far is in the{" "}
          <a href={TRACKER_URL} target="_blank" rel="noopener noreferrer" className="text-foreground underline">
            public bet tracker
          </a>
          .
        </p>
      </div>
    </div>
  );
}
