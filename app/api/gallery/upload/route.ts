import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      error: "Por favor utiliza el panel de administración (/admin) para subir imágenes.",
    },
    { status: 401 }
  );
}
