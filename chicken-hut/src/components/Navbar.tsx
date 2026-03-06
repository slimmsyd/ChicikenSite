"use client";

import { useState, useEffect } from "react";
import { Menu, X, Star } from "lucide-react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-6xl transition-all duration-300 ease-in-out ${isScrolled
                    ? "bg-hut-bone/80 backdrop-blur-xl border border-hut-gold/30 rounded-[2.5rem] py-3 px-6 shadow-xl"
                    : "bg-transparent py-4 px-2"
                }`}
        >
            <div className="flex items-center justify-between">
                {/* Brand */}
                <div className="flex items-center gap-2">
                    <span className={`font-display font-bold text-2xl tracking-tight ${isScrolled ? "text-hut-charcoal" : "text-hut-bone"}`}>
                        The Chicken Hut
                    </span>
                    <Star className="text-hut-gold w-4 h-4 fill-hut-gold" />
                </div>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-8">
                    {["Menu", "Reviews", "Catering", "Hours & Location"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                            className={`font-sans font-medium text-sm tracking-wide transition-colors ${isScrolled ? "text-hut-charcoal/80 hover:text-hut-hut-red" : "text-hut-bone/90 hover:text-hut-gold"
                                }`}
                        >
                            {item}
                        </a>
                    ))}
                    <button className="relative overflow-hidden group bg-hut-red text-hut-gold rounded-[1.5rem] px-6 py-2.5 font-sans font-medium text-sm transition-transform duration-300 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] hover:scale-[1.03] hover:-translate-y-[1px]">
                        <span className="relative z-10 transition-colors group-hover:text-hut-bone">View Menu</span>
                        <span className="absolute inset-0 bg-hut-gold translate-y-full transition-transform duration-300 group-hover:translate-y-0 z-0"></span>
                    </button>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="lg:hidden p-2 text-hut-gold"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav Dropdown */}
            {isMobileMenuOpen && (
                <div className="absolute top-16 left-0 w-full bg-hut-bone border border-hut-gold/30 rounded-2xl shadow-xl overflow-hidden p-4 lg:hidden flex flex-col gap-4">
                    {["Menu", "Reviews", "Catering", "Hours & Location"].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="font-sans font-medium text-lg text-hut-charcoal px-4 py-2 hover:bg-hut-paper rounded-xl"
                        >
                            {item}
                        </a>
                    ))}
                    <button className="w-full bg-hut-red text-hut-gold rounded-[1.5rem] px-6 py-3 font-sans font-medium text-lg mt-2 transition-transform duration-300 active:scale-[0.98]">
                        View Menu
                    </button>
                </div>
            )}
        </header>
    );
}
