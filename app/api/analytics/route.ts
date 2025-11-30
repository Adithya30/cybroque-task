import { NextResponse } from "next/server";

let analyticsStore: any[] = [];

export async function POST(request: Request) {
  const body = await request.json();
  analyticsStore.push(body);
  console.log("Analytics received:", body);
  return NextResponse.json({ success: true });
}

export async function GET() {
  return NextResponse.json(analyticsStore);
}