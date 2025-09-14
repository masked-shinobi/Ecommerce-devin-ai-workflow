"use client";

import { CartItem, OrderSummary, EmptyCart } from "@/components";
import { useCartStore } from "@/store/cart";
import Link from "next/link";

export default function CartPage() {
    const { items } = useCartStore();

    if (items.length === 0) {
        return <EmptyCart />;
    }

    return (
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <header className="py-6">
                <h1 className="text-heading-3 text-dark-900">Shopping Cart</h1>
                <p className="mt-2 text-body text-dark-700">
                    Review your items and proceed to checkout
                </p>
            </header>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px]">
                {/* Cart Items */}
                <div className="space-y-6">
                    {items.map((item) => (
                        <CartItem
                            key={item.id}
                            id={item.id}
                            name={item.name}
                            price={item.price}
                            quantity={item.quantity}
                            image={item.image}
                            size={item.size}
                            color={item.color}
                        />
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:sticky lg:top-24">
                    <OrderSummary />
                </div>
            </div>
        </main>
    );
}
