import { NextRequest, NextResponse } from "next/server";
import { toggleLike } from "@/lib/store";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  let body: { userId: string };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { userId } = body;
  if (!userId) {
    return NextResponse.json({ error: "userId is required" }, { status: 400 });
  }

  const pulse = toggleLike(params.id, userId);
  if (!pulse) {
    return NextResponse.json({ error: "Pulse not found" }, { status: 404 });
  }

  return NextResponse.json(pulse);
}
