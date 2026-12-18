
export function createMetrics() {
    return {
        comparisons: 0,
        swaps: 0,
        writes: 0,
        executionTime: 0
    };
}

export function recordComparison(metrics) {
    metrics.comparisons++;
}

export function recordSwap(metrics) {
    metrics.swaps++;
    metrics.writes += 2;
}

export function recordWrite(metrics) {
    metrics.writes++;
}

export function measureExecution(callback) {
    const start = performance.now();

    const result = callback();

    const end = performance.now();

    return {
        result,
        executionTime: end - start
    };
}