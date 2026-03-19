"use client";

import { useState } from "react";
import { Pulse } from "@/types/pulse";
import CategoryBadge from "./CategoryBadge";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const AVATAR_COLORS = [
  "bg-pulse-600",
  "bg-blue-600",
  "bg-green-600",
  "bg-orange-600",
  "bg-cyan-600",
];

function avatarColor(name: string): string {
  const code = name.charCodeAt(0) + (name.charCodeAt(1) || 0);
  return AVATAR_COLORS[code % AVATAR_COLORS.length];
}

interface PulseCardProps {
  pulse: Pulse;
  currentUserId: string;
  onDelete?: (id: string) => void;
}

export default function PulseCard({ pulse, currentUserId, onDelete }: PulseCardProps) {
  const [likes, setLikes] = useState(pulse.likes);
  const [liked, setLiked] = useState(pulse.likedBy.includes(currentUserId));
  const [loading, setLoading] = useState(false);

  async function handleLike() {
    if (loading) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/pulses/${pulse.id}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: currentUserId }),
      });
      if (res.ok) {
        const updated: Pulse = await res.json();
        setLikes(updated.likes);
        setLiked(updated.likedBy.includes(currentUserId));
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!confirm("Delete this pulse?")) return;
    const res = await fetch(`/api/pulses/${pulse.id}`, { method: "DELETE" });
    if (res.ok) onDelete?.(pulse.id);
  }

  const isOwner = pulse.author === currentUserId;

  return (
    <article className="pulse-card group">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div
          className={`w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white ${avatarColor(pulse.author)}`}
        >
          {getInitials(pulse.author)}
        </div>

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span className="font-medium text-sm text-white">{pulse.author}</span>
            <CategoryBadge category={pulse.category} />
            <span className="text-xs text-gray-500 ml-auto">{timeAgo(pulse.createdAt)}</span>
          </div>

          {/* Content */}
          <p className="text-gray-200 text-sm leading-relaxed mb-3">{pulse.content}</p>

          {/* Tags */}
          {pulse.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {pulse.tags.map((tag) => (
                <span key={tag} className="tag">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              disabled={loading}
              className={`flex items-center gap-1.5 text-xs transition-colors ${
                liked
                  ? "text-pulse-400 hover:text-pulse-300"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill={liked ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                />
              </svg>
              {likes}
            </button>

            {isOwner && (
              <button
                onClick={handleDelete}
                className="ml-auto text-xs text-gray-600 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
              >
                Delete
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
