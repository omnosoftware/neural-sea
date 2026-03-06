export type PostType = 'text' | 'image' | 'video' | 'audio' | 'link';

export interface Post {
    id: string;
    author_id: string;
    type: PostType;
    content: string;
    media_url?: string;
    thumbnail_url?: string;
    emotion: number;      // 0-1 (saturation)
    polarity: number;     // 0-1 (hue)
    chaos: number;        // 0-1 (jitter/noise)
    energy: number;       // 0-1 (animation speed)
    depth: number;        // 0-1 (size)
    abstraction: number;  // 0-1 (transparency)
    created_at: string;
    position?: [number, number, number];
    velocity?: [number, number, number];
}

export interface PostVector {
    post_id: string;
    vector: number[];
}

export interface Edge {
    post_a: string;
    post_b: string;
    weight: number;
}
