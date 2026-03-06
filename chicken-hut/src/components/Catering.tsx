"use client";

import { useState } from "react";

export default function Catering() {
    const [formData, setFormData] = useState({
        name: "",
        contact: "",
        date: "",
        size: "Under 25",
        message: ""
    });

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (formData.name && formData.contact) {
            setSubmitted(true);
            setTimeout(() => setSubmitted(false), 5000);
        }
    };

    return (
        <section id="catering" className="relative w-full py-32 overflow-hidden bg-hut-charcoal">
            {/* Background Texture */}
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat opacity-[0.15]"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2000&auto=format&fit=crop')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-hut-dark to-transparent opacity-80" />

            <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                    <h2 className="font-display italic text-hut-gold text-6xl md:text-8xl mb-6">Feeding a Crowd?</h2>
                    <p className="font-sans text-xl md:text-2xl text-hut-bone/90 max-w-2xl mx-auto">
                        We&apos;ve catered family reunions, church events, and corporate lunches all across Durham. Let&apos;s talk.
                    </p>
                </div>

                <div className="bg-hut-bone rounded-[2rem] p-8 md:p-12 shadow-2xl relative overflow-hidden border border-hut-gold/30">
                    {/* Form */}
                    <div className="flex flex-col gap-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block font-sans font-bold text-sm text-hut-charcoal/80 mb-2 uppercase tracking-wide">Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-transparent border-b-2 border-hut-dark/20 focus:border-hut-gold py-3 outline-none font-sans text-lg text-hut-dark transition-colors"
                                    placeholder="Your Name"
                                />
                            </div>
                            <div>
                                <label className="block font-sans font-bold text-sm text-hut-charcoal/80 mb-2 uppercase tracking-wide">Phone or Email</label>
                                <input
                                    type="text"
                                    value={formData.contact}
                                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                                    className="w-full bg-transparent border-b-2 border-hut-dark/20 focus:border-hut-gold py-3 outline-none font-sans text-lg text-hut-dark transition-colors"
                                    placeholder="How to reach you"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block font-sans font-bold text-sm text-hut-charcoal/80 mb-2 uppercase tracking-wide">Event Date</label>
                                <input
                                    type="date"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                    className="w-full bg-transparent border-b-2 border-hut-dark/20 focus:border-hut-gold py-3 outline-none font-sans text-lg text-hut-charcoal/60 transition-colors"
                                />
                            </div>
                            <div>
                                <label className="block font-sans font-bold text-sm text-hut-charcoal/80 mb-2 uppercase tracking-wide">Party Size</label>
                                <select
                                    value={formData.size}
                                    onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                                    className="w-full bg-transparent border-b-2 border-hut-dark/20 focus:border-hut-gold py-3 outline-none font-sans text-lg text-hut-dark transition-colors appearance-none"
                                >
                                    <option>Under 25</option>
                                    <option>25–100</option>
                                    <option>100+</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block font-sans font-bold text-sm text-hut-charcoal/80 mb-2 uppercase tracking-wide">Tell us about your event</label>
                            <textarea
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full bg-transparent border-b-2 border-hut-dark/20 focus:border-hut-gold py-3 outline-none font-sans text-lg text-hut-dark transition-colors resize-none h-24"
                                placeholder="What are you celebrating?"
                            />
                        </div>

                        <button
                            onClick={handleSubmit}
                            className="mt-4 bg-hut-red text-hut-bone rounded-[1.5rem] py-4 font-sans font-bold text-lg w-full transition-transform hover:scale-[1.02] active:scale-[0.98]"
                        >
                            {submitted ? "Inquiry Sent. We'll be in touch!" : "Send Inquiry"}
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
