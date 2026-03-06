'use client';

import React, { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars } from '@react-three/drei';
import * as THREE from 'three';
import Node from './Node';
import Edge from './Edge';
import { useGraphStore } from '@/store/graphStore';
import { useForceLayout } from '@/hooks/useForceLayout';

const Ocean = () => {
    const { posts, setPosts, edges, calculateEdges } = useGraphStore();
    useForceLayout();

    useEffect(() => {
        if (posts.length === 0) {
            setPosts([
                {
                    id: '1', author_id: 'u1', type: 'text', content: 'Peaceful drifting',
                    emotion: 0.2, polarity: 0.1, chaos: 0.1, energy: 0.2, depth: 0.5, abstraction: 0.1,
                    created_at: new Date().toISOString(), position: [0, 0, 0], velocity: [0, 0, 0]
                },
                {
                    id: '2', author_id: 'u2', type: 'image', content: 'Crimson Storm',
                    emotion: 0.9, polarity: 0.9, chaos: 0.8, energy: 0.9, depth: 0.8, abstraction: 0.5,
                    created_at: new Date().toISOString(), position: [10, 5, -15], velocity: [0, 0, 0]
                },
                {
                    id: '3', author_id: 'u3', type: 'video', content: 'Deep Reflection',
                    emotion: 0.5, polarity: 0.6, chaos: 0.3, energy: 0.4, depth: 1.2, abstraction: 0.2,
                    created_at: new Date().toISOString(), position: [-12, -8, -10], velocity: [0, 0, 0]
                },
                {
                    id: '4', author_id: 'u3', type: 'audio', content: 'Rhythmic Pulse',
                    emotion: 0.7, polarity: 0.4, chaos: 0.5, energy: 0.8, depth: 0.6, abstraction: 0.3,
                    created_at: new Date().toISOString(), position: [15, -10, 5], velocity: [0, 0, 0]
                },
                {
                    id: '5', author_id: 'u1', type: 'link', content: 'Emerald Gateway',
                    emotion: 0.4, polarity: 0.3, chaos: 0.2, energy: 0.5, depth: 0.4, abstraction: 0.1,
                    created_at: new Date().toISOString(), position: [-5, 12, -20], velocity: [0, 0, 0]
                },
            ]);
        }
    }, [posts.length, setPosts]);

    useEffect(() => {
        if (posts.length > 0) {
            calculateEdges(0.3);
        }
    }, [posts.length, calculateEdges]);

    return (
        <>
            <ambientLight intensity={0.4} />
            <pointLight position={[50, 50, 50]} intensity={1.5} color="#44aaff" />
            <pointLight position={[-50, -50, -50]} intensity={0.5} color="#ff44aa" />

            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

            <group>
                {edges.map((edge, i) => (
                    <Edge key={`${edge.post_a}-${edge.post_b}-${i}`} edge={edge} posts={posts} />
                ))}
                {posts.map((post) => (
                    <Node key={post.id} post={post} />
                ))}
            </group>

            <OrbitControls
                enableDamping
                dampingFactor={0.05}
                rotateSpeed={0.5}
                minDistance={5}
                maxDistance={200}
                makeDefault
            />
        </>
    );
};

export default function OceanScene() {
    return (
        <div className="w-full h-full bg-[#00050a]">
            <Canvas shadows dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 50]} fov={60} />
                <color attach="background" args={['#00050a']} />
                <fog attach="fog" args={['#00050a', 30, 200]} />
                <React.Suspense fallback={null}>
                    <Ocean />
                </React.Suspense>
            </Canvas>
        </div>
    );
}
