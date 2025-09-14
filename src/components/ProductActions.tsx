"use client";

import { useState } from "react";
import { Heart, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { useToast } from "./ToastProvider";

export interface ProductActionsProps {
    productId: string;
    productName: string;
    price: number;
    image?: string;
    selectedSize?: string;
    selectedColor?: string;
    className?: string;
}

export default function ProductActions({
    productId,
    productName,
    price,
    image,
    selectedSize = "M",
    selectedColor = "Default",
    className = "",
}: ProductActionsProps) {
    const [isAddingToCart, setIsAddingToCart] = useState(false);
    const [isFavorited, setIsFavorited] = useState(false);
    const { addItem, isItemInCart } = useCartStore();
    const { showToast } = useToast();

    const variantId = `${productId}-${selectedSize}-${selectedColor}`;
    const isInCart = isItemInCart(variantId);

    const handleAddToCart = async () => {
        if (!selectedSize) {
            showToast("Please select a size", "warning");
            return;
        }

        setIsAddingToCart(true);

        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500));

        const cartItem = {
            id: `${productId}-${Date.now()}`, // Unique ID for this specific variant
            name: productName,
            price: price,
            image: image,
            size: selectedSize,
            color: selectedColor,
            variantId: variantId,
            maxQuantity: 10,
        };

        addItem(cartItem);
        setIsAddingToCart(false);

        if (isInCart) {
            showToast(`Updated ${productName} in cart`, "success");
        } else {
            showToast(`${productName} added to cart`, "success");
        }
    };

    const handleToggleFavorite = () => {
        setIsFavorited(!isFavorited);
        showToast(
            isFavorited ? "Removed from favorites" : "Added to favorites",
            "info"
        );
    };

    return (
        <div className={`flex flex-col gap-3 ${className}`}>
            <button
                onClick={handleAddToCart}
                disabled={isAddingToCart}
                className={`flex items-center justify-center gap-2 rounded-full px-6 py-4 text-body-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-500 ${isAddingToCart
                        ? "bg-dark-700 text-light-100 cursor-not-allowed"
                        : isInCart
                            ? "bg-green-600 text-light-100 hover:bg-green-700"
                            : "bg-dark-900 text-light-100 hover:opacity-90"
                    }`}
            >
                {isAddingToCart ? (
                    <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-light-100 border-t-transparent"></div>
                        Adding...
                    </>
                ) : (
                    <>
                        <ShoppingBag className="h-5 w-5" />
                        {isInCart ? "Update in Bag" : "Add to Bag"}
                    </>
                )}
            </button>

            <button
                onClick={handleToggleFavorite}
                className={`flex items-center justify-center gap-2 rounded-full border px-6 py-4 text-body-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-500 ${isFavorited
                        ? "border-red-300 bg-red-50 text-red-700 hover:bg-red-100"
                        : "border-light-300 text-dark-900 hover:border-dark-500"
                    }`}
            >
                <Heart className={`h-5 w-5 ${isFavorited ? "fill-current" : ""}`} />
                {isFavorited ? "Favorited" : "Favorite"}
            </button>
        </div>
    );
}
