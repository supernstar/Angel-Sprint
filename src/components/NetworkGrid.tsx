import React from 'react';

const actors = [
    { id: 1, name: 'Elena Rodriguez', role: 'Lead Actress', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&auto=format&fit=crop' },
    { id: 2, name: 'Marcus Chen', role: 'Supporting Actor', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&h=256&auto=format&fit=crop' },
    { id: 3, name: 'Sarah Jenkins', role: 'Voice Talent', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&h=256&auto=format&fit=crop' },
    { id: 4, name: 'David Kim', role: 'Lead Actor', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=256&h=256&auto=format&fit=crop' },
    { id: 5, name: 'Aisha Patel', role: 'Stunt Performer', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=256&h=256&auto=format&fit=crop' },
    { id: 6, name: 'James Wilson', role: 'Character Actor', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=256&h=256&auto=format&fit=crop' },
];

export default function NetworkGrid() {
    return (
        <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl mb-4">
                    Meet the Angel Talent Network
                </h2>
                <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                    Discover the incredible artists, creators, and performers who bring our community-voted stories to life.
                </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
                {actors.map((actor) => (
                    <div key={actor.id} className="flex flex-col items-center group cursor-pointer">
                        <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-slate-800 hover:border-[var(--brand-accent)] transition-colors duration-300 shadow-xl">
                            <img
                                src={actor.image}
                                alt={actor.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-brand-accent opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                        </div>
                        <h3 className="text-white font-bold text-center text-sm">{actor.name}</h3>
                        <p className="text-slate-400 text-xs text-center mt-1">{actor.role}</p>
                    </div>
                ))}
            </div>

            <div className="mt-12 text-center">
                <button className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-slate-900 bg-brand-accent hover:opacity-90 transition-opacity shadow-[var(--brand-glow)]">
                    Join the Network
                </button>
            </div>
        </div>
    );
}
