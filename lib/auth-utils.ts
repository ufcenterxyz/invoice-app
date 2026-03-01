import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function getAuthenticatedUserId(): Promise<string | null> {
  const session = await auth();
  console.log('Auth session:', JSON.stringify(session, null, 2));
  // @ts-ignore - id is added via callback
  const userId = session?.user?.id ?? null;
  console.log('User ID:', userId);
  return userId;
}

export function unauthorizedResponse() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
