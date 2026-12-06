import { NextResponse } from "next/server";
import { callAdminEdge, getAdminCookieToken } from "@/lib/supabaseGallery";

export async function GET() {
  try {
    const token = await getAdminCookieToken();
    if (!token) {
      return NextResponse.json({ success: false, error: "No autorizado" }, { status: 401 });
    }

    const { status, data } = await callAdminEdge("get-config", {}, token);
    return NextResponse.json(data, { status });
  } catch (err) {
    console.error("Error getting admin config:", err);
    return NextResponse.json({ success: false, error: "Error al leer configuración" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const token = await getAdminCookieToken();
    if (!token) {
      return NextResponse.json({ success: false, error: "Sesión expirada. Ingresa tu PIN." }, { status: 401 });
    }

    const body = await req.json();
    const { status, data } = await callAdminEdge("update-config", body, token);
    return NextResponse.json(data, { status });
  } catch (err) {
    console.error("Error updating admin config:", err);
    return NextResponse.json(
      { success: false, error: "Error al guardar la configuración" },
      { status: 500 }
    );
  }
}
