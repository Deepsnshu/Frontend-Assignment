"use client";

import useSWR from "swr";
import ProductCard from "@/components/ProductCard";
import { fetchProductById } from "@/data/products";
import { notFound } from "next/navigation";
import ProductDetailsWrapper from "./ProductDetailsWrapper";

// ✅ SWR fetcher
const fetcher = (url) => fetch(url).then((res) => res.json());

/* =======================
   1. Products Page (List)
   ======================= */
export function ProductsPage() {
  const { data: products, error, isLoading } = useSWR("/api/products", fetcher, {
    revalidateOnFocus: false, // page wapas aane par dobara fetch mat karo
    dedupingInterval: 300000, // 5 min cache
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Failed to load products</p>;

  return (
    <div className="grid grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

/* ===========================
   2. Product Details (Single)
   =========================== */
export default async function ProductPage({ params }) {
  // ✅ params resolve karna zaruri
  const resolvedParams = await params;
  const { id } = resolvedParams;

  const product = await fetchProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="p-8 bg-white rounded-lg shadow-xl">
      <ProductDetailsWrapper product={product} />
    </div>
  );
}