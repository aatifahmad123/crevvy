"use client";

import Image from "next/image";
import { useState } from "react";

const cards = [
    {
        id: 1,
        src: "/images/education.jpg",
        alt: "Education",
        baseClasses: "-rotate-12 -translate-x-12 sm:-translate-x-20 md:-translate-x-28 translate-y-6 z-10"
    },
    {
        id: 2,
        src: "/images/cooking.jpg",
        alt: "Cooking",
        baseClasses: "-rotate-4 -translate-x-4 sm:-translate-x-8 md:-translate-x-10 translate-y-2 z-20"
    },
    {
        id: 3,
        src: "/images/training.jpg",
        alt: "Training",
        baseClasses: "rotate-4 translate-x-4 sm:translate-x-8 md:translate-x-10 -translate-y-2 z-30"
    },
    {
        id: 4,
        src: "/images/lifestyle.jpg",
        alt: "Lifestyle",
        baseClasses: "rotate-12 translate-x-12 sm:translate-x-20 md:translate-x-28 -translate-y-6 z-40"
    },
];

export function ImageCards() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <div className="relative w-full aspect-video flex items-center justify-center p-4">
            <div className="relative w-full h-full max-w-lg md:max-w-xl flex items-center justify-center">
                {cards.map((card, index) => {
                    const isHovered = hoveredIndex === index;
                    const isAnyHovered = hoveredIndex !== null;

                    return (
                        <div
                            key={card.id}
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            className={`absolute w-44 sm:w-64 md:w-80 aspect-[4/3] rounded-2xl overflow-hidden shadow-xl transition-all duration-500 ease-out cursor-pointer origin-center
                ${isHovered
                                    ? `z-50 scale-110 sm:scale-120 -translate-y-8 rotate-0 shadow-[0_20px_40px_-10px_rgba(140,82,255,0.4)]`
                                    : `${card.baseClasses} ${isAnyHovered
                                        ? "opacity-30 scale-95 blur-[2px]"
                                        : "opacity-100 hover:opacity-100 shadow-[0_10px_20px_-10px_rgba(140,82,255,0.2)]"
                                    }`
                                }
              `}
                        >
                            <Image
                                src={card.src}
                                alt={card.alt}
                                fill
                                quality={100}
                                className="object-cover"
                                sizes="(max-width: 640px) 200px, (max-width: 768px) 300px, 400px"
                            />
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
