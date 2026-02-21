"use client";

import React, { useRef } from 'react';
import Image from 'next/image';

interface Show {
    id: string;
    title: string;
    image: string;
    tags?: string[];
}

interface CarouselProps {
    title: string;
    shows: Show[];
}

export default function Carousel({ title, shows }: CarouselProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.8 : scrollLeft + clientWidth * 0.8;

            scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
        }
    };

    return (
        <div className="py-8 relative pl-4 sm:pl-6 lg:pl-8">
            <h2 className="text-2xl font-bold text-white mb-4 tracking-tight">{title}</h2>

            {/* Scroll Buttons */}
            <button
                onClick={() => scroll('left')}
                className="hidden md:flex absolute left-4 top-[55%] -translate-y-1/2 z-40 bg-slate-900/80 hover:bg-white hover:text-slate-900 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all border border-slate-700"
                style={{ left: '1rem' }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
            </button>

            <button
                onClick={() => scroll('right')}
                className="hidden md:flex absolute right-4 top-[55%] -translate-y-1/2 z-40 bg-slate-900/80 hover:bg-white hover:text-slate-900 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all border border-slate-700"
                style={{ right: '1rem' }}
            >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
            </button>

            {/* Carousel Container */}
            <div
                ref={scrollRef}
                className="flex space-x-4 overflow-x-auto scrollbar-hide pb-8 pt-4 -mt-4 snap-x"
                style={{ scrollPaddingLeft: '1rem' }}
            >
                {shows.map((show) => (
                    <div
                        key={show.id}
                        className="relative flex-none w-64 md:w-80 snap-start group cursor-pointer"
                    >
                        <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-800 transition-all duration-300 ease-out group-hover:scale-105 group-hover:z-10 group-hover:ring-2 shadow-lg hover:shadow-2xl" style={{ '--tw-ring-color': 'var(--brand-accent)' } as React.CSSProperties}>
                            <img
                                src={show.image}
                                alt={show.title}
                                className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-80"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent opacity-80" />

                            <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                                <h3 className="text-white font-bold text-lg leading-tight line-clamp-2">{show.title}</h3>
                                {show.tags && (
                                    <div className="flex gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 text-xs">
                                        {show.tags.map(tag => (
                                            <span key={tag} className="text-slate-300">{tag}</span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
                {/* Right padding element */}
                <div className="w-4 flex-none" />
            </div>
        </div>
    );
}
