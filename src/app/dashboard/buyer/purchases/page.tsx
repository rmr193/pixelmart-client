"use client";

import { useEffect, useState } from "react";
import { DashboardShell } from "@/components/dashboard-shell";
import { api, formatPrice } from "@/lib/api";

type Order = {
  _id: string;
  orderNumber: string;
  createdAt: string;
  items: Array<{ name: string; productId: string }>;
  total: number;
  paymentStatus: string;
  orderStatus: string;
};

export default function BuyerPurchasesPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    api<Order[]>("/api/orders/mine").then(setOrders);
  }, []);

  return (
    <DashboardShell role="buyer" title="My Purchases">
      <div className="overflow-x-auto rounded-[24px] border border-line bg-paper-strong">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              {["Order ID", "Date", "Products", "Total", "Payment", "Status", "Download"].map((heading) => (
                <th key={heading} className="px-4 py-3">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} className="border-b border-line/70">
                <td className="px-4 py-3">{order.orderNumber}</td>
                <td className="px-4 py-3">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="px-4 py-3">{order.items.map((item) => item.name).join(", ")}</td>
                <td className="px-4 py-3">{formatPrice(order.total)}</td>
                <td className="px-4 py-3">{order.paymentStatus}</td>
                <td className="px-4 py-3">{order.orderStatus}</td>
                <td className="px-4 py-3">
                  {order.paymentStatus === "paid"
                    ? order.items.map((item) => (
                        <a key={item.productId} href={`${process.env.NEXT_PUBLIC_API_URL}/api/downloads/${item.productId}`} className="mr-2 text-copper">
                          {item.name}
                        </a>
                      ))
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardShell>
  );
}
