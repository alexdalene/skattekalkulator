import parseArgs from "./parser.js";
import calculateTax from "./calculations.js";
import formatNumbers from "./format.js";

try {
    const alteredArr = process.argv.toSpliced(0, 2);
    const { inntekt, fradrag } = parseArgs(alteredArr);
    const calculatedTaxes = calculateTax(inntekt, fradrag);
    const table = formatNumbers(calculatedTaxes);
    
    table.forEach((t) => console.log(t));
} catch (e) {
    if (e instanceof Error) {
        console.error(e.message);
    } else {
        console.error(e);
    }
    
    process.exit(1);
};