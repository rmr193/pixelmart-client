"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard-shell";
import { ProductCard } from "@/components/product-card";
import { api } from "@/lib/api";
import type { Product } from "@/lib/types";

export default function WishlistPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    api<Product[]>("/api/users/wishlist").then(setProducts);
  }, []);

  return (
    <DashboardShell role="buyer" title="Wishlist">
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </DashboardShell>
  );
}
