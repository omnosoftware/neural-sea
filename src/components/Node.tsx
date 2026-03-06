'use client';

import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { Post } from '@/lib/types';
import { useUIStore } from '@/store/uiStore';

interface NodeProps {
    post: Post;
}

export default function Node({ post }: NodeProps) {
    const meshRef = useRef<THREE.Mesh>(null);
    const { openDetail } = useUIStore();
    const [hovered, setHover] = useState(false);

    // Mapping emotional parameters to visuals
    const color = useMemo(() => {
        const hue = (1 - post.polarity) * 200;
        const saturation = post.emotion * 100;
        const lightness = 50 + (post.energy * 20);
        return new THREE.Color(`hsl(${hue}, ${saturation}%, ${lightness}%)`);
    }, [post.polarity, post.emotion, post.energy]);

    const size = post.depth * 2 + 0.5;

    useFrame((state) => {
        if (!meshRef.current) return;

        const t = state.clock.getElapsedTime();
        const jitter = post.chaos * 0.05;
        meshRef.current.position.y += Math.sin(t * post.energy + post.id.length) * jitter;
        meshRef.current.position.x += Math.cos(t * post.energy * 0.7 + post.id.length) * jitter;

        if (hovered) {
            meshRef.current.rotation.y += 0.01;
        }
    });

    const renderGeometry = () => {
        switch (post.type) {
            case 'text':
                return <sphereGeometry args={[size, 32, 32]} />;
            case 'image':
                return <boxGeometry args={[size * 1.5, size, 0.1]} />;
            case 'video':
                return <boxGeometry args={[size * 1.2, size * 1.2, size * 1.2]} />;
            case 'audio':
                return <sphereGeometry args={[size * 0.8, 32, 32]} />;
            case 'link':
                return <octahedronGeometry args={[size]} />;
            default:
                return <sphereGeometry args={[size, 16, 16]} />;
        }
    };

    return (
        <Float
            speed={post.energy * 5}
            rotationIntensity={post.chaos * 2}
            floatIntensity={post.energy * 2}
            position={post.position as [number, number, number]}
        >
            <mesh
                ref={meshRef}
                onClick={(e) => {
                    e.stopPropagation();
                    openDetail(post.id);
                }}
                onPointerOver={() => {
                    setHover(true);
                    if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
                }}
                onPointerOut={() => {
                    setHover(false);
                    if (typeof document !== 'undefined') document.body.style.cursor = 'auto';
                }}
            >
                {renderGeometry()}
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={post.energy * 2 + (hovered ? 2 : 0.5)}
                    transparent={post.abstraction > 0}
                    opacity={1 - post.abstraction * 0.7}
                    roughness={0.1}
                    metalness={0.8}
                />

                {hovered && (
                    <Html distanceFactor={15} position={[0, size + 0.5, 0]}>
                        <div className="bg-black/50 backdrop-blur-md px-2 py-1 rounded border border-white/10 pointer-events-none">
                            <p className="text-[8px] text-white/80 whitespace-nowrap uppercase tracking-tighter">
                                {post.type} node
                            </p>
                        </div>
                    </Html>
                )}
            </mesh>
        </Float>
    );
}
