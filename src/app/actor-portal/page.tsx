import React from 'react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

const projectFeed = [
    {
        id: 1,
        title: 'The Dust Bowl Diaries',
        genre: 'Historical Drama',
        pitch: 'A struggling family refuses to abandon their farm during the height of the 1930s Dust Bowl. As ecological disaster closes in, they discover a forgotten aquifer that could save their town, but a corrupt land developer seeks to buy them out by any means necessary.',
        status: 'In Review'
    },
    {
        id: 2,
        title: 'Neon Skyline',
        genre: 'Cyberpunk Noir',
        pitch: 'In a rain-slicked metropolis powered by kinetic energy, a disillusioned detective investigates a series of power grid sabotage events, uncovering a conspiracy that goes all the way up to the city\'s elite ruling class.',
        status: 'Open for Upvotes'
    },
    {
        id: 3,
        title: 'Campfire Legends',
        genre: 'Family / Mystery',
        pitch: 'Three kids attending a summer camp discover that the local campfire ghost stories are actually real, physical manifestations created by an ancient artifact buried beneath the lake.',
        status: 'Open for Upvotes'
    }
];

export default function ActorPortal() {
    return (
        <div className="min-h-screen bg-slate-950 font-sans text-slate-300">
            <Navbar />

            {/* Dashboard Layout */}
            <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">Actor Portal Dashboard</h1>
                        <p className="text-slate-400 mt-1">Welcome back, Elena Rodriguez. Here is your guild status and pipeline.</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-slate-800 border-2 border-brand-accent overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&h=256&auto=format&fit=crop" alt="User Avatar" className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <div className="text-sm font-bold text-white">Elena Rodriguez</div>
                            <div className="text-xs text-brand-accent font-medium">Guild Level 2</div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Progress & Stats */}
                    <div className="lg:col-span-1 space-y-8">

                        {/* Greenlight Analytics Module */}
                        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl relative overflow-hidden">
                            <h2 className="text-xl font-bold text-white mb-2">Greenlight Analytics</h2>
                            <p className="text-xs text-slate-400 mb-6 pb-4 border-b border-slate-800">Calculated using real-time People's Guild nomination data.</p>

                            <div className="space-y-6">
                                {/* Large KPI */}
                                <div className="text-center p-4 bg-slate-950 rounded-xl border border-brand-accent/30 shadow-[0_0_15px_rgba(var(--brand-glow-color),0.1)]">
                                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Funding Probability</div>
                                    <div className="text-4xl font-extrabold text-brand-accent">87%</div>
                                </div>

                                {/* Metric 1 */}
                                <div>
                                    <div className="flex justify-between items-end mb-1">
                                        <span className="text-sm font-medium text-slate-300">Social Credibility Score</span>
                                        <span className="text-lg font-bold text-white">92<span className="text-xs text-slate-500 font-normal">/100</span></span>
                                    </div>
                                    <div className="w-full bg-slate-800 rounded-full h-2">
                                        <div className="h-2 rounded-full bg-blue-400" style={{ width: '92%' }}></div>
                                    </div>
                                </div>

                                {/* Metric 2 */}
                                <div>
                                    <div className="flex justify-between items-end mb-1">
                                        <span className="text-sm font-medium text-slate-300">Nomination Velocity</span>
                                        <span className="text-lg font-bold text-white">450 <span className="text-xs text-slate-500 font-normal">votes/hr</span></span>
                                    </div>
                                    <div className="w-full bg-slate-800 rounded-full h-2">
                                        <div className="h-2 rounded-full bg-purple-400" style={{ width: '65%' }}></div>
                                    </div>
                                </div>

                                {/* CSS Bar Chart */}
                                <div className="pt-4 mt-2 border-t border-slate-800">
                                    <div className="text-xs font-medium text-slate-400 mb-3">7-Day Nomination Trend</div>
                                    <div className="flex items-end justify-between h-24 gap-2">
                                        <div className="w-full bg-brand-accent/40 hover:bg-brand-accent transition-colors rounded-t-sm" style={{ height: '30%' }}></div>
                                        <div className="w-full bg-brand-accent/40 hover:bg-brand-accent transition-colors rounded-t-sm" style={{ height: '45%' }}></div>
                                        <div className="w-full bg-brand-accent/40 hover:bg-brand-accent transition-colors rounded-t-sm" style={{ height: '25%' }}></div>
                                        <div className="w-full bg-brand-accent/60 hover:bg-brand-accent transition-colors rounded-t-sm" style={{ height: '60%' }}></div>
                                        <div className="w-full bg-brand-accent/80 hover:bg-brand-accent transition-colors rounded-t-sm relative group" style={{ height: '85%' }}>
                                            {/* Tooltip */}
                                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">Peak Day</div>
                                        </div>
                                        <div className="w-full bg-brand-accent/60 hover:bg-brand-accent transition-colors rounded-t-sm" style={{ height: '50%' }}></div>
                                        <div className="w-full bg-brand-accent hover:bg-brand-accent transition-colors rounded-t-sm shadow-[var(--brand-glow)]" style={{ height: '100%' }}></div>
                                    </div>
                                    <div className="flex justify-between mt-2 text-[10px] text-slate-500 font-medium">
                                        <span>Mon</span>
                                        <span>Sun</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Second Movie Threshold Module */}
                        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <svg className="w-24 h-24 text-brand-accent" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                            </div>

                            <h2 className="text-xl font-bold text-white mb-2 relative z-10">Actor's Liberties</h2>
                            <p className="text-sm text-slate-400 mb-6 relative z-10">Second Movie Threshold Progress</p>

                            <div className="mb-2 flex justify-between items-end relative z-10">
                                <span className="text-3xl font-extrabold text-white">75%</span>
                                <span className="text-brand-accent text-sm font-medium">On Track</span>
                            </div>

                            <div className="w-full bg-slate-800 rounded-full h-3 mb-4 overflow-hidden relative z-10">
                                <div className="h-3 rounded-full bg-brand-accent transition-all duration-1000 ease-out shadow-[var(--brand-glow)]" style={{ width: '75%' }}></div>
                            </div>

                            <p className="text-xs text-slate-400 relative z-10">
                                Complete 1 more lead role or 2 supporting roles to unlock full Guild Liberties and backend profit sharing.
                            </p>
                        </div>

                        {/* Quick Actions */}
                        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 shadow-xl">
                            <h3 className="text-lg font-bold text-white mb-4">Quick Links</h3>
                            <div className="space-y-3">
                                <Link href="#" className="flex items-center p-3 rounded-lg hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-700">
                                    <svg className="w-5 h-5 mr-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>
                                    <span>Update Headshots & Reel</span>
                                </Link>
                                <Link href="#" className="flex items-center p-3 rounded-lg hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-700">
                                    <svg className="w-5 h-5 mr-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                                    <span>Availability Calendar</span>
                                </Link>
                                <Link href="#" className="flex items-center p-3 rounded-lg hover:bg-slate-800 transition-colors border border-transparent hover:border-slate-700">
                                    <svg className="w-5 h-5 mr-3 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                                    <span>Review Contracts</span>
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Project Input Feed */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex justify-between items-center mb-2">
                            <h2 className="text-2xl font-bold text-white flex items-center">
                                <svg className="w-6 h-6 mr-2 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                                </svg>
                                Project Input Feed
                            </h2>
                            <div className="flex gap-2">
                                <span className="px-3 py-1 rounded-full border border-slate-700 text-xs bg-slate-800 text-white cursor-pointer hover:bg-slate-700">All</span>
                                <span className="px-3 py-1 rounded-full border border-brand-accent/30 text-xs bg-brand-accent/10 text-brand-accent cursor-pointer">Needs Upvotes</span>
                            </div>
                        </div>

                        <p className="text-sm text-slate-400 mb-6">Read short script pitches currently in the Angel pipeline and exercise your Actor's Liberties by upvoting or reviewing projects you want to see greenlit.</p>

                        <div className="space-y-6">
                            {projectFeed.map((project) => (
                                <div key={project.id} className="bg-slate-900/80 rounded-xl border border-slate-800 p-6 shadow-md hover:border-slate-700 transition-colors">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <span className="inline-block px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-800 text-slate-300 mb-2">
                                                {project.genre}
                                            </span>
                                            <h3 className="text-xl font-bold text-white">{project.title}</h3>
                                        </div>
                                        {project.status === 'Open for Upvotes' ? (
                                            <span className="flex items-center text-xs font-medium text-green-400 bg-green-400/10 px-2 py-1 rounded">
                                                <span className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse"></span>
                                                Open for Upvotes
                                            </span>
                                        ) : (
                                            <span className="flex items-center text-xs font-medium text-amber-400 bg-amber-400/10 px-2 py-1 rounded">
                                                <span className="w-2 h-2 rounded-full bg-amber-400 mr-2"></span>
                                                In Review
                                            </span>
                                        )}
                                    </div>

                                    <p className="text-slate-300 text-sm leading-relaxed mb-6">
                                        "{project.pitch}"
                                    </p>

                                    <div className="flex gap-3 border-t border-slate-800 pt-4">
                                        <button className="flex-1 flex items-center justify-center py-2.5 px-4 rounded-lg bg-slate-800 hover:bg-brand-accent hover:text-slate-900 border border-transparent hover:shadow-[var(--brand-glow)] transition-all font-semibold text-sm group">
                                            <svg className="w-5 h-5 mr-2 text-slate-400 group-hover:text-slate-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"></path>
                                            </svg>
                                            Upvote Pitch
                                        </button>
                                        <button className="flex-1 flex items-center justify-center py-2.5 px-4 rounded-lg bg-transparent border border-slate-700 hover:border-slate-500 hover:bg-slate-800 transition-colors text-white font-medium text-sm">
                                            <svg className="w-5 h-5 mr-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                                            </svg>
                                            Read Full Review
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
