"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DashboardShell } from "@/components/dashboard-shell";
import { api, formatPrice } from "@/lib/api";
import type { Product } from "@/lib/types";

export default function SellerProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  async function load() {
    setProducts(await api<Product[]>("/api/products/mine"));
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <DashboardShell role="seller" title="My Products">
      <div className="overflow-x-auto rounded-[24px] border border-line bg-paper-strong">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              {["Name", "Category", "Price", "Sales", "Rating", "Status", "Created", "Actions"].map((heading) => (
                <th key={heading} className="px-4 py-3">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id} className="border-b border-line/70">
                <td className="px-4 py-3">{product.name}</td>
                <td className="px-4 py-3">{product.category}</td>
                <td className="px-4 py-3">{formatPrice(product.price)}</td>
                <td className="px-4 py-3">{product.totalSales}</td>
                <td className="px-4 py-3">{product.rating}</td>
                <td className="px-4 py-3">
                  {product.status}
                  {product.rejectionReason ? <p className="text-xs text-copper">{product.rejectionReason}</p> : null}
                </td>
                <td className="px-4 py-3">{new Date(product.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">
                  <button
                    className="text-copper"
                    onClick={async () => {
                      await api(`/api/products/${product._id}`, { method: "DELETE" });
                      toast.success("Product archived.");
                      load();
                    }}
                  >
                    Archive
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
