import React from 'react';

export default function Hero() {
    return (
        <div className="relative w-full h-[80vh] min-h-[600px] flex items-center">
            {/* Background Video/Image Mockup */}
            <div className="absolute inset-0 w-full h-full bg-slate-900 overflow-hidden rounded-b-3xl">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10" />
                <img
                    src="https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=2574&auto=format&fit=crop"
                    alt="Six Days in August Background"
                    className="object-cover w-full h-full opacity-60 scale-105 transform hover:scale-100 transition-transform duration-10000"
                />
            </div>

            {/* Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-16">
                <div className="max-w-2xl">
                    <div className="inline-block px-3 py-1 mb-4 rounded-full border" style={{ borderColor: 'var(--brand-accent)', color: 'var(--brand-accent)' }}>
                        <span className="text-xs font-bold tracking-wider uppercase">Coming Soon</span>
                    </div>

                    <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white mb-4 drop-shadow-lg">
                        Six Days<br />in August
                    </h1>

                    <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-xl drop-shadow">
                        Experience the untold story of the succession crisis that forged a legacy. A monumental cinematic event.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="flex items-center justify-center px-8 py-4 text-base font-bold text-slate-900 bg-white rounded-lg hover:bg-gray-100 transition-colors">
                            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                            </svg>
                            Watch Now
                        </button>
                        <button className="flex items-center justify-center px-8 py-4 text-base font-bold text-slate-900 rounded-lg hover:opacity-90 transition-all shadow-lg"
                            style={{
                                backgroundColor: 'var(--brand-accent)',
                                boxShadow: 'var(--brand-glow)'
                            }}
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                            </svg>
                            Pay it Forward
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
