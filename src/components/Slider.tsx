"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

export interface SlideData {
    id: string;
    title: string;
    subtitle?: string;
    description?: string;
    imageSrc: string;
    imageAlt?: string;
    ctaText?: string;
    ctaHref?: string;
    price?: string;
}

export interface SliderProps {
    slides: SlideData[];
    autoPlay?: boolean;
    autoPlayInterval?: number;
    className?: string;
}

export default function Slider({
                                   slides,
                                   autoPlay = true,
                                   autoPlayInterval = 5000,
                                   className = "",
                               }: SliderProps) {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        if (!autoPlay || slides.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, autoPlayInterval);

        return () => clearInterval(interval);
    }, [autoPlay, autoPlayInterval, slides.length]);

    const goToSlide = (index: number) => {
        setCurrentSlide(index);
    };

    const goToPrevious = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToNext = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
    };

    if (slides.length === 0) return null;

    return (
        <section
            className={`relative overflow-hidden rounded-xl bg-light-200 ${className}`}
        >
            <div className="relative h-96 sm:h-[32rem] lg:h-[40rem]">
                {/* Slide Images */}
                <div className="relative h-full">
                    {slides.map((slide, index) => (
                        <div
                            key={slide.id}
                            className={`absolute inset-0 transition-opacity duration-500 ${
                                index === currentSlide ? "opacity-100" : "opacity-0"
                            }`}
                        >
                            <Image
                                src={slide.imageSrc}
                                alt={slide.imageAlt || slide.title}
                                fill
                                sizes="100vw"
                                className="object-cover"
                                priority={index === 0}
                            />
                            {/* Overlay for better text readability */}
                            <div className="absolute inset-0 bg-gradient-to-r from-dark-900/60 to-transparent" />
                        </div>
                    ))}
                </div>

                {/* Slide Content (only render currentSlide) */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center transition-opacity duration-500">
                        <h1 className="mb-4 text-heading-1 text-light-100">
                            {slides[currentSlide].title}
                        </h1>
                        {slides[currentSlide].subtitle && (
                            <h2 className="mb-4 text-heading-2 text-light-100">
                                {slides[currentSlide].subtitle}
                            </h2>
                        )}
                        {slides[currentSlide].description && (
                            <p className="mb-8 text-lead text-light-100 max-w-2xl mx-auto">
                                {slides[currentSlide].description}
                            </p>
                        )}
                        <div className="flex items-center justify-center gap-4">
                            {slides[currentSlide].price && (
                                <span className="text-heading-2 text-light-100">
                  {slides[currentSlide].price}
                </span>
                            )}
                            {slides[currentSlide].ctaText && slides[currentSlide].ctaHref && (
                                <a
                                    href={slides[currentSlide].ctaHref}
                                    className="inline-flex items-center rounded-lg bg-light-100 px-6 py-3 text-body-medium text-dark-900 transition-colors hover:bg-light-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-100"
                                >
                                    {slides[currentSlide].ctaText}
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Navigation Arrows */}
                {slides.length > 1 && (
                    <>
                        <button
                            onClick={goToPrevious}
                            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-light-100/20 p-2 text-light-100 transition-colors hover:bg-light-100/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-100"
                            aria-label="Previous slide"
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M15 19l-7-7 7-7"
                                />
                            </svg>
                        </button>
                        <button
                            onClick={goToNext}
                            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-light-100/20 p-2 text-light-100 transition-colors hover:bg-light-100/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-light-100"
                            aria-label="Next slide"
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                        </button>
                    </>
                )}

                {/* Dots Indicator */}
                {slides.length > 1 && (
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                        <div className="flex space-x-2">
                            {slides.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToSlide(index)}
                                    className={`h-3 w-3 rounded-full transition-colors ${
                                        index === currentSlide
                                            ? "bg-light-100"
                                            : "bg-light-100/50 hover:bg-light-100/75"
                                    }`}
                                    aria-label={`Go to slide ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
