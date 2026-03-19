"use client";

import { useState, FormEvent } from "react";
import { Pulse, PulseCategory } from "@/types/pulse";

const CATEGORIES: { value: PulseCategory; label: string; icon: string }[] = [
  { value: "update", label: "Update", icon: "📢" },
  { value: "question", label: "Question", icon: "❓" },
  { value: "milestone", label: "Milestone", icon: "🎯" },
  { value: "alert", label: "Alert", icon: "🚨" },
];

interface CreatePulseFormProps {
  currentUser: string;
  onCreated: (pulse: Pulse) => void;
}

export default function CreatePulseForm({ currentUser, onCreated }: CreatePulseFormProps) {
  const [content, setContent] = useState("");
  const [category, setCategory] = useState<PulseCategory>("update");
  const [tagsInput, setTagsInput] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  const remaining = 280 - content.length;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!content.trim() || submitting) return;
    setSubmitting(true);
    setError(null);

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim().replace(/^#/, ""))
      .filter(Boolean);

    try {
      const res = await fetch("/api/pulses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, category, author: currentUser, tags }),
      });

      if (!res.ok) {
        const data = await res.json();
        setError(data.error ?? "Failed to create pulse");
        return;
      }

      const pulse: Pulse = await res.json();
      onCreated(pulse);
      setContent("");
      setTagsInput("");
      setCategory("update");
      setOpen(false);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full pulse-card flex items-center gap-3 text-gray-500 hover:text-gray-300 hover:border-gray-600 transition-all duration-200 cursor-text"
      >
        <div className="w-9 h-9 rounded-full bg-pulse-700 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
          {currentUser.slice(0, 2).toUpperCase()}
        </div>
        <span className="text-sm">Share a pulse with your team…</span>
        <span className="ml-auto text-xs bg-pulse-600 hover:bg-pulse-500 text-white px-3 py-1.5 rounded-lg transition-colors">
          + Pulse
        </span>
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="pulse-card space-y-4">
      {/* Category selector */}
      <div className="flex gap-2 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => setCategory(cat.value)}
            className={`px-3 py-1 rounded-lg text-sm transition-colors ${
              category === cat.value
                ? "bg-pulse-600 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700"
            }`}
          >
            {cat.icon} {cat.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's happening on your team?"
          rows={3}
          maxLength={280}
          required
          autoFocus
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2.5 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-pulse-500 resize-none transition-colors"
        />
        <div
          className={`text-right text-xs mt-1 ${
            remaining <= 20 ? "text-red-400" : "text-gray-600"
          }`}
        >
          {remaining}
        </div>
      </div>

      {/* Tags */}
      <input
        type="text"
        value={tagsInput}
        onChange={(e) => setTagsInput(e.target.value)}
        placeholder="Tags (comma-separated, e.g. backend, release)"
        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:outline-none focus:border-pulse-500 transition-colors"
      />

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="px-4 py-2 text-sm text-gray-400 hover:text-gray-200 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting || !content.trim()}
          className="px-5 py-2 text-sm bg-pulse-600 hover:bg-pulse-500 disabled:bg-gray-700 disabled:text-gray-500 text-white rounded-lg font-medium transition-colors"
        >
          {submitting ? "Posting…" : "Post Pulse"}
        </button>
      </div>
    </form>
  );
}
