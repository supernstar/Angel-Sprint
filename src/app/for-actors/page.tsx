"use client";
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import TrapdoorModal from '@/components/TrapdoorModal';

const socialProofActors = [
    { id: 1, name: 'Elena Rodriguez', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&auto=format&fit=crop' },
    { id: 2, name: 'David Kim', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop' },
    { id: 3, name: 'Marcus Chen', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&h=256&auto=format&fit=crop' },
    { id: 4, name: 'Sarah Jenkins', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&auto=format&fit=crop' },
];

export default function ForActors() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-950 font-sans">
            <Navbar />

            <main className="pt-20">
                {/* Premium Hero Section */}
                <section className="relative py-24 sm:py-32 flex items-center justify-center border-b border-slate-800 bg-slate-900/50">
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 opacity-90" />
                        <div className="absolute w-[800px] h-[800px] bg-brand-accent/5 rounded-full blur-[100px] -top-64 -right-64 pointer-events-none" />
                    </div>
                    <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
                        <h1 className="text-5xl sm:text-7xl font-extrabold text-white tracking-tight mb-6 drop-shadow-lg">
                            The <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-blue-400">Angel Standard</span>
                        </h1>
                        <p className="text-xl sm:text-2xl text-slate-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                            We believe creators and actors deserve a fair share of the value they create. Join the Guild to experience transparency, control, and unprecedented industry liberties.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link href="#apply" className="px-8 py-4 text-lg font-bold text-slate-900 bg-brand-accent rounded-lg hover:opacity-90 transition-all shadow-[var(--brand-glow)]">
                                Apply to the Guild
                            </Link>
                            <Link href="/actor-portal" className="px-8 py-4 text-lg font-bold text-white bg-slate-800 border border-slate-700 rounded-lg hover:bg-slate-700 transition-colors">
                                Sign In to Portal
                            </Link>
                        </div>
                    </div>
                </section>

                {/* The Angel Standard Value Prop (KPI Cards) */}
                <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-white tracking-tight mb-4">The Angel Standard: Filmmaking on Your Terms</h2>
                        <p className="text-lg text-slate-400 max-w-2xl mx-auto">We are shifting the power from Hollywood executives back to the creators and the fans. Here is how the Angel Talent Network protects and elevates our actors.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Value Prop 1: The Second Movie Threshold */}
                        <div className="bg-slate-900/80 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group hover:border-brand-accent/50 transition-colors">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:text-brand-accent transition-colors">
                                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <h3 className="text-brand-accent font-extrabold text-3xl mb-4">100% Guaranteed Greenlight</h3>
                            <h4 className="text-xl font-bold text-white mb-2 relative z-10">The Second Movie Threshold</h4>
                            <p className="text-slate-400 text-sm relative z-10">Hit our community satisfaction threshold on your first Angel project, and your second project is automatically funded. No studio politics, no endless pitching—just a direct path to your next role.</p>
                        </div>

                        {/* Value Prop 2: Actor's Liberties & Creative Control */}
                        <div className="bg-slate-900/80 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group hover:border-brand-accent/50 transition-colors">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:text-brand-accent transition-colors">
                                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <h3 className="text-brand-accent font-extrabold text-3xl mb-4">3x Industry Standard Input</h3>
                            <h4 className="text-xl font-bold text-white mb-2 relative z-10">Actor's Liberties & Creative Control</h4>
                            <p className="text-slate-400 text-sm relative z-10">You aren't just a face on a screen; you have a seat at the table. Guild members get exclusive voting rights on incoming scripts, directors, and co-stars. We trust the talent to build the team.</p>
                        </div>

                        {/* Value Prop 3: Radical Transparency & Revenue */}
                        <div className="bg-slate-900/80 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group hover:border-brand-accent/50 transition-colors">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:text-brand-accent transition-colors">
                                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
                                </svg>
                            </div>
                            <h3 className="text-brand-accent font-extrabold text-3xl mb-4">Real-Time Profit Sharing</h3>
                            <h4 className="text-xl font-bold text-white mb-2 relative z-10">Radical Transparency & Revenue</h4>
                            <p className="text-slate-400 text-sm relative z-10">See exactly how your work performs. Our Actor Portal gives you real-time access to ticket sales, streaming numbers, and 'Pay it Forward' contributions. When the community funds a project, the talent shares in the success.</p>
                        </div>

                        {/* Value Prop 4: The Built-In Audience */}
                        <div className="bg-slate-900/80 p-8 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group hover:border-brand-accent/50 transition-colors">
                            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:text-brand-accent transition-colors">
                                <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                                </svg>
                            </div>
                            <h3 className="text-brand-accent font-extrabold text-3xl mb-4">300,000+ Engaged Fans</h3>
                            <h4 className="text-xl font-bold text-white mb-2 relative z-10">The Built-In Audience</h4>
                            <p className="text-slate-400 text-sm relative z-10">Because The People's Guild nominates you for roles, every project you accept already has a guaranteed, hyper-engaged fanbase waiting for opening night. You don't just get a part; you get an audience.</p>
                        </div>
                    </div>
                </section>

                {/* Guild Social Proof */}
                <section className="py-16 bg-slate-900 border-y border-slate-800">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-8">Join the Ranks of Angel's Top Talent</h3>
                        <div className="flex flex-wrap justify-center items-center gap-12">
                            {socialProofActors.map((actor) => (
                                <div key={actor.id} className="flex flex-col items-center group">
                                    <img src={actor.image} alt={actor.name} className="w-16 h-16 rounded-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 ring-2 ring-transparent group-hover:ring-brand-accent" />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Application Form */}
                <section id="apply" className="py-24 max-w-3xl mx-auto px-4 sm:px-6">
                    <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-sm">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-bold text-white mb-3">Apply to the Guild</h2>
                            <p className="text-slate-400 text-sm">Submit your portfolio for review by our casting directors. Only approved talent gains access to the Actor Portal.</p>
                        </div>

                        <div className="flex justify-center mt-8">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="w-full sm:w-auto py-5 px-10 rounded-xl bg-brand-accent text-slate-900 font-extrabold text-xl hover:opacity-90 transition-all shadow-[var(--brand-glow)]"
                            >
                                Begin Guild Application
                            </button>
                        </div>
                    </div>
                </section>

                {/* Trapdoor Modal */}
                <TrapdoorModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title="Guild Application"
                    subtitle="Before we begin, tell us a bit about why you're joining."
                />

            </main>

            {/* Footer */}
            <footer className="bg-slate-900 border-t border-slate-800 py-12 text-center">
                <div className="flex justify-center items-center gap-2 mb-4">
                    <div className="w-6 h-6 bg-brand-accent rounded-sm flex items-center justify-center">
                        <span className="text-slate-900 font-bold text-xs leading-none">a</span>
                    </div>
                    <span className="font-bold text-lg tracking-wide text-white">ANGEL</span>
                </div>
                <div className="flex justify-center gap-6 mb-6">
                    <Link href="/talent-network" className="text-sm text-slate-400 hover:text-white transition-colors">Talent Network (Consumers)</Link>
                    <Link href="/for-actors" className="text-sm text-brand-accent hover:text-white transition-colors font-medium">Actors: Join the Guild</Link>
                </div>
                <p className="text-slate-600 text-xs">© 2026 Angel Studios clone mockup. For demonstration purposes only.</p>
            </footer>
        </div>
    );
}
