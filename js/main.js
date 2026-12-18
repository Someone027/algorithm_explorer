
import { generateDataset } from "./dataset-generator.js";

const Observatory = {
    name: "Algorithm Observatory",
    version: "0.2.0",

    initialize() {
        console.log(`${this.name} initialized.`);

        const randomData = generateDataset(20, "random");
        const sortedData = generateDataset(20, "sorted");
        const reverseData = generateDataset(20, "reverse");
        const nearlySortedData = generateDataset(20, "nearly-sorted");

        console.log("Random:", randomData);
        console.log("Sorted:", sortedData);
        console.log("Reverse:", reverseData);
        console.log("Nearly sorted:", nearlySortedData);
    }
};

Observatory.initialize();