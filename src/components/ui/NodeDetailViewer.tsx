'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Heart, Share2, Maximize2 } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useGraphStore } from '@/store/graphStore';

export default function NodeDetailViewer() {
    const { isDetailOpen, activePostId, closeDetail } = useUIStore();
    const { posts } = useGraphStore();

    const post = posts.find(p => p.id === activePostId);

    if (!post) return null;

    return (
        <AnimatePresence>
            {isDetailOpen && (
                <motion.div
                    initial={{ opacity: 0, x: typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : 100, y: typeof window !== 'undefined' && window.innerWidth < 768 ? 100 : 0 }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={{ opacity: 0, x: typeof window !== 'undefined' && window.innerWidth < 768 ? 0 : 100, y: typeof window !== 'undefined' && window.innerWidth < 768 ? 100 : 0 }}
                    className="fixed inset-y-0 right-0 md:h-full w-full md:max-w-md z-40 bg-[#050a14]/90 backdrop-blur-3xl border-t md:border-t-0 md:border-l border-white/5 shadow-2xl overflow-hidden rounded-t-3xl md:rounded-t-none"
                    style={{
                        height: typeof window !== 'undefined' && window.innerWidth < 768 ? '85%' : '100%',
                        top: typeof window !== 'undefined' && window.innerWidth < 768 ? 'auto' : '0'
                    }}
                >
                    <div className="flex flex-col h-full">
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 md:p-8 border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-3 h-3 rounded-full"
                                    style={{ backgroundColor: `hsl(${(1 - post.polarity) * 200}, ${post.emotion * 100}%, 50%)` }}
                                />
                                <span className="text-[10px] tracking-[0.3em] md:tracking-[0.4em] uppercase text-white/40">{post.type} resonance</span>
                            </div>
                            <button
                                onClick={closeDetail}
                                className="p-2 hover:bg-white/5 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-white/40" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 md:space-y-12 custom-scrollbar">
                            <section className="space-y-4">
                                <h3 className="text-white/90 text-xl md:text-2xl font-light leading-relaxed">
                                    {post.content}
                                </h3>
                            </section>

                            {/* Media Preview (Placeholder) */}
                            {post.type !== 'text' && (
                                <div className="aspect-video bg-white/5 rounded-2xl flex items-center justify-center border border-white/5 group relative overflow-hidden">
                                    <div className="absolute inset-0 bg-blue-500/5 group-hover:bg-blue-500/10 transition-colors" />
                                    <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/20">Media Content Depth {post.depth.toFixed(2)}</p>
                                </div>
                            )}

                            {/* Metadata */}
                            <div className="grid grid-cols-2 gap-4 md:gap-8 border-t border-white/5 pt-6 md:pt-8">
                                <div className="space-y-1">
                                    <p className="text-[9px] uppercase tracking-widest text-white/20">Author</p>
                                    <div className="flex items-center gap-2 text-white/60">
                                        <User className="w-3 h-3" />
                                        <span className="text-xs md:text-sm font-light">@agent_{post.author_id}</span>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[9px] uppercase tracking-widest text-white/20">Manifested</p>
                                    <div className="flex items-center gap-2 text-white/60">
                                        <Calendar className="w-3 h-3" />
                                        <span className="text-xs md:text-sm font-light">{new Date(post.created_at).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Emotional Breakdown */}
                            <div className="space-y-6">
                                <p className="text-[9px] uppercase tracking-widest text-white/20">Emotional Atmosphere</p>
                                <div className="space-y-4">
                                    {[
                                        { label: 'Emotion', val: post.emotion },
                                        { label: 'Energy', val: post.energy },
                                        { label: 'Chaos', val: post.chaos },
                                        { label: 'Depth', val: post.depth }
                                    ].map(stat => (
                                        <div key={stat.label} className="space-y-1.5">
                                            <div className="flex justify-between text-[10px] uppercase tracking-tighter text-white/40">
                                                <span>{stat.label}</span>
                                                <span>{(stat.val * 100).toFixed(0)}%</span>
                                            </div>
                                            <div className="h-0.5 w-full bg-white/5 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${stat.val * 100}%` }}
                                                    className="h-full bg-blue-500/40"
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Footer Actions */}
                        <div className="p-6 md:p-8 border-t border-white/5 grid grid-cols-3 gap-4">
                            <button className="flex flex-col items-center gap-1 md:gap-2 text-white/30 hover:text-blue-400 transition-colors group">
                                <Heart className="w-4 h-4 md:w-5 md:h-5 group-active:scale-125 transition-transform" />
                                <span className="text-[7px] md:text-[8px] uppercase tracking-[0.1em] md:tracking-[0.2em]">Resonate</span>
                            </button>
                            <button className="flex flex-col items-center gap-1 md:gap-2 text-white/30 hover:text-purple-400 transition-colors group">
                                <Share2 className="w-4 h-4 md:w-5 md:h-5 group-active:scale-125 transition-transform" />
                                <span className="text-[7px] md:text-[8px] uppercase tracking-[0.1em] md:tracking-[0.2em]">Echo</span>
                            </button>
                            <button className="flex flex-col items-center gap-1 md:gap-2 text-white/30 hover:text-white/60 transition-colors group">
                                <Maximize2 className="w-4 h-4 md:w-5 md:h-5 group-active:scale-125 transition-transform" />
                                <span className="text-[7px] md:text-[8px] uppercase tracking-[0.1em] md:tracking-[0.2em]">Expand</span>
                            </button>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
