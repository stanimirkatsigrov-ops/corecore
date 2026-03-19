"use client";

import { useState } from "react";
import { Pulse, PulseCategory } from "@/types/pulse";
import PulseCard from "./PulseCard";
import CreatePulseForm from "./CreatePulseForm";

const FILTER_OPTIONS: { label: string; value: PulseCategory | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Updates", value: "update" },
  { label: "Questions", value: "question" },
  { label: "Milestones", value: "milestone" },
  { label: "Alerts", value: "alert" },
];

// Simple deterministic user — in production, pull from auth session
const CURRENT_USER = "You";

interface PulseFeedProps {
  initialPulses: Pulse[];
}

export default function PulseFeed({ initialPulses }: PulseFeedProps) {
  const [pulses, setPulses] = useState<Pulse[]>(initialPulses);
  const [filter, setFilter] = useState<PulseCategory | "all">("all");

  const visible = filter === "all" ? pulses : pulses.filter((p) => p.category === filter);

  function handleCreated(pulse: Pulse) {
    setPulses((prev) => [pulse, ...prev]);
  }

  function handleDeleted(id: string) {
    setPulses((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="space-y-5">
      <CreatePulseForm currentUser={CURRENT_USER} onCreated={handleCreated} />

      {/* Filter bar */}
      <div className="flex gap-2 flex-wrap">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setFilter(opt.value)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              filter === opt.value
                ? "bg-pulse-600 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Feed */}
      {visible.length === 0 ? (
        <div className="text-center py-16 text-gray-600 text-sm">
          No pulses yet. Be the first to share one!
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((pulse) => (
            <PulseCard
              key={pulse.id}
              pulse={pulse}
              currentUserId={CURRENT_USER}
              onDelete={handleDeleted}
            />
          ))}
        </div>
      )}
    </div>
  );
}
