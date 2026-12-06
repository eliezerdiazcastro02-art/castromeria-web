import { NextResponse } from "next/server";
import { callAdminEdge, getAdminCookieToken } from "@/lib/supabaseGallery";

export async function GET() {
  try {
    const token = await getAdminCookieToken();
    if (!token) {
      return NextResponse.json({ authenticated: false }, { status: 401 });
    }

    const { status, data } = await callAdminEdge<{ success: boolean }>(
      "check-session",
      {},
      token
    );

    if (status === 200 && data?.success) {
      return NextResponse.json({ authenticated: true });
    }

    return NextResponse.json({ authenticated: false }, { status: 401 });
  } catch (err) {
    console.error("Session check error:", err);
    return NextResponse.json({ authenticated: false }, { status: 500 });
  }
}
