import { CheckoutForm, OrderSummary } from "@/components";
import { getCurrentUser } from "@/lib/auth/actions";

export default async function CheckoutPage() {
    const user = await getCurrentUser();

    return (
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <header className="py-6">
                <h1 className="text-heading-3 text-dark-900">Checkout</h1>
                <p className="mt-2 text-body text-dark-700">
                    Complete your order securely
                </p>
            </header>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_400px]">
                {/* Checkout Form */}
                <div>
                    <CheckoutForm />
                </div>

                {/* Order Summary */}
                <div className="lg:sticky lg:top-24">
                    <OrderSummary />
                </div>
            </div>
        </main>
    );
}
