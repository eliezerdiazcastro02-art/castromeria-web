import { NextResponse } from "next/server";
import { callAdminEdge } from "@/lib/supabaseGallery";

export async function POST() {
  try {
    const { status, data } = await callAdminEdge<{
      success: boolean;
      email?: string;
      error?: string;
    }>("recover-info", {});

    if (status !== 200 || !data.success) {
      return NextResponse.json(
        { success: false, error: data?.error || "Error al solicitar recuperación" },
        { status: status || 500 }
      );
    }

    const masked = data.email || "ca***@gmail.com";

    return NextResponse.json({
      success: true,
      email: masked,
      sentViaSMTP: false,
      message: `Si necesitas restablecer tu PIN, contacta al soporte o revisa tu correo ${masked}.`,
    });
  } catch (err) {
    console.error("Error in recover route:", err);
    return NextResponse.json(
      { success: false, error: "Error al procesar la recuperación" },
      { status: 500 }
    );
  }
}
