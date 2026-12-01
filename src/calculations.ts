const TRINNSKATT_TABELL = [
    {
        innslagspunkt: 226100,
        sats: 0.017
    },
    {
        innslagspunkt: 318300,
        sats: 0.040
    },
    {
        innslagspunkt: 725050,
        sats: 0.137
    },
    {
        innslagspunkt: 980100,
        sats: 0.168
    },
    {
        innslagspunkt: 1467200,
        sats: 0.178
    },
];

const SATSER = {
    personfradrag: 114540,
    minstefradragSats: 0.46,
    minstefradragMaks: 95700,
    skattesatsAlminnelig: 0.22,
    trygdeavgiftSats: 0.076,
    trygdeavgiftNedreGrense: 99650,
    trygdeavgiftOpptrapping: 0.25
};

function calculateTotal(inntekt: number, fradrag: number) {
    const { personfradrag, minstefradragSats, minstefradragMaks, skattesatsAlminnelig, trygdeavgiftSats, trygdeavgiftNedreGrense, trygdeavgiftOpptrapping } = SATSER;

    const minstefradrag = Math.min(inntekt * minstefradragSats, minstefradragMaks);
    const alminneligInntekt = Math.max(0, inntekt - minstefradrag - fradrag);
    const skattegrunnlag = Math.max(0, alminneligInntekt - personfradrag);
    const skattAlminneligInntekt = skattegrunnlag * skattesatsAlminnelig;
    const trygdeavgift = inntekt <= trygdeavgiftNedreGrense 
        ? 0 
        : Math.min(
            inntekt * trygdeavgiftSats, 
            (inntekt - trygdeavgiftNedreGrense) * trygdeavgiftOpptrapping
        );

    let trinnskatt = 0;

    for (let i = 0; i < TRINNSKATT_TABELL.length; i++) {
        const ovreGrense = i < (TRINNSKATT_TABELL.length - 1) ? TRINNSKATT_TABELL[i + 1].innslagspunkt : Infinity;
        const delbelop = Math.max(0, Math.min(inntekt, ovreGrense) - TRINNSKATT_TABELL[i].innslagspunkt);
        trinnskatt += delbelop * TRINNSKATT_TABELL[i].sats;
    };

    const totalSkatt = skattAlminneligInntekt + trygdeavgift + trinnskatt;
    const effektivSkattesats = totalSkatt / inntekt;

    const calculated = { personfradrag, minstefradrag, alminneligInntekt, skattegrunnlag, skattAlminneligInntekt, trygdeavgift, trinnskatt, totalSkatt, effektivSkattesats, fradrag, inntekt };

    return calculated;
};

export default function calculateTax(inntekt: number, fradrag: number) {
    const result = calculateTotal(inntekt, fradrag);
    const plus = calculateTotal(inntekt + 100, fradrag);
    const marginal = (plus.totalSkatt - result.totalSkatt) / 100;

    return {...result, marginalSkattesats: marginal};
}

export type Calculated = ReturnType<typeof calculateTax>;