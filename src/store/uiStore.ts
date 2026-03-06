import { create } from 'zustand';

interface UIState {
    isCreateModalOpen: boolean;
    isDetailOpen: boolean;
    activePostId: string | null;

    openCreateModal: () => void;
    closeCreateModal: () => void;
    openDetail: (postId: string) => void;
    closeDetail: () => void;
}

export const useUIStore = create<UIState>((set) => ({
    isCreateModalOpen: false,
    isDetailOpen: false,
    activePostId: null,

    openCreateModal: () => set({ isCreateModalOpen: true }),
    closeCreateModal: () => set({ isCreateModalOpen: false }),
    openDetail: (postId) => set({ isDetailOpen: true, activePostId: postId }),
    closeDetail: () => set({ isDetailOpen: false, activePostId: null }),
}));
