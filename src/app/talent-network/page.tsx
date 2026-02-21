"use client";
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import NetworkGrid from '@/components/NetworkGrid';
import TrapdoorModal from '@/components/TrapdoorModal';

const castingNominations = [
    {
        id: 1,
        movieTitle: 'The Last Outpost',
        pitch: 'A gritty sci-fi epic about the final human settlement on a dying colony world. Seeking a hardened veteran commander who must make impossible choices to ensure survival against an emerging alien threat.',
        actorName: 'Elena Rodriguez',
        actorImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&h=600&auto=format&fit=crop',
        roleNeeded: 'Commander Vance',
        votes: 45200
    },
    {
        id: 2,
        movieTitle: 'Whispers in the Valley',
        pitch: 'A psychological thriller set in a remote Appalachian town where the disappearances of locals are linked to a generations-old secret. Need a restless, inquisitive investigative journalist.',
        actorName: 'David Kim',
        actorImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&h=600&auto=format&fit=crop',
        roleNeeded: 'Elias Thorne',
        votes: 38910
    },
    {
        id: 3,
        movieTitle: 'Symphony of the Streets',
        pitch: 'A heartwarming musical drama following a prodigious but troubled street musician who mentors a young runaway while preparing for the performance of a lifetime.',
        actorName: 'Marcus Chen',
        actorImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&h=600&auto=format&fit=crop',
        roleNeeded: 'Julian',
        votes: 21050
    }
];

