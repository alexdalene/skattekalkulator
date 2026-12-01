import type { Calculated } from "./calculations.js"

interface Layout {
    key: keyof Calculated,
    label: string,
    type: Intl.NumberFormatOptions["style"]
    group: 1 | 2 | 3 | 4
    order: number,
    action?: "deduct" | "sum"
};

const layout: Layout[] = [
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
            key: "inntekt",
            label: "Bruttoinntekt",
            type: "currency",
            group: 1,
            order: 0
        }
    ];

export default function formatNumbers(data: Calculated) {
    const MIN_GAP = 5;
    const lastGroup = Math.max(...layout.map((l) => l.group));

    let format = (style: Layout["type"], amount: number) => Intl.NumberFormat("nb-NO", { style, currency: "NOK", minimumFractionDigits: 2 }).format(amount);
    
    function getPrefix(l: Layout) {
        if (l.action === "deduct") return "- ";
        else if (l.action === "sum") return "= ";
        else return "";
    };
    
    const rows = layout.map((l) => ({
        ...l,
        prefix: getPrefix(l),
        amount: format(l.type, data[l.key]),
    }));

    const tableWidth =
        Math.max(...rows.map((r) => r.prefix.length + r.label.length + r.amount.length)) + MIN_GAP;

    const fullLayout = rows.map((r) => {
        const left = r.prefix + r.label;
        const output = left.padEnd(tableWidth - r.amount.length) + r.amount;
        return { ...r, output };
    });

    let table: string[] = [];

    function sortLayout(a: Layout, b: Layout): number {
        if (a.group < b.group) {
            return -1;
        } else if (a.group > b.group) {
            return 1;
        } else {
            if (a.order < b.order) {
                return -1;
            } else if (a.order > b.order) {
                return 1;
            }
        }
        
        return 0;
    };

    const sortedLayout = fullLayout.toSorted(sortLayout);

    for (let i = 0; i < sortedLayout.length; i++) {
        if (i > 0 && sortedLayout[i].group !== sortedLayout[i - 1].group) {
            if (sortedLayout[i].group === lastGroup) {
                table.push("-".repeat(tableWidth)); // pushing the divider before the last group on purpose
            } else {
                table.push("");
            };
        };
        
        table.push(sortedLayout[i].output);
    };

    return table;
};