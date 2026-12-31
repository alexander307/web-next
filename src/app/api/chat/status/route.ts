import { NextResponse } from "next/server";
import type { ChatAdminStatus } from "../../../../types/api";

// Заглушка API — в Docker-образе запросы перехватываются MSW.
// Stub API — in Docker image requests are intercepted by MSW.
export async function GET(): Promise<NextResponse<ChatAdminStatus>> {
  return NextResponse.json({ isAdminOnline: false, lastSeen: "" }, { status: 200 });
}
