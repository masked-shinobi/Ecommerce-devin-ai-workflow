"use client";

import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cart";
import { useToast } from "./ToastProvider";
import { useRouter } from "next/navigation";

export interface CheckoutFormProps {
    className?: string;
}

export default function CheckoutForm({ className = "" }: CheckoutFormProps) {
    const { items, clearCart } = useCartStore();
    const { showToast } = useToast();
    const router = useRouter();

    const [formData, setFormData] = useState({
        email: "",
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        country: "US",
        phone: "",
        cardNumber: "",
        expiryDate: "",
        cvv: "",
        cardName: "",
        billingAddress: "",
        billingCity: "",
        billingState: "",
        billingZipCode: "",
        sameAsShipping: true,
    });

    const [currentStep, setCurrentStep] = useState(1);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formErrors, setFormErrors] = useState<Record<string, string>>({});

    // Redirect if cart is empty
    useEffect(() => {
        if (items.length === 0) {
            showToast("Your cart is empty", "warning");
            router.push("/cart");
        }
    }, [items.length, router, showToast]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
        }));
    };

    const validateStep = (step: number): boolean => {
        const errors: Record<string, string> = {};

        if (step === 1) {
            if (!formData.email) errors.email = "Email is required";
            if (!formData.firstName) errors.firstName = "First name is required";
            if (!formData.lastName) errors.lastName = "Last name is required";
            if (!formData.address) errors.address = "Address is required";
            if (!formData.city) errors.city = "City is required";
            if (!formData.state) errors.state = "State is required";
            if (!formData.zipCode) errors.zipCode = "ZIP code is required";
        }

        if (step === 2) {
            if (!formData.cardName) errors.cardName = "Card name is required";
            if (!formData.cardNumber) errors.cardNumber = "Card number is required";
            if (!formData.expiryDate) errors.expiryDate = "Expiry date is required";
            if (!formData.cvv) errors.cvv = "CVV is required";
        }

        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleNext = () => {
        if (validateStep(currentStep) && currentStep < 3) {
            setCurrentStep(currentStep + 1);
        }
    };

    const handlePrevious = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateStep(3)) return;

        setIsSubmitting(true);

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Clear cart and redirect
        clearCart();
        showToast("Order placed successfully!", "success", 3000);

        // Redirect to success page
        setTimeout(() => {
            router.push("/order-success");
        }, 1000);
    };

    const steps = [
        { number: 1, title: "Shipping Information", description: "Where should we send your order?" },
        { number: 2, title: "Payment Details", description: "How would you like to pay?" },
        { number: 3, title: "Review & Place Order", description: "Review your order details" },
    ];

    return (
        <div className={`space-y-8 ${className}`}>
            {/* Progress Steps */}
            <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                    <div key={step.number} className="flex items-center">
                        <div className="flex flex-col items-center">
                            <div className={`flex h-10 w-10 items-center justify-center rounded-full border-2 ${currentStep >= step.number
                                ? "border-dark-900 bg-dark-900 text-light-100"
                                : "border-light-300 text-dark-500"
                                }`}>
                                {currentStep > step.number ? (
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                ) : (
                                    <span className="text-sm font-medium">{step.number}</span>
                                )}
                            </div>
                            <div className="mt-2 text-center">
                                <div className={`text-caption font-medium ${currentStep >= step.number ? "text-dark-900" : "text-dark-500"
                                    }`}>
                                    {step.title}
                                </div>
                                <div className="text-footnote text-dark-700">{step.description}</div>
                            </div>
                        </div>
                        {index < steps.length - 1 && (
                            <div className={`mx-4 h-0.5 w-16 ${currentStep > step.number ? "bg-dark-900" : "bg-light-300"
                                }`} />
                        )}
                    </div>
                ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Step 1: Shipping Information */}
                {currentStep === 1 && (
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-heading-3 text-dark-900">Shipping Information</h2>
                            <p className="mt-1 text-body text-dark-700">Enter your shipping details</p>
                        </div>

                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div>
                                <label htmlFor="email" className="block text-body-medium text-dark-900">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    className={`mt-1 w-full rounded-lg border px-3 py-2 text-body text-dark-900 focus:outline-none focus:ring-1 ${formErrors.email ? "border-red-300 focus:border-red-500 focus:ring-red-500" : "border-light-300 focus:border-dark-500 focus:ring-dark-500"
                                        }`}
                                />
                                {formErrors.email && (
                                    <p className="mt-1 text-caption text-red-600">{formErrors.email}</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="phone" className="block text-body-medium text-dark-900">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="firstName" className="block text-body-medium text-dark-900">
                                    First Name *
                                </label>
                                <input
                                    type="text"
                                    id="firstName"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleInputChange}
                                    required
                                    className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="lastName" className="block text-body-medium text-dark-900">
                                    Last Name *
                                </label>
                                <input
                                    type="text"
                                    id="lastName"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleInputChange}
                                    required
                                    className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label htmlFor="address" className="block text-body-medium text-dark-900">
                                    Street Address *
                                </label>
                                <input
                                    type="text"
                                    id="address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    required
                                    className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="city" className="block text-body-medium text-dark-900">
                                    City *
                                </label>
                                <input
                                    type="text"
                                    id="city"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleInputChange}
                                    required
                                    className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="state" className="block text-body-medium text-dark-900">
                                    State *
                                </label>
                                <select
                                    id="state"
                                    name="state"
                                    value={formData.state}
                                    onChange={handleInputChange}
                                    required
                                    className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                >
                                    <option value="">Select State</option>
                                    <option value="CA">California</option>
                                    <option value="NY">New York</option>
                                    <option value="TX">Texas</option>
                                    <option value="FL">Florida</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="zipCode" className="block text-body-medium text-dark-900">
                                    ZIP Code *
                                </label>
                                <input
                                    type="text"
                                    id="zipCode"
                                    name="zipCode"
                                    value={formData.zipCode}
                                    onChange={handleInputChange}
                                    required
                                    className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="country" className="block text-body-medium text-dark-900">
                                    Country *
                                </label>
                                <select
                                    id="country"
                                    name="country"
                                    value={formData.country}
                                    onChange={handleInputChange}
                                    required
                                    className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                >
                                    <option value="US">United States</option>
                                    <option value="CA">Canada</option>
                                    <option value="UK">United Kingdom</option>
                                </select>
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 2: Payment Details */}
                {currentStep === 2 && (
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-heading-3 text-dark-900">Payment Details</h2>
                            <p className="mt-1 text-body text-dark-700">Enter your payment information</p>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label htmlFor="cardName" className="block text-body-medium text-dark-900">
                                    Name on Card *
                                </label>
                                <input
                                    type="text"
                                    id="cardName"
                                    name="cardName"
                                    value={formData.cardName}
                                    onChange={handleInputChange}
                                    required
                                    className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                />
                            </div>

                            <div>
                                <label htmlFor="cardNumber" className="block text-body-medium text-dark-900">
                                    Card Number *
                                </label>
                                <input
                                    type="text"
                                    id="cardNumber"
                                    name="cardNumber"
                                    value={formData.cardNumber}
                                    onChange={handleInputChange}
                                    placeholder="1234 5678 9012 3456"
                                    required
                                    className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="expiryDate" className="block text-body-medium text-dark-900">
                                        Expiry Date *
                                    </label>
                                    <input
                                        type="text"
                                        id="expiryDate"
                                        name="expiryDate"
                                        value={formData.expiryDate}
                                        onChange={handleInputChange}
                                        placeholder="MM/YY"
                                        required
                                        className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="cvv" className="block text-body-medium text-dark-900">
                                        CVV *
                                    </label>
                                    <input
                                        type="text"
                                        id="cvv"
                                        name="cvv"
                                        value={formData.cvv}
                                        onChange={handleInputChange}
                                        placeholder="123"
                                        required
                                        className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                    />
                                </div>
                            </div>

                            {/* Billing Address */}
                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <input
                                        type="checkbox"
                                        id="sameAsShipping"
                                        name="sameAsShipping"
                                        checked={formData.sameAsShipping}
                                        onChange={handleInputChange}
                                        className="h-4 w-4 accent-dark-900"
                                    />
                                    <label htmlFor="sameAsShipping" className="ml-2 text-body text-dark-900">
                                        Billing address same as shipping
                                    </label>
                                </div>

                                {!formData.sameAsShipping && (
                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div className="sm:col-span-2">
                                            <label htmlFor="billingAddress" className="block text-body-medium text-dark-900">
                                                Billing Address *
                                            </label>
                                            <input
                                                type="text"
                                                id="billingAddress"
                                                name="billingAddress"
                                                value={formData.billingAddress}
                                                onChange={handleInputChange}
                                                className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="billingCity" className="block text-body-medium text-dark-900">
                                                City *
                                            </label>
                                            <input
                                                type="text"
                                                id="billingCity"
                                                name="billingCity"
                                                value={formData.billingCity}
                                                onChange={handleInputChange}
                                                className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="billingState" className="block text-body-medium text-dark-900">
                                                State *
                                            </label>
                                            <select
                                                id="billingState"
                                                name="billingState"
                                                value={formData.billingState}
                                                onChange={handleInputChange}
                                                className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                            >
                                                <option value="">Select State</option>
                                                <option value="CA">California</option>
                                                <option value="NY">New York</option>
                                                <option value="TX">Texas</option>
                                                <option value="FL">Florida</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label htmlFor="billingZipCode" className="block text-body-medium text-dark-900">
                                                ZIP Code *
                                            </label>
                                            <input
                                                type="text"
                                                id="billingZipCode"
                                                name="billingZipCode"
                                                value={formData.billingZipCode}
                                                onChange={handleInputChange}
                                                className="mt-1 w-full rounded-lg border border-light-300 px-3 py-2 text-body text-dark-900 focus:border-dark-500 focus:outline-none focus:ring-1 focus:ring-dark-500"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Step 3: Review & Place Order */}
                {currentStep === 3 && (
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-heading-3 text-dark-900">Review Your Order</h2>
                            <p className="mt-1 text-body text-dark-700">Please review your order details before placing it</p>
                        </div>

                        <div className="space-y-4">
                            <div className="rounded-lg border border-light-300 p-4">
                                <h3 className="text-body-medium text-dark-900">Shipping Address</h3>
                                <p className="mt-1 text-body text-dark-700">
                                    {formData.firstName} {formData.lastName}<br />
                                    {formData.address}<br />
                                    {formData.city}, {formData.state} {formData.zipCode}<br />
                                    {formData.country}
                                </p>
                            </div>

                            <div className="rounded-lg border border-light-300 p-4">
                                <h3 className="text-body-medium text-dark-900">Payment Method</h3>
                                <p className="mt-1 text-body text-dark-700">
                                    {formData.cardName}<br />
                                    **** **** **** {formData.cardNumber.slice(-4)}<br />
                                    Expires: {formData.expiryDate}
                                </p>
                            </div>
                        </div>

                        <div className="rounded-lg bg-green-50 p-4">
                            <div className="flex items-center gap-2">
                                <svg className="h-5 w-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                <span className="text-body-medium text-green-800">Secure Checkout</span>
                            </div>
                            <p className="mt-1 text-caption text-green-700">
                                Your payment information is encrypted and secure
                            </p>
                        </div>
                    </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between">
                    {currentStep > 1 && (
                        <button
                            type="button"
                            onClick={handlePrevious}
                            className="rounded-lg border border-light-300 px-6 py-3 text-body-medium text-dark-900 transition-colors hover:bg-light-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-500"
                        >
                            Previous
                        </button>
                    )}

                    <div className="ml-auto">
                        {currentStep < 3 ? (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="rounded-lg bg-dark-900 px-6 py-3 text-body-medium text-light-100 transition-colors hover:bg-dark-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-dark-500"
                            >
                                Next
                            </button>
                        ) : (
                            <button
                                type="submit"
                                className="rounded-lg bg-green-600 px-8 py-3 text-body-medium text-light-100 transition-colors hover:bg-green-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
                            >
                                Place Order
                            </button>
                        )}
                    </div>
                </div>
            </form>
        </div>
    );
}
