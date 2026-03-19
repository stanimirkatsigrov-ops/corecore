import { NextRequest, NextResponse } from "next/server";
import { getPulses, createPulse } from "@/lib/store";
import { CreatePulsePayload } from "@/types/pulse";

export async function GET() {
  const pulses = getPulses();
  return NextResponse.json(pulses);
}

export async function POST(request: NextRequest) {
  let body: CreatePulsePayload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { content, category, author, tags } = body;

  if (!content || !content.trim()) {
    return NextResponse.json({ error: "Content is required" }, { status: 400 });
  }
  if (content.length > 280) {
    return NextResponse.json(
      { error: "Content must be 280 characters or fewer" },
      { status: 400 }
    );
  }
  if (!author || !author.trim()) {
    return NextResponse.json({ error: "Author is required" }, { status: 400 });
  }

  const validCategories = ["update", "question", "milestone", "alert"];
  if (!category || !validCategories.includes(category)) {
    return NextResponse.json(
      { error: `Category must be one of: ${validCategories.join(", ")}` },
      { status: 400 }
    );
  }

  const pulse = createPulse({
    content: content.trim(),
    category,
    author: author.trim(),
    tags: Array.isArray(tags) ? tags.map((t: string) => t.trim()).filter(Boolean) : [],
  });

  return NextResponse.json(pulse, { status: 201 });
}