export default function TalentNetwork() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-950">
            <Navbar />

            <main className="pt-24 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* 1. Guild Roster */}
                <div className="-mt-16">
                    <NetworkGrid />
                </div>

                {/* 2. Actor Profiles & Filmography */}
                <div className="mb-24">
                    <h2 className="text-3xl font-bold text-white mb-8 border-b border-slate-800 pb-4">Featured Talent & Filmography</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Profile 1 */}
                        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 flex flex-col sm:flex-row gap-6 items-center sm:items-start shadow-lg">
                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&auto=format&fit=crop" alt="Elena Rodriguez" className="w-20 h-20 rounded-full object-cover border-2 border-brand-accent shadow-[var(--brand-glow)]" />
                            <div>
                                <h3 className="text-xl font-bold text-white">Elena Rodriguez</h3>
                                <p className="text-sm text-brand-accent font-medium mb-3">Lead Actress • Guild Member</p>
                                <h4 className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Notable Work</h4>
                                <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                                    <span className="bg-slate-800 border border-slate-700 px-2 py-1 rounded">The Shift</span>
                                    <span className="bg-slate-800 border border-slate-700 px-2 py-1 rounded">Cabrini</span>
                                </div>
                            </div>
                        </div>
                        {/* Profile 2 */}
                        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 flex flex-col sm:flex-row gap-6 items-center sm:items-start shadow-lg">
                            <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&h=256&auto=format&fit=crop" alt="Marcus Chen" className="w-20 h-20 rounded-full object-cover border-2 border-brand-accent shadow-[var(--brand-glow)]" />
                            <div>
                                <h3 className="text-xl font-bold text-white">Marcus Chen</h3>
                                <p className="text-sm text-brand-accent font-medium mb-3">Supporting Actor • Guild Member</p>
                                <h4 className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Notable Work</h4>
                                <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                                    <span className="bg-slate-800 border border-slate-700 px-2 py-1 rounded">Sound of Freedom</span>
                                    <span className="bg-slate-800 border border-slate-700 px-2 py-1 rounded">Homestead</span>
                                </div>
                            </div>
                        </div>
                        {/* Profile 3 */}
                        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 flex flex-col sm:flex-row gap-6 items-center sm:items-start shadow-lg">
                            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop" alt="David Kim" className="w-20 h-20 rounded-full object-cover border-2 border-brand-accent shadow-[var(--brand-glow)]" />
                            <div>
                                <h3 className="text-xl font-bold text-white">David Kim</h3>
                                <p className="text-sm text-brand-accent font-medium mb-3">Lead Actor • Guild Member</p>
                                <h4 className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-2">Notable Work</h4>
                                <div className="flex flex-wrap gap-2 text-xs text-slate-300">
                                    <span className="bg-slate-800 border border-slate-700 px-2 py-1 rounded">His Only Son</span>
                                    <span className="bg-slate-800 border border-slate-700 px-2 py-1 rounded">David</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. The People's Guild: Casting */}
                <div className="mb-12">
                    <h2 className="text-3xl font-extrabold text-white sm:text-4xl tracking-tight mb-4">
                        Talent Network: Casting
                    </h2>
                    <p className="text-lg text-slate-400 max-w-3xl">
                        You hold the greenlight. Help us cast the next big Angel Studios original by nominating actors from our Talent Network for upcoming roles in pitched movies.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {castingNominations.map((nomination) => (
                        <div key={nomination.id} className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden flex flex-col shadow-xl">
                            {/* Actor Headshot & Header */}
                            <div className="p-6 text-center border-b border-slate-800 bg-slate-900/50">
                                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-slate-800 mb-4 shadow-lg">
                                    <img
                                        src={nomination.actorImage}
                                        alt={nomination.actorName}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h2 className="text-2xl font-bold text-white">{nomination.actorName}</h2>
                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-brand-accent/20 text-brand-accent mt-2">
                                    Angel Talent Network
                                </span>
                            </div>

                            {/* Pitch Info */}
                            <div className="p-6 flex-grow flex flex-col">
                                <div className="mb-4">
                                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide">Movie Pitch</h3>
                                    <h4 className="text-xl font-bold text-white mt-1">{nomination.movieTitle}</h4>
                                </div>

                                <p className="text-slate-300 mb-6 text-sm flex-grow">
                                    "{nomination.pitch}"
                                </p>

                                <div className="mb-6 bg-slate-950 p-4 rounded-lg border border-slate-800">
                                    <h3 className="text-xs uppercase font-bold text-slate-500 mb-1">Role Needed</h3>
                                    <p className="text-white font-medium">{nomination.roleNeeded}</p>
                                </div>

                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="w-full flex items-center justify-center px-6 py-4 border border-transparent text-base font-bold rounded-xl text-slate-900 bg-brand-accent hover:opacity-90 transition-all shadow-[var(--brand-glow)]"
                                >
                                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                    </svg>
                                    Nominate for this Role
                                </button>
                                <p className="text-center text-xs text-slate-500 mt-4">
                                    {nomination.votes.toLocaleString()} fans have nominated
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 4. Trending Across the Web (Network Effect Widget) */}
                <div className="mb-12 mt-24">
                    <div className="flex items-center justify-between mb-8 border-b border-slate-800 pb-4">
                        <h2 className="text-3xl font-bold text-white flex items-center">
                            <span className="w-3 h-3 rounded-full bg-brand-accent animate-pulse mr-3 shadow-[var(--brand-glow)]"></span>
                            Trending Across the Web
                        </h2>
                        <span className="text-sm font-bold text-slate-500 uppercase tracking-widest hidden sm:block">#ThePeoplesGuild</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Mock Social Card 1 */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg relative">
                            <div className="absolute top-4 right-4 text-slate-600">
                                {/* X/Twitter SVG */}
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 3.542H5.078z" /></svg>
                            </div>
                            <div className="flex items-center mb-4">
                                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold mr-3 border border-blue-500/30">M</div>
                                <div>
                                    <div className="text-white font-bold text-sm">MovieLover99</div>
                                    <div className="text-slate-500 text-xs">@cinema_fanatic • 2h</div>
                                </div>
                            </div>
                            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                                If Angel doesn't cast Elena in the new historical drama, we riot! She is literally perfect for the role of the commander. #ThePeoplesGuild #AngelStudios
                            </p>
                            <div className="flex text-slate-500 text-xs gap-4 font-medium">
                                <span className="flex items-center hover:text-brand-accent cursor-pointer transition-colors"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> 4.2k</span>
                                <span className="flex items-center hover:text-white cursor-pointer transition-colors"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg> 342</span>
                            </div>
                        </div>

                        {/* Mock Social Card 2 */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg relative">
                            <div className="absolute top-4 right-4 text-slate-600">
                                {/* TikTok SVG placeholder */}
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2c0 1.95-.53 3.94-1.74 5.48-1.12 1.4-2.73 2.3-4.51 2.58-1.89.28-3.92.01-5.59-.95-1.77-1.01-3.13-2.67-3.71-4.63-.5-1.72-.45-3.64.24-5.28.69-1.64 1.93-3.04 3.48-3.84 1.63-.83 3.55-1.05 5.37-.8v4.11c-.56-.12-1.14-.15-1.72-.08-.7.09-1.39.38-1.92.86-.59.54-.99 1.29-1.11 2.08-.12.83.05 1.7.53 2.38.54.76 1.42 1.23 2.37 1.34 1.05.12 2.14-.15 2.92-.84.77-.69 1.25-1.68 1.29-2.73V.02z" /></svg>
                            </div>
                            <div className="flex items-center mb-4">
                                <div className="w-10 h-10 rounded-full bg-pink-500/20 flex items-center justify-center text-pink-400 font-bold mr-3 border border-pink-500/30">JS</div>
                                <div>
                                    <div className="text-white font-bold text-sm">JennaStudios</div>
                                    <div className="text-slate-500 text-xs">@jenna_creates • 4h</div>
                                </div>
                            </div>
                            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                                Just cast my vote for the next Angel Original. The power is literally in our hands and I am OBSESSED. Hollywood is shaking right now. ✨🎬
                            </p>
                            <div className="flex text-slate-500 text-xs gap-4 font-medium">
                                <span className="flex items-center hover:text-brand-accent cursor-pointer transition-colors"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> 12.8k</span>
                                <span className="flex items-center hover:text-white cursor-pointer transition-colors"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg> 1.1k</span>
                            </div>
                        </div>

                        {/* Mock Social Card 3 */}
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg relative hidden md:block">
                            <div className="absolute top-4 right-4 text-slate-600">
                                {/* X/Twitter SVG */}
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.008 3.542H5.078z" /></svg>
                            </div>
                            <div className="flex items-center mb-4">
                                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold mr-3 border border-purple-500/30">T</div>
                                <div>
                                    <div className="text-white font-bold text-sm">TechBro_Dan</div>
                                    <div className="text-slate-500 text-xs">@dan_invests • 6h</div>
                                </div>
                            </div>
                            <p className="text-slate-300 text-sm mb-4 leading-relaxed">
                                The transparency Angel offers is insane. I just checked the live greenlight analytics for 'Whispers in the Valley' and it's already crossing 80% funding probability. Incredible model.
                            </p>
                            <div className="flex text-slate-500 text-xs gap-4 font-medium">
                                <span className="flex items-center hover:text-brand-accent cursor-pointer transition-colors"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg> 845</span>
                                <span className="flex items-center hover:text-white cursor-pointer transition-colors"><svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg> 56</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Trapdoor Modal */}
            <TrapdoorModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Nominate Talent"
                subtitle="Before you vote, tell us what brought you to the Talent Network."
            />

            {/* Simple Footer */}
            <footer className="bg-slate-900 border-t border-slate-800 py-12 text-center">
                <div className="flex justify-center items-center gap-2 mb-4">
                    <div className="w-6 h-6 bg-brand-accent rounded-sm flex items-center justify-center">
                        <span className="text-slate-900 font-bold text-xs leading-none">a</span>
                    </div>
                    <span className="font-bold text-lg tracking-wide text-white">ANGEL</span>
                </div>
                <p className="text-slate-500 text-sm">© 2026 Angel Studios clone mockup. For demonstration purposes only.</p>
            </footer>
        </div>
    );
}
