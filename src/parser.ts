interface AllowedFlag {
    name: string;
    required: boolean;
    type: "income" | "deduction";
};

// Store the flags in a data structure for better control
const ALLOWED_FLAGS: AllowedFlag[] = [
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

const requiredFlags = ALLOWED_FLAGS.filter((flag) => flag.required);

// Point to a specific word in a string
function pointError(msg: string, word: string): never {
    const IDX = msg.lastIndexOf(word);

    let point = "^".repeat(word.length);
        
    const paddedText = point.padStart(IDX + word.length, " ");

    throw new Error((msg + "\n") + paddedText);
};

export default function parseArgs(args: string[]) {
    const cliArguments = args;

    // Make the error message dynamic
    let errorMsg: string;
    let result: string[] = [];

    ALLOWED_FLAGS.forEach((f) => {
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
    const missingFlag = requiredFlags.find((flag) => !cliArguments.includes(flag.name));

    if (missingFlag) {
        pointError(`Mangler flagg: ${missingFlag.name}`, missingFlag.name);
    };

    let structuredInputs: { flag: string, value: number, type: AllowedFlag["type"] }[] = [];

    for (let i = 0; i < cliArguments.length; i++) {
        if (cliArguments[i].startsWith("--") && cliArguments[i + 1]) {
            const foundFlag = ALLOWED_FLAGS.find((f) => f.name === cliArguments[i]);

            if (foundFlag) {
                const obj = {
                    flag: foundFlag.name.slice(2),
                    value: Number(cliArguments[i + 1]),
                    type: foundFlag.type
                };
        
                if (Number.isNaN(obj.value) || obj.value <= 0) {
                    pointError(`Kun tall og verdier høyere enn 0 er tillat: --${obj.flag} ${cliArguments[i + 1]}`, cliArguments[i + 1]);
                }

                structuredInputs.push(obj);
            } else {
                pointError(`Ukjent argument: ${cliArguments[i]}`, cliArguments[i]);
            }
        } else {
            throw new Error(errorMsg);
        }

        if (cliArguments.includes(cliArguments[i], i + 1)) {
            pointError(`Duplikat flagg: ${cliArguments[i]}`, cliArguments[i]);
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