import Link from "next/link";

export default function PaymentCancelledPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <h1 className="display text-5xl">Payment Cancelled</h1>
      <p className="mt-4 text-muted">Checkout was cancelled. Your cart is still available.</p>
      <Link href="/cart" className="mt-8 inline-flex h-12 items-center rounded-full bg-copper px-6 text-white">
        Return to cart
      </Link>
    </div>
  );
}
