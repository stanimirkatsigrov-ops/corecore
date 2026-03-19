export type PulseCategory = "update" | "question" | "milestone" | "alert";

export interface Pulse {
  id: string;
  content: string;
  category: PulseCategory;
  author: string;
  avatarUrl?: string;
  createdAt: string;
  likes: number;
  likedBy: string[];
  tags: string[];
}

export interface CreatePulsePayload {
  content: string;
  category: PulseCategory;
  author: string;
  tags: string[];
}
