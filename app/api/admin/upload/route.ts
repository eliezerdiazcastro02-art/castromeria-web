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

    const contentType = req.headers.get("content-type") || "";

    // Primary path: direct-to-storage upload already completed on client, save metadata in DB
    if (contentType.includes("application/json")) {
      const body = await req.json();
      const { status, data } = await callAdminEdge(
        "upload-and-create-post",
        {
          title: body.title,
          category: body.category,
          categoryLabel: body.categoryLabel,
          material: body.material,
          tolerancia: body.tolerancia,
          description: body.description,
          imageUrl: body.imageUrl,
          storagePath: body.storagePath,
        },
        token
      );
      return NextResponse.json(data, { status });
    }

    // Fallback path: FormData upload (< 4MB) proxied to Supabase Storage via Edge Function
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const title = ((formData.get("title") as string) || "Pieza Fabricada").trim();
    const category = ((formData.get("category") as string) || "").trim();
    const categoryLabel = ((formData.get("categoryLabel") as string) || "").trim();
    const material = ((formData.get("material") as string) || "").trim();
    const tolerancia = ((formData.get("tolerancia") as string) || "").trim();
    const rawDesc = ((formData.get("description") as string) || "").trim();
    const description = rawDesc || "Fabricación a medida realizada en taller Castromeria.";

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No se seleccionó ningún archivo de imagen" },
        { status: 400 }
      );
    }

    if (!category || category === "all" || category === "general") {
      return NextResponse.json(
        { success: false, error: "La categoría es obligatoria para publicar la foto." },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const base64Data = Buffer.from(bytes).toString("base64");

    const { status, data } = await callAdminEdge(
      "upload-and-create-post",
      {
        base64Data,
        contentType: file.type || "image/jpeg",
        filename: file.name,
        title,
        category,
        categoryLabel,
        material,
        tolerancia,
        description,
      },
      token
    );

    return NextResponse.json(data, { status });
  } catch (error: any) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Error al subir la imagen" },
      { status: 500 }
    );
  }
}
