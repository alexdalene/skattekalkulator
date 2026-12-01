import { expect, test, describe } from "vitest";
import calculateTax from "../src/calculations.js";

describe("calculateTax", () => {
    describe("returns correct 'marginal' value when", () => {
        test("inntekt is below every limit", () => {
            expect(calculateTax(50000, 0)).toMatchObject({ marginalSkattesats: 0 });
        });

        test("inntekt is in phase-in zone for trygdeavgift", () => {
            expect(calculateTax(120000, 0)).toMatchObject({ marginalSkattesats: 0.25 });
        });

        test("inntekt and deduction is provided", () => {
            expect(calculateTax(300000, 200000)).toMatchObject({ marginalSkattesats: expect.closeTo(0.093) });
        });

        test("inntekt is provided", () => {
            expect(calculateTax(500000, 0)).toMatchObject({ marginalSkattesats: expect.closeTo(0.3360) });
        });
    });

    describe("returns correct object when", () => {
       test("inntekt (500000) and fradrag (30000)", () => {
            const result = calculateTax(500000, 30000);

            expect(result).toEqual({
                personfradrag: 114540,
                minstefradrag: 95700,
                alminneligInntekt: 374300,
                skattegrunnlag: 259760,
                skattAlminneligInntekt: 57147.2,
                trygdeavgift: 38000,
                trinnskatt: 8835.4,
                totalSkatt: 103982.59999999999,
                effektivSkattesats: 0.2079652,
                fradrag: 30000,
                inntekt: 500000,
                marginalSkattesats: 0.3359999999999127
            });
       }); 
    });
});