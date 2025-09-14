import Link from "next/link";

export default function OrderSuccessPage() {
    return (
        <main className="mx-auto max-w-2xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="text-center">
                {/* Success Icon */}
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                    <svg className="h-8 w-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>

                {/* Success Message */}
                <h1 className="mt-6 text-heading-2 text-dark-900">Order Placed Successfully!</h1>
                <p className="mt-4 text-lead text-dark-700">
                    Thank you for your purchase. We've sent you a confirmation email with your order details.
                </p>

                {/* Order Details */}
                <div className="mt-8 rounded-lg border border-light-300 bg-light-100 p-6 text-left">
                    <h2 className="mb-4 text-heading-3 text-dark-900">Order Summary</h2>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-body text-dark-700">Order Number</span>
                            <span className="text-body-medium text-dark-900">#ORD-{Math.random().toString(36).substr(2, 8).toUpperCase()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-body text-dark-700">Order Date</span>
                            <span className="text-body-medium text-dark-900">{new Date().toLocaleDateString()}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-body text-dark-700">Estimated Delivery</span>
                            <span className="text-body-medium text-dark-900">
                                {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Next Steps */}
                <div className="mt-8">
                    <h3 className="text-heading-3 text-dark-900">What's Next?</h3>
                    <div className="mt-4 space-y-3 text-left">
                        <div className="flex items-start gap-3">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-100 text-green-600">
                                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div>
                                <p className="text-body-medium text-dark-900">Order Confirmation</p>
                                <p className="text-caption text-dark-700">We've received your order and are processing it</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-light-200 text-dark-500">
                                <span className="text-xs font-medium">2</span>
                            </div>
                            <div>
                                <p className="text-body-medium text-dark-900">Order Processing</p>
                                <p className="text-caption text-dark-700">We're preparing your items for shipment</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-light-200 text-dark-500">
                                <span className="text-xs font-medium">3</span>
                            </div>
                            <div>
                                <p className="text-body-medium text-dark-900">Shipped</p>
                                <p className="text-caption text-dark-700">Your order is on its way to you</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-light-200 text-dark-500">
                                <span className="text-xs font-medium">4</span>
                            </div>
                            <div>
                                <p className="text-body-medium text-dark-900">Delivered</p>
                                <p className="text-caption text-dark-700">Your order has been delivered</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
                    <Link
                        href="/products"
                        className="inline-flex items-center justify-center rounded-lg bg-dark-900 px-6 py-3 text-body-medium text-light-100 transition-colors hover:bg-dark-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-500"
                    >
                        Continue Shopping
                    </Link>
                    <Link
                        href="/orders"
                        className="inline-flex items-center justify-center rounded-lg border border-light-300 px-6 py-3 text-body-medium text-dark-900 transition-colors hover:bg-light-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-500"
                    >
                        View Order History
                    </Link>
                </div>

                {/* Support Info */}
                <div className="mt-8 rounded-lg bg-blue-50 p-4">
                    <div className="flex items-start gap-3">
                        <svg className="h-5 w-5 text-blue-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                            <p className="text-body-medium text-blue-900">Need Help?</p>
                            <p className="text-caption text-blue-700">
                                If you have any questions about your order, please contact our support team at{" "}
                                <a href="mailto:support@example.com" className="underline hover:no-underline">
                                    support@example.com
                                </a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
