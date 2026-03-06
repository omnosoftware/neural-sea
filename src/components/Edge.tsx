'use client';

import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Edge as EdgeType, Post } from '@/lib/types';

interface EdgeProps {
    edge: EdgeType;
    posts: Post[];
}

export default function Edge({ edge, posts }: EdgeProps) {
    const postA = posts.find(p => p.id === edge.post_a);
    const postB = posts.find(p => p.id === edge.post_b);

    if (!postA || !postB || !postA.position || !postB.position) return null;

    const points = useMemo(() => [
        new THREE.Vector3(...postA.position),
        new THREE.Vector3(...postB.position)
    ], [postA.position, postB.position]);

    const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

    return (
        <line geometry={geometry}>
            <lineBasicMaterial
                color="#44aaff"
                transparent
                opacity={edge.weight * 0.2}
                linewidth={1}
            />
        </line>
    );
}
