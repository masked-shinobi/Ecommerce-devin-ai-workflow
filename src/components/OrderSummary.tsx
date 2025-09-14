"use client";

import { useCartStore } from "@/store/cart";
import Link from "next/link";

export interface OrderSummaryProps {
    className?: string;
}

export default function OrderSummary({ className = "" }: OrderSummaryProps) {
    const { items, subtotal, shipping, tax, total } = useCartStore();

    return (
        <div className={`rounded-xl border border-light-300 bg-light-100 p-6 ${className}`}>
            <h2 className="mb-6 text-heading-3 text-dark-900">Order Summary</h2>

            <div className="space-y-4">
                {/* Items Count */}
                <div className="flex justify-between text-body text-dark-700">
                    <span>Items ({items.length})</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>

                {/* Shipping */}
                <div className="flex justify-between text-body text-dark-700">
                    <span>Shipping</span>
                    <span>
                        {shipping === 0 ? (
                            <span className="text-green-600">Free</span>
                        ) : (
                            `$${shipping.toFixed(2)}`
                        )}
                    </span>
                </div>

                {/* Tax */}
                <div className="flex justify-between text-body text-dark-700">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                </div>

                {/* Free Shipping Notice */}
                {subtotal <= 100 && (
                    <div className="rounded-lg bg-green-50 p-3 text-caption text-green-700">
                        Add ${(100 - subtotal).toFixed(2)} more for free shipping
                    </div>
                )}

                {/* Divider */}
                <div className="border-t border-light-300"></div>

                {/* Total */}
                <div className="flex justify-between text-heading-3 text-dark-900">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                </div>
            </div>

            {/* Checkout Button */}
            <Link
                href="/checkout"
                className="mt-6 block w-full rounded-lg bg-dark-900 px-6 py-3 text-center text-body-medium text-light-100 transition-colors hover:bg-dark-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-500"
            >
                Proceed to Checkout
            </Link>

            {/* Continue Shopping */}
            <Link
                href="/products"
                className="mt-3 block w-full rounded-lg border border-light-300 px-6 py-3 text-center text-body-medium text-dark-900 transition-colors hover:bg-light-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-500"
            >
                Continue Shopping
            </Link>

            {/* Security Notice */}
            <div className="mt-6 flex items-center gap-2 text-caption text-dark-700">
                <svg className="h-4 w-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>Secure checkout with SSL encryption</span>
            </div>
        </div>
    );
}
