import { supabase } from "./supabaseClient";

// Maps a DB row (snake_case) to the shape every component already expects (camelCase)
function mapProduct(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    category: row.category_id,
    brand: row.brand,
    image: row.image,
    gallery: row.gallery || [],
    description: row.description,
    specifications: row.specifications || {},
    price: Number(row.price),
    oldPrice: row.old_price ? Number(row.old_price) : null,
    discount: row.old_price ? Math.round(((row.old_price - row.price) / row.old_price) * 100) : 0,
    stock: row.stock,
    rating: Number(row.rating) || 0,
    reviewCount: row.review_count || 0,
    tags: row.tags || [],
    isNew: row.is_new,
    isFeatured: row.is_featured,
    isBestSeller: row.is_best_seller,
    createdAt: row.created_at,
  };
}

// Reverse map: camelCase form values -> DB row for insert/update
function toDbRow(product) {
  return {
    name: product.name,
    category_id: product.category,
    brand: product.brand,
    image: product.image,
    gallery: product.gallery || [],
    description: product.description,
    specifications: product.specifications || {},
    price: product.price,
    old_price: product.oldPrice || null,
    stock: product.stock,
    rating: product.rating || 0,
    review_count: product.reviewCount || 0,
    tags: product.tags || [],
    is_new: !!product.isNew,
    is_featured: !!product.isFeatured,
    is_best_seller: !!product.isBestSeller,
  };
}

export async function fetchProducts({ category, brands, maxPrice, minRating, search, sort } = {}) {
  let query = supabase.from("products").select("*");

  if (category && category !== "all") query = query.eq("category_id", category);
  if (brands && brands.length > 0) query = query.in("brand", brands);
  if (typeof maxPrice === "number") query = query.lte("price", maxPrice);
  if (minRating) query = query.gte("rating", minRating);
  if (search) query = query.or(`name.ilike.%${search}%,brand.ilike.%${search}%`);

  switch (sort) {
    case "price-asc":
      query = query.order("price", { ascending: true });
      break;
    case "price-desc":
      query = query.order("price", { ascending: false });
      break;
    case "rating-desc":
      query = query.order("rating", { ascending: false });
      break;
    case "newest":
      query = query.order("is_new", { ascending: false }).order("created_at", { ascending: false });
      break;
    case "name-asc":
      query = query.order("name", { ascending: true });
      break;
    default:
      query = query.order("is_featured", { ascending: false });
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data || []).map(mapProduct);
}

export async function fetchProductById(id) {
  const { data, error } = await supabase.from("products").select("*").eq("id", id).single();
  if (error) throw error;
  return mapProduct(data);
}

export async function fetchRelatedProducts(product, limit = 4) {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("category_id", product.category)
    .neq("id", product.id)
    .limit(limit);
  if (error) throw error;
  return (data || []).map(mapProduct);
}

export async function fetchFeaturedProducts(limit = 8) {
  const { data, error } = await supabase.from("products").select("*").eq("is_featured", true).limit(limit);
  if (error) throw error;
  return (data || []).map(mapProduct);
}

export async function fetchNewArrivals(limit = 8) {
  const { data, error } = await supabase.from("products").select("*").eq("is_new", true).limit(limit);
  if (error) throw error;
  return (data || []).map(mapProduct);
}

export async function fetchBestSellers(limit = 8) {
  const { data, error } = await supabase.from("products").select("*").eq("is_best_seller", true).limit(limit);
  if (error) throw error;
  return (data || []).map(mapProduct);
}

export async function fetchDealsProducts() {
  const { data, error } = await supabase.from("products").select("*").not("old_price", "is", null);
  if (error) throw error;
  return (data || []).map(mapProduct).filter((p) => p.discount > 0);
}

export async function fetchFlashSaleProducts(limit = 6) {
  const deals = await fetchDealsProducts();
  return deals.filter((p) => p.discount >= 10).sort((a, b) => b.discount - a.discount).slice(0, limit);
}

// ---------- Admin CRUD ----------
export async function createProduct(product) {
  const { data, error } = await supabase.from("products").insert(toDbRow(product)).select().single();
  if (error) throw error;
  return mapProduct(data);
}

export async function updateProduct(id, product) {
  const { data, error } = await supabase.from("products").update(toDbRow(product)).eq("id", id).select().single();
  if (error) throw error;
  return mapProduct(data);
}

export async function deleteProduct(id) {
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) throw error;
}

export async function fetchCategories() {
  const { data, error } = await supabase.from("categories").select("*").order("label");
  if (error) throw error;
  return data || [];
}

export async function fetchCategoriesWithCounts() {
  const [{ data: categories, error: catError }, { data: products, error: prodError }] = await Promise.all([
    supabase.from("categories").select("*").order("label"),
    supabase.from("products").select("category_id"),
  ]);
  if (catError) throw catError;
  if (prodError) throw prodError;
  const counts = {};
  (products || []).forEach((p) => {
    counts[p.category_id] = (counts[p.category_id] || 0) + 1;
  });
  return (categories || []).map((c) => ({ ...c, productCount: counts[c.id] || 0 }));
}

export async function createCategory({ id, label, icon }) {
  const { data, error } = await supabase.from("categories").insert({ id, label, icon }).select().single();
  if (error) throw error;
  return data;
}

export async function updateCategory(id, { label, icon }) {
  const { data, error } = await supabase.from("categories").update({ label, icon }).eq("id", id).select().single();
  if (error) throw error;
  return data;
}

export async function deleteCategory(id) {
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) throw error;
}
