import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search") || "";
  const stream = searchParams.get("stream") || "";
  const type = searchParams.get("type") || "";

  const colleges = await prisma.college.findMany({
    where: {
      ...(search && {
        name: { contains: search, mode: "insensitive" },
      }),
      ...(stream && { stream }),
      ...(type && { type }),
    },
    orderBy: { rating: "desc" },
  });

  return NextResponse.json(colleges);
}
