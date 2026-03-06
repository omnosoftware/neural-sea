'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sliders, Type, Image as ImageIcon, Video, Music, Link as LinkIcon } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useGraphStore } from '@/store/graphStore';
import { PostType } from '@/lib/types';

export default function CreatePostOverlay() {
    const { isCreateModalOpen, closeCreateModal } = useUIStore();
    const { addPost } = useGraphStore();

    const [type, setType] = useState<PostType>('text');
    const [content, setContent] = useState('');
    const [params, setParams] = useState({
        emotion: 0.5,
        polarity: 0.5,
        chaos: 0.2,
        energy: 0.5,
        depth: 0.5,
        abstraction: 0.1
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newPost = {
            id: Math.random().toString(36).substr(2, 9),
            author_id: 'me',
            type,
            content,
            ...params,
            created_at: new Date().toISOString(),
            position: [(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20] as [number, number, number],
            velocity: [0, 0, 0] as [number, number, number]
        };
        addPost(newPost);
        closeCreateModal();
    };

    const updateParam = (key: keyof typeof params, val: number) => {
        setParams(prev => ({ ...prev, [key]: val }));
    };

    return (
        <AnimatePresence>
            {isCreateModalOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl"
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 20 }}
                        className="w-full max-w-lg bg-[#0a101a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl shadow-blue-500/10"
                    >
                        <div className="flex items-center justify-between p-6 border-b border-white/5">
                            <h2 className="text-xl font-light tracking-[0.2em] text-white/80 uppercase">Manifest Post</h2>
                            <button
                                onClick={closeCreateModal}
                                className="p-2 hover:bg-white/5 rounded-full transition-colors"
                            >
                                <X className="w-5 h-5 text-white/40" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-6 md:space-y-8">
                            {/* Type Selector */}
                            <div className="flex flex-wrap justify-between gap-2 p-1 bg-black/40 rounded-xl border border-white/5">
                                {[
                                    { id: 'text', icon: Type },
                                    { id: 'image', icon: ImageIcon },
                                    { id: 'video', icon: Video },
                                    { id: 'audio', icon: Music },
                                    { id: 'link', icon: LinkIcon }
                                ].map((item) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setType(item.id as PostType)}
                                        className={`flex-1 min-w-[60px] flex flex-col items-center gap-1 py-2 md:py-3 rounded-lg transition-all ${type === item.id ? 'bg-blue-500/20 text-blue-400 shadow-inner' : 'text-white/20 hover:text-white/40'
                                            }`}
                                    >
                                        <item.icon className="w-4 h-4 md:w-5 md:h-5" />
                                        <span className="text-[9px] md:text-[10px] uppercase tracking-widest">{item.id}</span>
                                    </button>
                                ))}
                            </div>

                            {/* Content Input */}
                            <div>
                                <textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    placeholder="What drifts in your mind?"
                                    className="w-full bg-transparent border-none focus:ring-0 text-white/90 placeholder:text-white/20 text-base md:text-lg resize-none min-h-[80px] md:min-h-[100px]"
                                />
                            </div>

                            {/* Sliders Layer */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 md:gap-y-6 max-h-[30vh] md:max-h-none overflow-y-auto pr-2 custom-scrollbar">
                                {Object.entries(params).map(([key, value]) => (
                                    <div key={key} className="space-y-2">
                                        <div className="flex justify-between">
                                            <label className="text-[9px] md:text-[10px] uppercase tracking-widest text-white/30">{key}</label>
                                            <span className="text-[9px] md:text-[10px] text-blue-400/50 font-mono">{(value * 100).toFixed(0)}%</span>
                                        </div>
                                        <input
                                            type="range"
                                            min="0"
                                            max="1"
                                            step="0.01"
                                            value={value}
                                            onChange={(e) => updateParam(key as keyof typeof params, parseFloat(e.target.value))}
                                            className="w-full h-1 bg-white/5 rounded-lg appearance-none cursor-pointer accent-blue-500"
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={!content.trim()}
                                className="w-full py-3 md:py-4 bg-gradient-to-r from-blue-600/80 to-purple-600/80 hover:from-blue-500 hover:to-purple-500 disabled:opacity-30 disabled:cursor-not-allowed text-white font-light tracking-[0.2em] md:tracking-[0.3em] uppercase rounded-xl transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-3"
                            >
                                <Send className="w-4 h-4" />
                                Release into the sea
                            </button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
