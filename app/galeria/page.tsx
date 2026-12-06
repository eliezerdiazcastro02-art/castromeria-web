import GaleriaClient from "@/components/GaleriaClient";
import { initialGalleryPosts, GalleryPost } from "@/data/galleryPosts";
import {
  CategoryItem,
  fetchPublicCategories,
  fetchPublicPosts,
} from "@/lib/supabaseGallery";

export const dynamic = "force-dynamic";

export default async function GaleriaPage() {
  let posts: GalleryPost[] = initialGalleryPosts;
  let categories: CategoryItem[] = [];

  try {
    const [fetchedPosts, fetchedCategories] = await Promise.all([
      fetchPublicPosts(),
      fetchPublicCategories(),
    ]);
    posts = fetchedPosts;
    categories = fetchedCategories;
  } catch (err) {
    console.error("Failed to fetch gallery data on SSR:", err);
  }

  return <GaleriaClient initialPosts={posts} initialCategories={categories} />;
}
