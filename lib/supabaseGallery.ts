import { cookies } from "next/headers";
import { GalleryPost } from "@/data/galleryPosts";

export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://fuasovsyfvutzvdyfeod.supabase.co";

export const SUPABASE_PUBLISHABLE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  "sb_publishable_DgoxL3TNuv_rjW8hpXVhfg_utd3PXip";

export const ADMIN_TOKEN_COOKIE = "castromeria_admin_token";

export interface CategoryItem {
  id: string;
  name: string;
}

/**
 * Maps a snake_case Supabase row from gallery_posts into the frontend GalleryPost shape.
 */
export function mapRowToPost(row: Record<string, any>): GalleryPost & { createdAt?: string } {
  return {
    id: String(row.id),
    title: String(row.title || "Pieza Fabricada"),
    category: String(row.category || ""),
    categoryLabel: String(row.category_label || row.category || ""),
    image: String(row.image || ""),
    material: String(row.material || ""),
    tolerancia: row.tolerancia ? String(row.tolerancia) : "",
    description: String(
      row.description || "Fabricación a medida realizada en taller Castromeria."
    ),
    likes: typeof row.likes === "number" ? row.likes : 1,
    featured: typeof row.featured === "boolean" ? row.featured : true,
    createdAt: row.created_at ? String(row.created_at) : undefined,
  };
}

/**
 * Fetches public gallery posts ordered newest-first directly from Supabase REST API.
 */
export async function fetchPublicPosts(): Promise<GalleryPost[]> {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/gallery_posts?select=*&order=created_at.desc`,
    {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase posts fetch failed (${res.status}): ${errText}`);
  }

  const rows = (await res.json()) as Record<string, any>[];
  return Array.isArray(rows) ? rows.map(mapRowToPost) : [];
}

/**
 * Fetches public gallery categories ordered by sort_order then created_at.
 */
export async function fetchPublicCategories(): Promise<CategoryItem[]> {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/gallery_categories?select=id,name&order=sort_order.asc,created_at.asc`,
    {
      headers: {
        apikey: SUPABASE_PUBLISHABLE_KEY,
      },
      cache: "no-store",
    }
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Supabase categories fetch failed (${res.status}): ${errText}`);
  }

  const rows = (await res.json()) as CategoryItem[];
  return Array.isArray(rows) ? rows : [];
}

/**
 * Reads the signed HttpOnly admin token cookie from the current Next.js request context.
 */
export async function getAdminCookieToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_TOKEN_COOKIE)?.value || null;
}

/**
 * Invokes the deployed gallery-admin Supabase Edge Function for authenticated admin actions.
 */
export async function callAdminEdge<T = any>(
  action: string,
  payload: Record<string, unknown> = {},
  adminToken?: string | null
): Promise<{ status: number; data: T }> {
  const headers: Record<string, string> = {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    "Content-Type": "application/json",
  };

  if (adminToken) {
    headers["x-admin-token"] = adminToken;
  }

  const res = await fetch(`${SUPABASE_URL}/functions/v1/gallery-admin`, {
    method: "POST",
    headers,
    body: JSON.stringify({ action, ...payload }),
    cache: "no-store",
  });

  let data: T;
  try {
    data = (await res.json()) as T;
  } catch {
    data = { success: false, error: "Respuesta inválida del servidor" } as T;
  }

  return { status: res.status, data };
}
