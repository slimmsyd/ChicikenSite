"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MenuPreview() {
    const container = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".menu-card", {
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 75%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
            });
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section id="menu" ref={container} className="py-32 px-6 md:px-12 w-full max-w-7xl mx-auto bg-hut-bone">

            {/* Three category cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-24">

                {/* The Bird */}
                <div className="menu-card bg-hut-paper border border-hut-gold/20 rounded-[2.5rem] p-8 lg:p-12 shadow-xl flex flex-col justify-between">
                    <div>
                        <h3 className="font-display font-bold text-3xl text-hut-dark mb-6 border-b border-hut-dark/10 pb-4">
                            The Bird
                        </h3>
                        <ul className="font-sans text-hut-charcoal/90 space-y-4 text-lg">
                            <li className="flex justify-between border-b border-hut-dark/5 pb-2">
                                <span>Fried Chicken <span className="text-sm text-hut-charcoal/60 block">Dark or White Meat · Made to Order</span></span>
                            </li>
                            <li className="flex justify-between border-b border-hut-dark/5 pb-2">
                                <span>Chicken & Waffle</span>
                            </li>
                            <li className="flex justify-between border-b border-hut-dark/5 pb-2">
                                <span>Wings</span>
                            </li>
                            <li className="flex justify-between pb-2">
                                <span>Tenders</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* The Sides (Pops) */}
                <div className="menu-card bg-hut-red text-hut-bone border border-hut-red rounded-[2.5rem] p-8 lg:p-12 shadow-2xl flex flex-col justify-between transform md:-translate-y-6">
                    <div>
                        <h3 className="font-display font-bold text-3xl mb-6 border-b border-hut-bone/20 pb-4">
                            The Sides
                        </h3>
                        <ul className="font-sans space-y-4 text-lg mb-8">
                            <li className="flex justify-between border-b border-hut-bone/20 pb-2"><span>Mac & Cheese</span></li>
                            <li className="flex justify-between border-b border-hut-bone/20 pb-2"><span>Collard Greens</span></li>
                            <li className="flex justify-between border-b border-hut-bone/20 pb-2"><span>Yams</span></li>
                            <li className="flex justify-between border-b border-hut-bone/20 pb-2"><span>Okra</span></li>
                            <li className="flex justify-between border-b border-hut-bone/20 pb-2"><span>Hushpuppies</span></li>
                            <li className="flex justify-between border-b border-hut-bone/20 pb-2"><span>Pigs Feet</span></li>
                            <li className="flex justify-between pb-2"><span>Oxtail</span></li>
                        </ul>
                    </div>
                    <button className="w-full bg-hut-gold text-hut-dark font-sans font-bold py-4 rounded-full transition-transform hover:scale-[1.03]">
                        See Full Menu &rarr;
                    </button>
                </div>

                {/* The Sweet */}
                <div className="menu-card bg-hut-paper border border-hut-gold/20 rounded-[2.5rem] p-8 lg:p-12 shadow-xl flex flex-col justify-between">
                    <div>
                        <h3 className="font-display font-bold text-3xl text-hut-dark mb-6 border-b border-hut-dark/10 pb-4">
                            The Sweet
                        </h3>
                        <ul className="font-sans text-hut-charcoal/90 space-y-4 text-lg">
                            <li className="flex justify-between border-b border-hut-dark/5 pb-2">
                                <span>Coconut Pie</span>
                            </li>
                            <li className="flex justify-between border-b border-hut-dark/5 pb-2">
                                <span>Apple Cobbler</span>
                            </li>
                            <li className="flex justify-between pb-2">
                                <span>Sweet Potato Pie</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Large centered CTA block */}
            <div className="text-center bg-hut-dark rounded-[3rem] p-12 md:p-24 shadow-2xl border border-hut-gold/10">
                <h2 className="font-display italic text-hut-gold text-6xl md:text-8xl lg:text-[10rem] leading-none mb-6">
                    Hungry?
                </h2>
                <p className="font-sans text-2xl text-hut-bone/80 mb-12">
                    Come in. We&apos;ll take care of you.
                </p>
                <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
                    <button className="relative overflow-hidden group bg-hut-red text-hut-bone rounded-[2rem] px-10 py-5 font-sans font-medium text-lg transition-transform duration-300 hover:scale-[1.03] w-full sm:w-auto">
                        <span className="relative z-10">View Full Menu</span>
                        <span className="absolute inset-0 bg-hut-gold translate-y-full transition-transform duration-300 group-hover:translate-y-0 z-0"></span>
                    </button>
                    <a href="#catering" className="w-full sm:w-auto px-10 py-5 rounded-[2rem] border-2 border-hut-bone/20 text-hut-bone font-sans font-medium text-lg hover:border-hut-gold hover:text-hut-gold transition-colors">
                        Book Catering
                    </a>
                </div>
            </div>

        </section>
    );
}
