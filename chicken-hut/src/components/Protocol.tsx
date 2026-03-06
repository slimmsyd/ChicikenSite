"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const protocols = [
    {
        step: "01",
        title: "You Order. We Cook.",
        description: "Every piece of chicken is prepared to order. No pre-cooked batches sitting under a lamp. Fresh from the fryer to your plate.",
        CanvasAnim: () => (
            <svg viewBox="0 0 100 100" className="w-full h-full stroke-hut-gold stroke-[2] fill-transparent transform origin-center animate-[spin_10s_linear_infinite]">
                <circle cx="50" cy="50" r="40" strokeDasharray="4 8" />
                <circle cx="50" cy="50" r="30" />
                <path d="M50 20 L50 40 M50 60 L50 80 M20 50 L40 50 M60 50 L80 50" strokeWidth="4" />
            </svg>
        )
    },
    {
        step: "02",
        title: "Seasoned by Memory.",
        description: "Our recipes haven't changed because they don't need to. Six decades of refinement. The same flavors your grandparents loved.",
        CanvasAnim: () => (
            <div className="relative w-full h-full flex items-center justify-center">
                <div className="absolute inset-0 flex flex-wrap gap-4 p-8 opacity-20">
                    {Array.from({ length: 9 }).map((_, i) => (
                        <div key={i} className="w-2 h-2 rounded-full bg-hut-gold" />
                    ))}
                </div>
                <div className="absolute top-0 left-0 w-full h-1 bg-hut-red shadow-[0_0_15px_rgba(181,33,26,0.8)] animate-[scan_3s_ease-in-out_infinite_alternate]" />
            </div>
        )
    },
    {
        step: "03",
        title: "Come As You Are.",
        description: "No reservations. No dress code. Just good people, great food, and a place that's been part of Durham's fabric since 1957.",
        CanvasAnim: () => (
            <svg viewBox="0 0 200 100" className="w-full h-full stroke-hut-red stroke-[3] fill-transparent">
                <path
                    d="M0 50 L80 50 L90 20 L100 80 L110 50 L200 50"
                    strokeDasharray="300"
                    strokeDashoffset="300"
                    className="animate-[pulseWave_2s_linear_infinite]"
                />
            </svg>
        )
    }
];

export default function Protocol() {
    const container = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = cardsRef.current;

            cards.forEach((card, index) => {
                if (index === cards.length - 1) return; // Last card doesn't need to shrink

                ScrollTrigger.create({
                    trigger: card,
                    start: "top top",
                    endTrigger: cards[index + 1],
                    end: "top top",
                    pin: true,
                    pinSpacing: false,
                    animation: gsap.to(card, {
                        scale: 0.9,
                        opacity: 0.5,
                        filter: "blur(20px)",
                        ease: "none"
                    }),
                    scrub: true,
                });
            });

        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative w-full bg-hut-bone">
            {/* Global CSS for Animations */}
            <style>{`
        @keyframes scan {
          0% { transform: translateY(0); }
          100% { transform: translateY(300px); }
        }
        @keyframes pulseWave {
          0% { stroke-dashoffset: 300; }
          100% { stroke-dashoffset: 0; }
        }
      `}</style>

            {protocols.map((protocol, index) => (
                <div
                    key={protocol.step}
                    ref={(el) => { cardsRef.current[index] = el; }}
                    className="h-screen w-full flex items-center justify-center sticky top-0 bg-hut-bone"
                >
                    <div className="max-w-6xl w-full mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center gap-12 lg:gap-24">

                        {/* Text Side */}
                        <div className="flex-1">
                            <span className="font-mono text-hut-red text-xl font-bold tracking-widest mb-4 block">
                                STEP {protocol.step}
                            </span>
                            <h2 className="font-display font-bold text-hut-charcoal text-5xl md:text-7xl mb-8">
                                {protocol.title}
                            </h2>
                            <p className="font-sans text-hut-charcoal/80 text-xl leading-relaxed md:max-w-lg">
                                {protocol.description}
                            </p>
                        </div>

                        {/* Animation Side */}
                        <div className="flex-1 w-full max-w-md h-[400px] bg-hut-dark rounded-[3rem] p-12 shadow-2xl overflow-hidden relative border border-hut-gold/20 flex items-center justify-center">
                            <protocol.CanvasAnim />
                        </div>

                    </div>
                </div>
            ))}
        </section>
    );
}
