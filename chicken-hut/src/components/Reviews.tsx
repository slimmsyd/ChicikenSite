"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Star } from "lucide-react";

const reviews = [
    { initial: "JD", rating: 5, quote: "The best fried chicken in Durham. Period. Cooked to order every single time.", source: "Google" },
    { initial: "MW", rating: 5, quote: "Been coming here since I was a kid. The mac and cheese tastes just like grandma's.", source: "Yelp" },
    { initial: "TR", rating: 5, quote: "A true Durham institution. You can feel the history the second you walk in the door.", source: "Facebook" },
    { initial: "KL", rating: 5, quote: "I drive 45 minutes just for the coconut pie. Worth every mile.", source: "Google" },
    { initial: "AP", rating: 5, quote: "They treat everybody like family. Best soul food spread in the triangle.", source: "Yelp" },
    { initial: "SJ", rating: 5, quote: "Fresh, hot, and seasoned to perfection. Don't skip the hushpuppies!", source: "Google" },
];

export default function Reviews() {
    const tickerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // GSAP Marquee effect
        if (tickerRef.current) {
            const w = tickerRef.current.scrollWidth;
            gsap.to(tickerRef.current, {
                x: -w / 2,
                ease: "none",
                duration: 30, // adjust speed
                repeat: -1,
            });
        }
    }, []);

    // Double the array to create a seamless loop
    const loopCards = [...reviews, ...reviews];

    return (
        <section id="reviews" className="py-24 bg-hut-paper overflow-hidden relative border-y border-hut-dark/5">

            <div className="text-center mb-16">
                <h2 className="font-display font-bold text-4xl md:text-5xl text-hut-dark">65 Years of Happy Plates</h2>
                <div className="w-24 h-1 bg-hut-gold mx-auto mt-6 rounded-full" />
            </div>

            {/* Marquee Container */}
            <div className="flex w-fit" ref={tickerRef}>
                {loopCards.map((review, i) => (
                    <div
                        key={i}
                        className="w-[350px] md:w-[450px] shrink-0 mx-4 bg-hut-bone border border-hut-gold/20 rounded-[2rem] p-8 shadow-md flex flex-col justify-between"
                    >
                        <div>
                            <div className="flex justify-between items-start mb-6">
                                <div className="w-12 h-12 rounded-full bg-hut-red flex items-center justify-center text-hut-bone font-sans font-bold text-lg">
                                    {review.initial}
                                </div>
                                <div className="flex gap-1 text-hut-gold">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 fill-current" />
                                    ))}
                                </div>
                            </div>
                            <p className="font-serif italic text-xl text-hut-charcoal/90 mb-6 line-clamp-4">
                                &quot;{review.quote}&quot;
                            </p>
                        </div>
                        <div className="flex justify-end">
                            <span className="font-mono text-xs text-hut-charcoal/40 uppercase tracking-widest">
                                {review.source}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Fade edges */}
            <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-hut-paper to-transparent pointer-events-none" />
            <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-hut-paper to-transparent pointer-events-none" />

        </section>
    );
}
