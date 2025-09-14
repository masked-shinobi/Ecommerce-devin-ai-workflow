"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cart";
import { useToast } from "./ToastProvider";

export interface CartItemProps {
    id?: string;
    name?: string;
    price?: number;
    quantity?: number;
    image?: string;
    size?: string;
    color?: string;
    className?: string;
}

export default function CartItem({
    id = "1",
    name = "Air Max 270",
    price = 120.00,
    quantity = 1,
    image = "/shoes/shoe-1.jpg",
    size = "M",
    color = "Black",
    className = "",
}: CartItemProps) {
    const [itemQuantity, setItemQuantity] = useState(quantity);
    const [isUpdating, setIsUpdating] = useState(false);
    const { updateQuantity, removeItem } = useCartStore();
    const { showToast } = useToast();

    useEffect(() => {
        setItemQuantity(quantity);
    }, [quantity]);

    const handleQuantityChange = async (newQuantity: number) => {
        if (newQuantity < 1) {
            handleRemove();
            return;
        }

        setIsUpdating(true);
        setItemQuantity(newQuantity);

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 300));

        updateQuantity(id, newQuantity);
        setIsUpdating(false);

        showToast(`Updated quantity to ${newQuantity}`, "success", 2000);
    };

    const handleRemove = async () => {
        setIsUpdating(true);

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 200));

        removeItem(id);
        showToast(`${name} removed from cart`, "info", 2000);
    };

    return (
        <div className={`rounded-xl border border-light-300 bg-light-100 p-4 transition-all duration-200 ${isUpdating ? "opacity-50" : "opacity-100"
            } ${className}`}>
            <div className="flex gap-4">
                {/* Product Image */}
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-light-200">
                    <Image
                        src={image}
                        alt={name}
                        fill
                        sizes="96px"
                        className="object-cover transition-transform duration-200 hover:scale-105"
                    />
                </div>

                {/* Product Details */}
                <div className="flex flex-1 flex-col justify-between">
                    <div className="flex-1">
                        <h3 className="text-body-medium text-dark-900">{name}</h3>
                        <div className="mt-1 flex items-center gap-4 text-caption text-dark-700">
                            <span>Size: {size}</span>
                            <span>Color: {color}</span>
                        </div>
                    </div>

                    {/* Price and Quantity Controls */}
                    <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => handleQuantityChange(itemQuantity - 1)}
                                disabled={isUpdating || itemQuantity <= 1}
                                className="flex h-8 w-8 items-center justify-center rounded-md border border-light-300 text-dark-700 transition-colors hover:bg-light-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                aria-label="Decrease quantity"
                            >
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                                </svg>
                            </button>
                            <span className="min-w-[2rem] text-center text-body-medium text-dark-900">
                                {isUpdating ? (
                                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-dark-300 border-t-dark-900"></div>
                                ) : (
                                    itemQuantity
                                )}
                            </span>
                            <button
                                onClick={() => handleQuantityChange(itemQuantity + 1)}
                                disabled={isUpdating}
                                className="flex h-8 w-8 items-center justify-center rounded-md border border-light-300 text-dark-700 transition-colors hover:bg-light-200 disabled:opacity-50 disabled:cursor-not-allowed"
                                aria-label="Increase quantity"
                            >
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </button>
                        </div>

                        <div className="text-right">
                            <div className="text-body-medium text-dark-900">
                                ${(price * itemQuantity).toFixed(2)}
                            </div>
                            {itemQuantity > 1 && (
                                <div className="text-caption text-dark-700">
                                    ${price.toFixed(2)} each
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Remove Button */}
                <button
                    onClick={handleRemove}
                    disabled={isUpdating}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-dark-500 transition-colors hover:bg-red-50 hover:text-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label="Remove item"
                >
                    {isUpdating ? (
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-red-300 border-t-red-600"></div>
                    ) : (
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    )}
                </button>
            </div>
        </div>
    );
}
