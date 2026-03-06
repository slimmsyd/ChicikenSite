"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Drumstick, ChefHat, CheckSquare, MousePointer2, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
    const container = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".feature-card", {
                scrollTrigger: {
                    trigger: container.current,
                    start: "top 80%",
                },
                y: 60,
                opacity: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
            });
        }, container);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="py-32 px-6 md:px-12 max-w-7xl mx-auto bg-hut-bone">
            <div className="text-center mb-20">
                <h2 className="font-serif font-bold text-hut-dark text-xl uppercase tracking-widest mb-4">What Makes Us Different</h2>
                <h3 className="font-display italic text-hut-red text-5xl md:text-7xl">The Chicken Hut Standard</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Card 1: Diagnostic Shuffler */}
                <DiagnosticShuffler />

                {/* Card 2: Telemetry Typewriter */}
                <TelemetryTypewriter />

                {/* Card 3: Cursor Protocol Scheduler */}
                <CursorProtocolScheduler />
            </div>
        </section>
    );
}

function DiagnosticShuffler() {
    const labels = ["Dark Meat", "White Meat", "Your Choice"];
    const icons = [<Drumstick key="1" className="w-8 h-8 text-hut-red" />, <ChefHat key="2" className="w-8 h-8 text-hut-red" />, <CheckSquare key="3" className="w-8 h-8 text-hut-red" />];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % labels.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [labels.length]);

    return (
        <div className="feature-card bg-hut-bone border border-hut-gold/20 rounded-[2rem] p-8 shadow-[0_12px_40px_-15px_rgba(232,160,32,0.15)] flex flex-col h-full transform transition-transform hover:-translate-y-2">
            <div className="mb-auto">
                <h4 className="font-serif font-bold text-2xl text-hut-dark mb-2">Made to Order</h4>
                <p className="font-sans text-hut-charcoal/80">No heat lamps. No shortcuts.</p>
            </div>

            <div className="relative h-40 mt-12 bg-hut-paper/50 rounded-2xl overflow-hidden border border-hut-gold/10 flex items-center justify-center">
                {labels.map((label, i) => {
                    const isActive = i === index;
                    const isPrev = i === (index - 1 + labels.length) % labels.length;

                    let yTranslate = "translate-y-full opacity-0";
                    if (isActive) yTranslate = "translate-y-0 opacity-100 scale-100";
                    else if (isPrev) yTranslate = "-translate-y-full opacity-0 scale-95";

                    return (
                        <div
                            key={label}
                            className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${yTranslate}`}
                        >
                            <div className="bg-hut-bone p-4 rounded-full shadow-md mb-4 border border-hut-gold/20">
                                {icons[i]}
                            </div>
                            <span className="font-sans font-bold text-xl text-hut-dark mb-1">{label}</span>
                            <span className="font-sans text-sm text-hut-charcoal/70">Cooked fresh. Every time.</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function TelemetryTypewriter() {
    const lines = [
        "> Serving Durham since 1957...",
        "> 65+ years of Sunday dinners...",
        "> A table for the neighborhood...",
        "> Family owned. Family run."
    ];

    const [currentLineIndex, setCurrentLineIndex] = useState(0);
    const [displayedText, setDisplayedText] = useState("");
    const [isTyping, setIsTyping] = useState(true);

    useEffect(() => {
        let timeout: NodeJS.Timeout;
        const currentFullText = lines[currentLineIndex];

        if (isTyping) {
            if (displayedText.length < currentFullText.length) {
                timeout = setTimeout(() => {
                    setDisplayedText(currentFullText.slice(0, displayedText.length + 1));
                }, 60);
            } else {
                timeout = setTimeout(() => setIsTyping(false), 2500);
            }
        } else {
            if (displayedText.length > 0) {
                timeout = setTimeout(() => {
                    setDisplayedText(displayedText.slice(0, -1));
                }, 30);
            } else {
                setCurrentLineIndex((prev) => (prev + 1) % lines.length);
                setIsTyping(true);
            }
        }

        return () => clearTimeout(timeout);
    }, [displayedText, isTyping, currentLineIndex, lines]);

    return (
        <div className="feature-card bg-hut-bone border border-hut-gold/20 rounded-[2rem] p-8 shadow-[0_12px_40px_-15px_rgba(232,160,32,0.15)] flex flex-col h-full transform transition-transform hover:-translate-y-2">
            <div className="mb-auto">
                <div className="flex justify-between items-start mb-2">
                    <h4 className="font-serif font-bold text-2xl text-hut-dark">Durham&apos;s Own</h4>
                    <div className="flex items-center gap-2 bg-hut-dark text-hut-bone px-3 py-1 rounded-full">
                        <div className="w-2 h-2 rounded-full bg-hut-red animate-pulse"></div>
                        <span className="font-mono text-[10px] tracking-wider uppercase">Live Feed</span>
                    </div>
                </div>
                <p className="font-sans text-hut-charcoal/80 mb-6">Not a franchise. A family.</p>
            </div>

            <div className="mt-8 bg-hut-dark rounded-2xl p-6 h-40 border-l-4 border-hut-gold flex items-center">
                <p className="font-mono text-hut-bone/90 text-sm leading-relaxed">
                    {displayedText}
                    <span className="animate-pulse text-hut-gold font-bold">|</span>
                </p>
            </div>
        </div>
    );
}

function CursorProtocolScheduler() {
    const container = useRef<HTMLDivElement>(null);
    const days = ["S", "M", "T", "W", "T", "F", "S"];

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });

            // Initial mouse hide
            tl.set(".fake-cursor", { x: 20, y: 80, opacity: 0 });
            tl.set(".day-pill", { backgroundColor: "transparent", color: "#1C1C1C", borderColor: "rgba(232,160,32,0.2)" });
            tl.set(".specials-btn", { scale: 1 });

            // Cursor enters
            tl.to(".fake-cursor", { opacity: 1, duration: 0.3 });

            // Move to Wednesday (index 3)
            tl.to(".fake-cursor", { x: 130, y: 15, duration: 1, ease: "power2.inOut" });

            // Click animation
            tl.to(".fake-cursor", { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 });

            // Highlight Wednesday
            tl.to(".day-3", { backgroundColor: "#E8A020", color: "#FAF3E8", borderColor: "#E8A020", duration: 0.2 }, "-=0.1");

            // Show checkmark
            tl.to(".check-3", { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)" });

            // Move to Specials Button
            tl.to(".fake-cursor", { x: 140, y: 100, duration: 0.8, ease: "power2.inOut", delay: 0.5 });

            // Click button
            tl.to(".fake-cursor", { scale: 0.8, duration: 0.1, yoyo: true, repeat: 1 });
            tl.to(".specials-btn", { scale: 0.95, duration: 0.1, yoyo: true, repeat: 1 }, "-=0.1");

            // Hover effect on button
            tl.to(".specials-btn", { backgroundColor: "#B5211A", color: "#FAF3E8", duration: 0.2 }, "-=0.1");

            // Cursor leaves
            tl.to(".fake-cursor", { opacity: 0, duration: 0.3, delay: 0.5 });

        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={container} className="feature-card bg-hut-bone border border-hut-gold/20 rounded-[2rem] p-8 shadow-[0_12px_40px_-15px_rgba(232,160,32,0.15)] flex flex-col h-full transform transition-transform hover:-translate-y-2">
            <div className="mb-auto">
                <h4 className="font-serif font-bold text-2xl text-hut-dark mb-2">Rotating Specials</h4>
                <p className="font-sans text-hut-charcoal/80">The menu changes. The quality never does.</p>
            </div>

            <div className="relative mt-8 bg-hut-paper/50 rounded-2xl p-6 h-40 border border-hut-gold/10 flex flex-col items-center justify-between overflow-hidden">

                <div className="flex w-full justify-between px-2 relative z-10">
                    {days.map((day, i) => (
                        <div key={i} className="relative flex flex-col items-center">
                            <div className={`day-pill day-${i} w-8 h-8 rounded-full border flex items-center justify-center font-mono text-sm font-bold transition-colors`}>
                                {day}
                            </div>
                            <CheckCircle2 className={`check-${i} w-4 h-4 text-hut-red absolute -bottom-2 -right-1 opacity-0 scale-0 bg-hut-bone rounded-full`} />
                        </div>
                    ))}
                </div>

                <button className="specials-btn relative z-10 w-full rounded-xl border-2 border-hut-red text-hut-red font-sans font-bold py-2 px-4 transition-colors">
                    See Today&apos;s Specials &rarr;
                </button>

                {/* Fake Cursor */}
                <div className="fake-cursor absolute top-0 left-0 z-50 text-hut-dark/90 drop-shadow-md pointer-events-none">
                    <MousePointer2 className="w-8 h-8 fill-hut-paper" />
                </div>
            </div>
        </div>
    );
}
