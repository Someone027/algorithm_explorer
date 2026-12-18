
export function generateDataset(size, distribution = "random") {
    if (!Number.isInteger(size) || size < 1 || size > 10000) {
        throw new Error("Dataset size must be an integer between 1 and 10,000.");
    }

    const data = Array.from(
        { length: size },
        () => Math.floor(Math.random() * 1000) + 1
    );

    switch (distribution) {

        case "random":
            break;

        case "sorted":
            data.sort((a, b) => a - b);
            break;

        case "reverse":
            data.sort((a, b) => b - a);
            break;

        case "nearly-sorted":
            data.sort((a, b) => a - b);

            const swaps = Math.max(1, Math.floor(size * 0.05));

            for (let i = 0; i < swaps; i++) {
                const first = Math.floor(Math.random() * size);
                const second = Math.floor(Math.random() * size);

                [data[first], data[second]] =
                    [data[second], data[first]];
            }
            break;

        default:
            throw new Error("Unknown dataset distribution.");
    }

    return data;
}