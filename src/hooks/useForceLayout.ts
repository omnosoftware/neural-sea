'use client';

import { useFrame } from '@react-three/fiber';
import { useGraphStore } from '@/store/graphStore';
import { calculateAttraction, calculateRepulsion } from '@/lib/vectorMath';
import * as THREE from 'three';

export const useForceLayout = () => {
    const { posts, setPosts, edges } = useGraphStore();

    useFrame((state, delta) => {
        if (posts.length === 0) return;

        const damping = 0.95;
        const attractionFactor = 0.05;
        const repulsionK = 200;
        const gravity = 0.01;

        const newPosts = posts.map((post) => {
            let forceX = 0;
            let forceY = 0;
            let forceZ = 0;

            const pos = post.position || [0, 0, 0];
            const vel = post.velocity || [0, 0, 0];

            // 1. Repulsion from all other nodes
            posts.forEach((other) => {
                if (post.id === other.id) return;
                const otherPos = other.position || [0, 0, 0];
                const dx = pos[0] - otherPos[0];
                const dy = pos[1] - otherPos[1];
                const dz = pos[2] - otherPos[2];
                const distSq = dx * dx + dy * dy + dz * dz + 0.1;
                const dist = Math.sqrt(distSq);

                const force = repulsionK / distSq;
                forceX += (dx / dist) * force;
                forceY += (dy / dist) * force;
                forceZ += (dz / dist) * force;
            });

            // 2. Attraction between connected nodes
            edges.forEach((edge) => {
                let otherId = null;
                if (edge.post_a === post.id) otherId = edge.post_b;
                if (edge.post_b === post.id) otherId = edge.post_a;
                if (!otherId) return;

                const other = posts.find(p => p.id === otherId);
                if (!other) return;

                const otherPos = other.position || [0, 0, 0];
                const dx = otherPos[0] - pos[0];
                const dy = otherPos[1] - pos[1];
                const dz = otherPos[2] - pos[2];
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz + 0.1);

                const force = dist * edge.weight * attractionFactor;
                forceX += (dx / dist) * force;
                forceY += (dy / dist) * force;
                forceZ += (dz / dist) * force;
            });

            // 3. Central Gravity (keep them from flying away)
            forceX -= pos[0] * gravity;
            forceY -= pos[1] * gravity;
            forceZ -= pos[2] * gravity;

            // Update velocity and position
            const newVel: [number, number, number] = [
                (vel[0] + forceX * delta) * damping,
                (vel[1] + forceY * delta) * damping,
                (vel[2] + forceZ * delta) * damping,
            ];

            const newPos: [number, number, number] = [
                pos[0] + newVel[0],
                pos[1] + newVel[1],
                pos[2] + newVel[2],
            ];

            return { ...post, position: newPos, velocity: newVel };
        });

        setPosts(newPosts);
    });
};
