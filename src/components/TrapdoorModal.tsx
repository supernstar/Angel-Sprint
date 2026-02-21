"use client";
import React, { useState } from 'react';

interface TrapdoorModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    subtitle: string;
}

export default function TrapdoorModal({ isOpen, onClose, title, subtitle }: TrapdoorModalProps) {
    const [email, setEmail] = useState('');
    const [reason, setReason] = useState('');
    const [submitted, setSubmitted] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && reason) {
            setSubmitted(true);
            // In a real app, this would send data to the backend
            setTimeout(() => {
                onClose();
                setSubmitted(false);
                setEmail('');
                setReason('');
            }, 3000);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-md shadow-2xl p-8 transform transition-all">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {!submitted ? (
                    <div>
                        <div className="text-center mb-8">
                            <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
                            <p className="text-slate-400 text-sm">{subtitle}</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label htmlFor="trapdoor-email" className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                                <input
                                    type="email"
                                    id="trapdoor-email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-all"
                                    placeholder="you@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="trapdoor-reason" className="block text-sm font-medium text-slate-300 mb-2">
                                    What is your primary reason for joining the network today?
                                </label>
                                <select
                                    id="trapdoor-reason"
                                    required
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-transparent transition-all appearance-none"
                                >
                                    <option value="" disabled>Select a reason...</option>
                                    <option value="cast-roles">I want to help cast roles for new movies</option>
                                    <option value="actor-apply">I am an actor looking to apply to the Guild</option>
                                    <option value="support-creators">I want to support independent creators</option>
                                    <option value="curiosity">Just curious about the platform</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 px-6 rounded-lg bg-brand-accent text-slate-900 font-bold text-lg hover:opacity-90 transition-all shadow-[var(--brand-glow)] flex justify-center items-center"
                            >
                                Submit
                            </button>
                        </form>
                    </div>
                ) : (
                    <div className="text-center py-8">
                        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-green-500">
                            <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                        <p className="text-slate-400">Your response has been recorded. This window will close shortly.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
