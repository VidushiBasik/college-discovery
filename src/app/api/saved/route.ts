import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  const { userId, collegeId } = await req.json();

  if (!userId || !collegeId) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  try {
    await prisma.savedCollege.create({ data: { userId, collegeId } });
    return NextResponse.json({ saved: true });
  } catch {
    return NextResponse.json({ error: "Already saved" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const { userId, collegeId } = await req.json();

  await prisma.savedCollege.deleteMany({ where: { userId, collegeId } });
  return NextResponse.json({ saved: false });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get("userId");

  if (!userId) return NextResponse.json([]);

  const saved = await prisma.savedCollege.findMany({
    where: { userId },
    include: { college: true },
  });

  return NextResponse.json(saved.map((s) => s.college));
}