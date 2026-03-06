"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
    const sectionRef = useRef<HTMLElement>(null);
    const textRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Parallax background
            gsap.to(bgRef.current, {
                yPercent: 30,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true,
                },
            });

            // Word-by-word reveal
            const words = gsap.utils.toArray<HTMLElement>(".reveal-word");
            gsap.from(words, {
                opacity: 0,
                y: 20,
                duration: 1,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 75%",
                },
            });

            // Stats fade up
            gsap.from(".stats-row", {
                opacity: 0,
                y: 20,
                duration: 1,
                delay: 0.5,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 60%",
                },
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const text1 = "Most restaurants focus on: fast, cheap, and forgettable.".split(" ");
    const text2 = "We focus on:".split(" ");
    const text3 = "getting it right.".split(" ");

    return (
        <section ref={sectionRef} className="relative w-full min-h-screen bg-hut-dark py-32 flex flex-col items-center justify-center overflow-hidden">

            {/* Parallax Background */}
            <div
                ref={bgRef}
                className="absolute inset-0 w-full h-[130%] -top-[15%] bg-cover bg-center bg-no-repeat opacity-[0.08] pointer-events-none"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000&auto=format&fit=crop')" }}
            />

            <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 w-full" ref={textRef}>
                <p className="font-sans text-xl md:text-3xl text-hut-bone/60 mb-6 max-w-3xl flex flex-wrap gap-x-2 gap-y-1">
                    {text1.map((word, i) => (
                        <span key={`1-${i}`} className="reveal-word inline-block">{word}</span>
                    ))}
                </p>

                <h2 className="font-display italic text-hut-gold text-5xl md:text-7xl lg:text-9xl leading-[1.1] tracking-tight">
                    <div className="flex flex-wrap gap-x-4 pr-4">
                        {text2.map((word, i) => (
                            <span key={`2-${i}`} className="reveal-word inline-block">{word}</span>
                        ))}
                    </div>
                    <div className="flex flex-wrap gap-x-4 pl-4 md:pl-12 mt-2">
                        {text3.map((word, i) => (
                            <span key={`3-${i}`} className="reveal-word inline-block text-hut-bone">{word}</span>
                        ))}
                    </div>
                </h2>

                <div className="stats-row mt-24 pt-12 border-t border-hut-bone/10 w-full">
                    <p className="font-mono text-hut-bone/80 text-sm md:text-base tracking-widest uppercase flex flex-col md:flex-row justify-between gap-4 text-center">
                        <span>65+ Years</span>
                        <span className="hidden md:inline">·</span>
                        <span>Durham, NC</span>
                        <span className="hidden md:inline">·</span>
                        <span>Made to Order</span>
                        <span className="hidden md:inline">·</span>
                        <span>Family Owned</span>
                    </p>
                </div>
            </div>
        </section>
    );
}
