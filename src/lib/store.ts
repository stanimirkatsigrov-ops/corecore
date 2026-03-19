import { Pulse, CreatePulsePayload } from "@/types/pulse";
import { randomUUID } from "crypto";

// In-memory store for pulses (resets on server restart)
// Replace with a database in production
const pulses: Pulse[] = [
  {
    id: "1",
    content: "Just shipped the new dashboard redesign! Feedback welcome 🚀",
    category: "milestone",
    author: "Alex Chen",
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    likes: 12,
    likedBy: [],
    tags: ["design", "product"],
  },
  {
    id: "2",
    content: "Has anyone run into issues with the new API rate limits? Getting throttled in staging.",
    category: "question",
    author: "Sam Rivera",
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    likes: 3,
    likedBy: [],
    tags: ["api", "backend"],
  },
  {
    id: "3",
    content: "Heads up: database maintenance scheduled for Sunday 2–4 AM UTC. Expect brief downtime.",
    category: "alert",
    author: "Ops Team",
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    likes: 8,
    likedBy: [],
    tags: ["ops", "maintenance"],
  },
  {
    id: "4",
    content: "Working on improving test coverage for the auth module this week.",
    category: "update",
    author: "Jordan Lee",
    createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
    likes: 5,
    likedBy: [],
    tags: ["testing", "auth"],
  },
];

export function getPulses(): Pulse[] {
  return [...pulses].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getPulseById(id: string): Pulse | undefined {
  return pulses.find((p) => p.id === id);
}

export function createPulse(payload: CreatePulsePayload): Pulse {
  const pulse: Pulse = {
    id: randomUUID(),
    content: payload.content,
    category: payload.category,
    author: payload.author,
    createdAt: new Date().toISOString(),
    likes: 0,
    likedBy: [],
    tags: payload.tags,
  };
  pulses.unshift(pulse);
  return pulse;
}

export function toggleLike(pulseId: string, userId: string): Pulse | null {
  const pulse = pulses.find((p) => p.id === pulseId);
  if (!pulse) return null;

  const alreadyLiked = pulse.likedBy.includes(userId);
  if (alreadyLiked) {
    pulse.likedBy = pulse.likedBy.filter((id) => id !== userId);
    pulse.likes = Math.max(0, pulse.likes - 1);
  } else {
    pulse.likedBy.push(userId);
    pulse.likes += 1;
  }
  return { ...pulse };
}

export function deletePulse(id: string): boolean {
  const index = pulses.findIndex((p) => p.id === id);
  if (index === -1) return false;
  pulses.splice(index, 1);
  return true;
}
