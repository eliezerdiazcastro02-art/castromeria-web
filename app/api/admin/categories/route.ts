import { NextResponse } from "next/server";
import {
  callAdminEdge,
  fetchPublicCategories,
  getAdminCookieToken,
} from "@/lib/supabaseGallery";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const categories = await fetchPublicCategories();
    return NextResponse.json(
      { success: true, categories },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err: any) {
    console.error("Error reading categories:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Error al cargar categorías", categories: [] },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const token = await getAdminCookieToken();
    if (!token) {
      return NextResponse.json(
        { success: false, error: "Sesión expirada. Vuelve a ingresar tu PIN." },
        { status: 401 }
      );
    }

    const { name } = await req.json();
    const { status, data } = await callAdminEdge("create-category", { name }, token);
    return NextResponse.json(data, { status });
  } catch (error: any) {
    console.error("Error adding category:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Error al crear categoría" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const token = await getAdminCookieToken();
    if (!token) {
      return NextResponse.json(
        { success: false, error: "Sesión expirada. Vuelve a ingresar tu PIN." },
        { status: 401 }
      );
    }

    const { id } = await req.json();
    const { status, data } = await callAdminEdge("delete-category", { id }, token);
    return NextResponse.json(data, { status });
  } catch (error: any) {
    console.error("Error deleting category:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Error al eliminar categoría" },
      { status: 500 }
    );
  }
}
