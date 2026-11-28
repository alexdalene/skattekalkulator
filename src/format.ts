import { pointError } from "./functions.js";

interface Layout {
    key: string,
    label: string,
    amount?: number | string,
    type: Intl.NumberFormatOptions["style"]
    group: 1 | 2 | 3 | 4
    order: number,
    action?: "deduct" | "sum"
    output?: string,
}

let layout: Layout[] = [
        {
            key: "personfradrag",
            label: "Personfradrag",
            type: "currency",
            group: 2,
            order: 0,
            action: "deduct"
        },
        {
            key: "minstefradrag",
            label: "Minstefradrag",
            type: "currency",
            group: 1,
            order: 1,
            action: "deduct"
        },
        {
            key: "fradrag",
            label: "Andre fradrag",
            type: "currency",
            group: 1,
            order: 2,
            action: "deduct"
        },
        {
            key: "alminneligInntekt",
            label: "Alminnelig inntekt",
            type: "currency",
            group: 1,
            order: 3,
            action: "sum"
        },
        {
            key: "skattAlminneligInntekt",
            label: "Skatt på alminnelig inntekt (22 %)",
            type: "currency",
            group: 3,
            order: 0
        },
        {
            key: "skattegrunnlag",
            label: "Skattegrunnlag",
            type: "currency",
            group: 2,
            order: 1,
            action: "sum"
        },
        {
            key: "trygdeavgift",
            label: "Trygdeavgift",
            type: "currency",
            group: 3,
            order: 2
        },
        {
            key: "trinnskatt",
            label: "Trinnskatt",
            type: "currency",
            group: 3,
            order: 1
        },
        {
            key: "totalSkatt",
            label: "Total skatt",
            type: "currency",
            group: 4,
            order: 0
        },
        {
            key: "effektivSkattesats",
            label: "Effektiv skattesats",
            type: "percent",
            group: 4,
            order: 1
        },
        {
            key: "marginalSkattesats",
            label: "Marginal skattesats",
            type: "percent",
            group: 4,
            order: 2
        },
        {
            key: "bruttoInntekt",
            label: "Bruttoinntekt",
            type: "currency",
            group: 1,
            order: 0
        }
    ];

export default function formatNumbers(data: {[x: string]: number}) {
    let format = (value: Layout) => Intl.NumberFormat("nb-NO", { style: value.type, currency: "NOK", minimumFractionDigits: 2 }).format(Number(value.amount));

    layout.forEach((value) => {
        value.amount = data[value.key];
        value.amount = format(value);
        let gap = "";

        if (value?.action === "deduct") {
            gap = "".padEnd(50 - value.amount.length - value.label.length - 2);
            value.output = "- " + value.label + gap + value.amount;
        } else if (value?.action === "sum") {
            gap = "".padEnd(50 - value.amount.length - value.label.length - 2);
            value.output = "= " + value.label + gap + value.amount;
        } else {
            gap = "".padEnd(50 - value.amount.length - value.label.length);
            value.output = value.label + gap + value.amount;
        }
    });

    const GROUP_1 = layout.filter((a) => a.group === 1);
    const GROUP_2 = layout.filter((a) => a.group === 2);
    const GROUP_3 = layout.filter((a) => a.group === 3);
    const GROUP_4 = layout.filter((a) => a.group === 4);

    const GROUPS = [GROUP_1, GROUP_2, GROUP_3, GROUP_4];

    let table: string[] = [];

    GROUPS.forEach((group, i) => {
        group.sort((a, b) => a.order - b.order);
        group.forEach((g) => {
            if (!g.output) pointError(`Gruppe ${g.key} mangler output felt`, g.key);
            table.push(g.output)
        });

        if (i === 2) {
            let divider = "-".repeat(50);
            table.push(divider);
        } else {
            table.push("");
        }
    });

    return table;
};