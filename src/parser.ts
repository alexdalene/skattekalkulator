interface AllowedFlag {
    name: string;
    required: boolean;
    type: "income" | "deduction";
};

// Store the flags in a data structure for better control
const allowedFlags: AllowedFlag[] = [
    {
        name: '--inntekt',
        required: true,
        type: "income"
    },
    {
        name: '--renter',
        required: false,
        type: "deduction"
    },
    {
        name: '--reisefradrag',
        required: false,
        type: "deduction"
    },
];

const requiredFlags = allowedFlags.filter((flag) => flag.required);

// Point to a specific word in a string
function pointError(msg: string, word: string): never {
    const IDX = msg.lastIndexOf(word);

    let point = "^".repeat(word.length);
        
    let paddedText = point.padStart(IDX + word.length, " ");

    throw new Error((msg + "\n") + paddedText);
};

export default function parseArgs(args: string[]) {
    const CLI_ARGUMENTS = args;
    const N = CLI_ARGUMENTS.length;

    // Make the error message dynamic
    let errorMsg: string;
    let result: string[] = [];

    allowedFlags.forEach((f) => {
        if (requiredFlags.includes(f)) {
            result.push("Bruk: " + f.name);
            result.push(" <beløp> ")
        } else {
            result.push("[" + f.name);
            result.push(" <beløp>] ")
        }
    });

    errorMsg = result.join("");

    // Could use filter to find ALL flags that are missing, but opted not to
    const missingFlag = requiredFlags.find((flag) => !CLI_ARGUMENTS.includes(flag.name));

    if (missingFlag) {
        pointError(`Mangler flagg: ${missingFlag.name}`, missingFlag.name);
    };

    interface StructuredInput {
        flag: string;
        value: number;
        type: AllowedFlag["type"];
    } 

    let structuredInputs: StructuredInput[] = [];

    for (let i = 0; i < N; i++) {
        if (CLI_ARGUMENTS[i].startsWith("--") && CLI_ARGUMENTS[i + 1]) {
            const foundFlag = allowedFlags.find((f) => f.name === CLI_ARGUMENTS[i]);

            if (foundFlag) {
                let obj = {
                    flag: foundFlag.name.slice(2),
                    value: Number(CLI_ARGUMENTS[i + 1]),
                    type: foundFlag.type
                };
        
                if (Number.isNaN(obj.value) || obj.value <= 0) {
                    pointError(`Kun tall og verdier høyere enn 0 er tillat: --${obj.flag} ${CLI_ARGUMENTS[i + 1]}`, CLI_ARGUMENTS[i + 1]);
                }

                structuredInputs.push(obj);
            } else {
                pointError(`Ukjent argument: ${CLI_ARGUMENTS[i]}`, CLI_ARGUMENTS[i]);
            }
        } else {
            throw new Error(errorMsg);
        }

        if (CLI_ARGUMENTS.includes(CLI_ARGUMENTS[i], i + 1)) {
            pointError(`Duplikat flagg: ${CLI_ARGUMENTS[i]}`, CLI_ARGUMENTS[i]);
        }

        i++;
    };

    let inntekt = 0;
    let fradrag = 0;

    structuredInputs.forEach((input) => {
        if (input.type === "income") inntekt += input.value;
        else fradrag += input.value;
    });

    return { inntekt, fradrag };
};