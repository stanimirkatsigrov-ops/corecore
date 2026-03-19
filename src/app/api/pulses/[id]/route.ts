import { NextRequest, NextResponse } from "next/server";
import { getPulseById, deletePulse, toggleLike } from "@/lib/store";

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const pulse = getPulseById(params.id);
  if (!pulse) {
    return NextResponse.json({ error: "Pulse not found" }, { status: 404 });
  }
  return NextResponse.json(pulse);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const deleted = deletePulse(params.id);
  if (!deleted) {
    return NextResponse.json({ error: "Pulse not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
