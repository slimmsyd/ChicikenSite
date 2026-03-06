"use client";

import { Clock, MapPin } from "lucide-react";

export default function HoursLocation() {
    return (
        <section id="hours-location" className="py-32 px-6 md:px-12 w-full max-w-7xl mx-auto bg-hut-bone">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left Column: Hours */}
                <div>
                    <h2 className="font-display font-bold text-5xl md:text-7xl text-hut-dark mb-12 border-b-4 border-hut-gold pb-6 inline-block">
                        Find Us
                    </h2>

                    <div className="font-mono text-hut-charcoal text-lg md:text-xl space-y-6">
                        <div className="flex justify-between items-center border-b border-hut-dark/10 pb-4">
                            <span className="font-bold">MON &ndash; FRI</span>
                            <span>11:00 AM &ndash; 6:00 PM</span>
                        </div>
                        <div className="flex justify-between items-center border-b border-hut-dark/10 pb-4">
                            <span className="font-bold">SAT</span>
                            <span>11:00 AM &ndash; 5:00 PM</span>
                        </div>
                        <div className="flex justify-between items-center pb-4 text-hut-charcoal/50">
                            <span className="font-bold">SUN</span>
                            <span>Closed</span>
                        </div>
                    </div>

                    <div className="mt-8 flex items-start gap-4 p-6 bg-hut-paper rounded-2xl border border-hut-gold/30">
                        <Clock className="w-6 h-6 text-hut-red shrink-0" />
                        <p className="font-sans text-hut-charcoal/80">
                            Items run out fast. If you're coming late in the day, give us a call to confirm we still have your favorites:<br />
                            <a href="tel:919-682-5697" className="font-bold text-hut-red mt-2 inline-block">919-682-5697</a>
                        </p>
                    </div>
                </div>

                {/* Right Column: Styled Map Card */}
                <div className="bg-hut-paper border border-hut-gold/30 rounded-[3rem] p-8 md:p-12 shadow-[0_20px_50px_-15px_rgba(181,33,26,0.15)] h-full flex flex-col justify-center transform transition-transform hover:-translate-y-2">
                    <div className="w-16 h-16 bg-hut-red rounded-full flex items-center justify-center text-hut-bone mb-8 shadow-lg">
                        <MapPin className="w-8 h-8" />
                    </div>

                    <h3 className="font-serif font-bold text-3xl mb-4 text-hut-dark">The Chicken Hut</h3>
                    <p className="font-sans text-xl text-hut-charcoal/80 mb-2">3019 Fayetteville Street</p>
                    <p className="font-sans text-xl text-hut-charcoal/80 mb-12">Durham, NC 27707</p>

                    <a
                        href="https://www.google.com/maps/dir//The+Chicken+Hut+3019+Fayetteville+St+Durham,+NC+27707"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full block text-center bg-hut-dark text-hut-bone font-sans font-bold py-5 rounded-2xl transition-colors hover:bg-hut-charcoal"
                    >
                        Get Directions &rarr;
                    </a>
                </div>

            </div>

        </section>
    );
}
