import { NextResponse } from "next/server";
import {
  callAdminEdge,
  fetchPublicPosts,
  getAdminCookieToken,
} from "@/lib/supabaseGallery";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const posts = await fetchPublicPosts();
    return NextResponse.json(
      { success: true, posts },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err: any) {
    console.error("Error loading posts:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Error al cargar las fotos", posts: [] },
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
    if (!id) {
      return NextResponse.json({ success: false, error: "Falta el ID del post" }, { status: 400 });
    }

    const { status, data } = await callAdminEdge("delete-post", { id }, token);
    return NextResponse.json(data, { status });
  } catch (error: any) {
    console.error("Error deleting post:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Error al eliminar la foto" },
      { status: 500 }
    );
  }
}
