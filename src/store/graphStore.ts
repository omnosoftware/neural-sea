import { create } from 'zustand';
import { Post, Edge } from '@/lib/types';
import { cosineSimilarity } from '@/lib/vectorMath';

interface GraphState {
    posts: Post[];
    edges: Edge[];
    selectedPostId: string | null;

    setPosts: (posts: Post[]) => void;
    addPost: (post: Post) => void;
    setSelectedPost: (id: string | null) => void;
    calculateEdges: (threshold: number) => void;
}

export const useGraphStore = create<GraphState>((set, get) => ({
    posts: [],
    edges: [],
    selectedPostId: null,

    setPosts: (posts) => set({ posts }),

    addPost: (post) => set((state) => ({
        posts: [...state.posts, post]
    })),

    setSelectedPost: (id) => set({ selectedPostId: id }),

    calculateEdges: (threshold) => {
        const { posts } = get();
        const newEdges: Edge[] = [];

        // This is O(n^2), for MVP it's fine. 
        // Optimization with spatial hashing or clusters would be next.
        for (let i = 0; i < posts.length; i++) {
            for (let j = i + 1; j < posts.length; j++) {
                // Mocking vector for similarity calculation if not present
                // In real app, we'd use the embedding from Supabase
                const vA = [posts[i].emotion, posts[i].polarity, posts[i].chaos, posts[i].energy];
                const vB = [posts[j].emotion, posts[j].polarity, posts[j].chaos, posts[j].energy];

                const sim = cosineSimilarity(vA, vB);
                if (sim > threshold) {
                    newEdges.push({
                        post_a: posts[i].id,
                        post_b: posts[j].id,
                        weight: sim,
                    });
                }
            }
        }
        set({ edges: newEdges });
    },
}));
