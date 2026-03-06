"use client";

export default function Footer() {
    return (
        <footer className="w-full bg-hut-dark rounded-t-[3rem] pt-20 pb-8 px-6 md:px-12 mt-12 overflow-hidden relative border-t-4 border-hut-gold">

            <div className="max-w-7xl mx-auto flex flex-col items-center">

                {/* Top brand */}
                <div className="text-center mb-16">
                    <h2 className="font-display font-bold text-hut-bone text-4xl md:text-5xl lg:text-7xl mb-4">
                        The Chicken Hut
                    </h2>
                    <p className="font-mono text-hut-bone/60 tracking-widest uppercase text-sm">
                        Since 1957 &middot; Durham, NC
                    </p>
                </div>

                {/* Kitchen Status */}
                <div className="flex items-center gap-3 bg-hut-charcoal border border-hut-gold/20 rounded-full px-6 py-3 mb-16">
                    <div className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                    </div>
                    <span className="font-mono text-hut-bone text-sm tracking-wider">
                        KITCHEN_STATUS: OPEN
                    </span>
                </div>

                {/* Links Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-x-12 gap-y-8 text-center text-hut-bone/80 font-sans mb-16 w-full max-w-4xl border-t border-hut-bone/10 pt-16">
                    <a href="#menu" className="hover:text-hut-gold transition-colors">Menu</a>
                    <a href="#reviews" className="hover:text-hut-gold transition-colors">Reviews</a>
                    <a href="#catering" className="hover:text-hut-gold transition-colors">Catering</a>
                    <a href="#hours-location" className="hover:text-hut-gold transition-colors">Location</a>
                </div>

                {/* Bottom Bar */}
                <div className="w-full pt-8 border-t border-hut-bone/10 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-hut-bone/40 font-mono text-xs">
                    <span>&copy; {new Date().getFullYear()} The Chicken Hut &middot; Durham, NC</span>
                    <span>All Rights Reserved</span>
                </div>

            </div>
        </footer>
    );
}
