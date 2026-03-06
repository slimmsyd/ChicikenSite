"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Staggered fade-up
            gsap.from(".hero-animate", {
                y: 40,
                opacity: 0,
                duration: 1.2,
                stagger: 0.15,
                ease: "power3.out",
                delay: 0.2,
            });
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative w-full h-[100dvh] overflow-hidden bg-hut-dark">
            {/* Background Image */}
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-80"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1569691899455-88464f6d3cb1?q=80&w=2942&auto=format&fit=crop')" }}
            />

            {/* Heavy Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-hut-dark via-hut-dark/60 to-transparent z-10" />

            {/* Content Placed Bottom-Left */}
            <div className="absolute z-20 bottom-12 md:bottom-24 left-6 md:left-16 max-w-4xl pr-6">
                <p className="hero-animate font-serif font-bold text-hut-bone text-4xl md:text-5xl lg:text-6xl mb-2">
                    Soul food cooked
                </p>
                <h1 className="hero-animate font-display italic text-hut-gold text-7xl md:text-8xl lg:text-[10rem] leading-none tracking-tight mb-8">
                    the right way.
                </h1>

                <p className="hero-animate font-mono text-hut-bone/70 text-sm md:text-base tracking-widest uppercase mb-12">
                    Durham, NC · Since 1957 · Made to Order
                </p>

                <div className="hero-animate flex flex-col sm:flex-row items-baseline gap-6 sm:gap-10">
                    <button className="relative overflow-hidden group bg-hut-red text-hut-bone rounded-[2rem] px-8 py-4 font-sans font-medium text-lg transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] hover:-translate-y-[1px]">
                        <span className="relative z-10 transition-colors group-hover:text-hut-dark">View Our Menu &rarr;</span>
                        <span className="absolute inset-0 bg-hut-gold translate-y-full transition-transform duration-300 group-hover:translate-y-0 z-0"></span>
                    </button>

                    <a href="#catering" className="font-sans font-medium text-hut-bone/90 hover:text-hut-gold underline underline-offset-8 transition-colors">
                        Book Catering
                    </a>
                </div>
            </div>
        </section>
    );
}
