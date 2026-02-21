import React from 'react';

export default function CommunityElements() {
    return (
        <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-white mb-8">The Guild & Community</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Torch Voting UI Mockup */}
                <div className="rounded-2xl border border-slate-800 p-6 flex flex-col bg-slate-900 shadow-xl" style={{ backgroundColor: 'var(--glass-bg)' }}>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-white flex items-center">
                            <span className="mr-2 text-orange-500">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M11.666 1.48c.19-1.25.962 1.48 2.378 2.05s2.545-.316 2.046 1.838c-.469 2.022-2.196 2.766-3.266 4.39-1.034 1.57-1.127 3.28-.507 4.198 1.109 1.636 4.29-1.071 5.37-3.966 1.34 3.793-1.637 8.356-4.992 9.5-2.028.69-5.118.067-7.25-3.033-2.062-2.997-.935-7.142 1.565-9.404.908-.82 2.19-1.341 3.243-1.84.512-.243 1.055-.544 1.413-.896 1.026-.983 1.258-2.613 1.39-4.22.067-.817-.19-1.25-.19-1.25z" />
                                </svg>
                            </span>
                            The Guild Torch Voting
                        </h3>
                        <span className="text-sm font-medium text-slate-400">12 Days Left</span>
                    </div>

                    <div className="relative aspect-video rounded-xl overflow-hidden mb-4 bg-slate-800">
                        <img src="https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2670&auto=format&fit=crop" alt="The Shift" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent flex flex-col justify-end p-4">
                            <h4 className="text-white font-bold text-lg">The Shift</h4>
                            <p className="text-slate-300 text-sm">Sci-Fi Feature Film</p>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-auto">
                        <button className="flex-1 flex items-center justify-center p-3 rounded-lg border border-slate-700 hover:border-red-500 hover:bg-red-500/10 text-slate-300 hover:text-red-500 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018a2 2 0 01.485.06l3.76.94m-7 10v5a2 2 0 002 2h.096c.5 0 .905-.405.905-.904 0-.715.211-1.413.608-2.008L17 13V4m-7 10h2m5-10h2a2 2 0 012 2v6a2 2 0 01-2 2h-2.5" />
                            </svg>
                            Pass
                        </button>
                        <button className="flex-1 flex items-center justify-center p-3 rounded-lg border border-slate-700 hover:border-brand-accent hover:bg-brand-accent/10 text-slate-300 hover:text-brand-accent transition-colors" style={{ borderColor: 'var(--brand-accent)', color: 'var(--brand-accent)' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                            </svg>
                            Amplify
                        </button>
                    </div>
                </div>

                {/* Crowdfunding Progress Card */}
                <div className="rounded-2xl border border-slate-800 p-6 flex flex-col bg-slate-900 shadow-xl" style={{ backgroundColor: 'var(--glass-bg)' }}>
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-bold text-white flex items-center">
                            Active Campaign
                        </h3>
                        <span className="text-sm font-medium px-2 py-1 rounded bg-brand-accent/20" style={{ color: 'var(--brand-accent)' }}>Ending Soon</span>
                    </div>

                    <div className="relative aspect-video rounded-xl overflow-hidden mb-6 bg-slate-800">
                        <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2525&auto=format&fit=crop" alt="David" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent flex flex-col justify-end p-4">
                            <h4 className="text-white font-bold text-lg">David</h4>
                            <p className="text-slate-300 text-sm">Animated Epic Series</p>
                        </div>
                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/40 cursor-pointer hover:bg-white/40 transition-colors">
                                <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="mb-4">
                        <div className="flex justify-between items-end mb-2">
                            <div>
                                <span className="text-2xl font-bold text-white">$1.2M</span>
                                <span className="text-slate-400 ml-1 text-sm">of $2M goal</span>
                            </div>
                            <span className="text-white font-medium">60%</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full bg-slate-800 rounded-full h-2.5 mb-1 overflow-hidden">
                            <div className="h-2.5 rounded-full" style={{ width: '60%', backgroundColor: 'var(--brand-accent)', boxShadow: 'var(--brand-glow)' }}></div>
                        </div>
                        <p className="text-xs text-slate-400 mt-2 text-right">3,492 Investors</p>
                    </div>

                    <button className="mt-auto w-full py-3 rounded-lg font-bold text-slate-900 transition-colors shadow-lg" style={{ backgroundColor: 'var(--brand-accent)' }}>
                        Invest Now
                    </button>
                </div>
            </div>
        </div>
    );
}
