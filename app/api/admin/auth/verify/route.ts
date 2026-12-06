import { NextResponse } from "next/server";
import { ADMIN_TOKEN_COOKIE, callAdminEdge } from "@/lib/supabaseGallery";

export async function POST(req: Request) {
  try {
    const { pin } = await req.json();
    const cleanPin = String(pin || "").trim();

    if (!cleanPin) {
      return NextResponse.json({ success: false, error: "PIN requerido" }, { status: 400 });
    }

    const { status, data } = await callAdminEdge<{
      success: boolean;
      token?: string;
      error?: string;
    }>("verify-pin", { pin: cleanPin });

    if (status === 200 && data.success && data.token) {
      const response = NextResponse.json({ success: true });
      response.cookies.set(ADMIN_TOKEN_COOKIE, data.token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 14, // 14 days
      });
      return response;
    }

    return NextResponse.json(
      { success: false, error: data?.error || "PIN incorrecto" },
      { status: status === 401 ? 401 : 400 }
    );
  } catch (err) {
    console.error("Error verifying PIN:", err);
    return NextResponse.json({ success: false, error: "Error interno del servidor" }, { status: 500 });
  }
}

export async function DELETE() {
  const response = NextResponse.json({ success: true });
  response.cookies.delete(ADMIN_TOKEN_COOKIE);
  return response;
}
