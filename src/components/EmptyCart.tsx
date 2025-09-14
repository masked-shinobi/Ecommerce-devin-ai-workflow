import Link from "next/link";

export interface EmptyCartProps {
    className?: string;
}

export default function EmptyCart({ className = "" }: EmptyCartProps) {
    return (
        <main className={`mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8 ${className}`}>
            <div className="text-center">
                {/* Empty Cart Icon */}
                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-light-200">
                    <svg className="h-12 w-12 text-dark-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
                    </svg>
                </div>

                {/* Empty Cart Message */}
                <h1 className="mt-6 text-heading-2 text-dark-900">Your cart is empty</h1>
                <p className="mt-4 text-lead text-dark-700">
                    Looks like you haven't added any items to your cart yet. Start shopping to fill it up!
                </p>

                {/* Action Button */}
                <div className="mt-8">
                    <Link
                        href="/products"
                        className="inline-flex items-center justify-center rounded-lg bg-dark-900 px-8 py-3 text-body-medium text-light-100 transition-colors hover:bg-dark-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-500"
                    >
                        Start Shopping
                    </Link>
                </div>

                {/* Popular Categories */}
                <div className="mt-12">
                    <h2 className="text-heading-3 text-dark-900">Popular Categories</h2>
                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                        <Link
                            href="/products?category=athletic"
                            className="group rounded-lg border border-light-300 p-4 text-center transition-colors hover:border-dark-500 hover:bg-light-50"
                        >
                            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-light-200 group-hover:bg-dark-100">
                                <svg className="h-6 w-6 text-dark-600 group-hover:text-dark-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                            </div>
                            <h3 className="text-body-medium text-dark-900">Athletic</h3>
                            <p className="text-caption text-dark-700">Performance shoes</p>
                        </Link>

                        <Link
                            href="/products?category=casual"
                            className="group rounded-lg border border-light-300 p-4 text-center transition-colors hover:border-dark-500 hover:bg-light-50"
                        >
                            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-light-200 group-hover:bg-dark-100">
                                <svg className="h-6 w-6 text-dark-600 group-hover:text-dark-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </div>
                            <h3 className="text-body-medium text-dark-900">Casual</h3>
                            <p className="text-caption text-dark-700">Everyday comfort</p>
                        </Link>

                        <Link
                            href="/products?category=formal"
                            className="group rounded-lg border border-light-300 p-4 text-center transition-colors hover:border-dark-500 hover:bg-light-50"
                        >
                            <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-light-200 group-hover:bg-dark-100">
                                <svg className="h-6 w-6 text-dark-600 group-hover:text-dark-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m8 0V6a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2V6" />
                                </svg>
                            </div>
                            <h3 className="text-body-medium text-dark-900">Formal</h3>
                            <p className="text-caption text-dark-700">Business & dress shoes</p>
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
