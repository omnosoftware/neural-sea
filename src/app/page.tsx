'use client';

import dynamic from 'next/dynamic';
import { Plus } from 'lucide-react';
import CreatePostOverlay from '@/components/ui/CreatePostOverlay';
import NodeDetailViewer from '@/components/ui/NodeDetailViewer';
import { useUIStore } from '@/store/uiStore';

const OceanScene = dynamic(() => import('@/components/OceanScene'), {
    ssr: false,
    loading: () => (
        <div className="flex items-center justify-center w-screen h-screen bg-black text-blue-500">
            <div className="animate-pulse tracking-[0.5em] text-xs uppercase opacity-50">Sensing Neural Tides...</div>
        </div>
    ),
});

export default function Home() {
    const { openCreateModal } = useUIStore();

    return (
        <main className="w-screen h-screen relative bg-[#00050a] overflow-hidden">
            <OceanScene />

            {/* HUD Layer */}
            <div className="absolute top-8 left-8 md:top-12 md:left-12 z-10 pointer-events-none">
                <h1 className="text-3xl md:text-5xl font-extralight tracking-[0.3em] md:tracking-[0.4em] text-white/40 uppercase">
                    NeuralSea
                </h1>
                <div className="flex items-center gap-2 md:gap-4 mt-2 md:mt-4">
                    <div className="h-[1px] w-8 md:w-12 bg-blue-500/30" />
                    <p className="text-[8px] md:text-[10px] tracking-[0.3em] md:tracking-[0.5em] text-blue-400/40 uppercase font-light">
                        Feel, don't scroll
                    </p>
                </div>
            </div>

            {/* Primary Action */}
            <div className="absolute bottom-10 md:bottom-16 left-1/2 -track-x-1/2 z-20 flex flex-col items-center gap-4 md:gap-6" style={{ transform: 'translateX(-50%)' }}>
                <button
                    onClick={openCreateModal}
                    className="group relative p-6 md:p-8 bg-blue-600/5 hover:bg-blue-600/10 border border-blue-500/10 rounded-full transition-all duration-700 backdrop-blur-3xl shadow-2xl shadow-blue-500/5 hover:scale-110 active:scale-95"
                >
                    <div className="absolute inset-0 rounded-full bg-blue-400/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    <Plus className="w-8 h-8 md:w-10 md:h-10 text-blue-400/60 group-hover:text-blue-300 transition-all duration-700 group-hover:rotate-90" />
                </button>
                <div className="h-8 md:h-12 w-[1px] bg-gradient-to-b from-blue-500/20 to-transparent" />
            </div>

            <CreatePostOverlay />
            <NodeDetailViewer />
        </main>
    );
}
