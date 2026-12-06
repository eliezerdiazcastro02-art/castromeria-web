import { NextResponse } from "next/server";
import { callAdminEdge, getAdminCookieToken } from "@/lib/supabaseGallery";

export async function POST(req: Request) {
  try {
    const token = await getAdminCookieToken();
    if (!token) {
      return NextResponse.json(
        { success: false, error: "Sesión expirada. Vuelve a ingresar tu PIN." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const filename = String(body?.filename || "foto.jpg").trim();

    const { status, data } = await callAdminEdge("create-upload-url", { filename }, token);
    return NextResponse.json(data, { status });
  } catch (error: any) {
    console.error("Upload URL error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Error al preparar la subida" },
      { status: 500 }
    );
  }
}
