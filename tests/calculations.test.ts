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
                personfradrag: expect.closeTo(114540),
                minstefradrag: expect.closeTo(95700),
                alminneligInntekt: expect.closeTo(374300),
                skattegrunnlag: expect.closeTo(259760),
                skattAlminneligInntekt: expect.closeTo(57147.2),
                trygdeavgift: expect.closeTo(38000),
                trinnskatt: expect.closeTo(8835.4),
                totalSkatt: expect.closeTo(103982.60),
                effektivSkattesats: expect.closeTo(0.208),
                fradrag: expect.closeTo(30000),
                inntekt: expect.closeTo(500000),
                marginalSkattesats: expect.closeTo(0.336)
            });
       }); 
    });
});