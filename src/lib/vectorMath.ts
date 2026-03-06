export const dotProduct = (a: number[], b: number[]): number => {
    return a.reduce((sum, val, i) => sum + val * b[i], 0);
};

export const magnitude = (a: number[]): number => {
    return Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
};

export const cosineSimilarity = (a: number[], b: number[]): number => {
    const magA = magnitude(a);
    const magB = magnitude(b);
    if (magA === 0 || magB === 0) return 0;
    return dotProduct(a, b) / (magA * magB);
};

// Force-directed layout helpers
export const calculateAttraction = (dist: number, similarity: number, factor: number = 0.1) => {
    return dist * similarity * factor;
};

export const calculateRepulsion = (dist: number, k: number = 100) => {
    return k / (dist * dist + 0.1);
};
