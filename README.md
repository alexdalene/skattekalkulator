[![CI](https://github.com/alexdalene/skattekalkulator/actions/workflows/ci.yml/badge.svg)](https://github.com/alexdalene/skattekalkulator/actions/workflows/ci.yml)

# Skattekalkulator

A CLI program written in TypeScript that gives you an overview of your Norwegian income tax, based on income and any deductions.

> The program itself uses Norwegian words as flags (i.e --inntekt) and for error messages

```console
$ npm run start -- --inntekt 900000 --renter 40000 --reisefradrag 3000
Bruttoinntekt                        900 000,00 kr
- Minstefradrag                       95 700,00 kr
- Andre fradrag                       43 000,00 kr
= Alminnelig inntekt                 761 300,00 kr

- Personfradrag                      114 540,00 kr
= Skattegrunnlag                     646 760,00 kr

Skatt på alminnelig inntekt (22 %)   142 287,20 kr
Trinnskatt                            41 805,55 kr
Trygdeavgift                          68 400,00 kr
--------------------------------------------------
Total skatt                          252 492,75 kr
Effektiv skattesats                        28,05 %
Marginal skattesats                        43,30 %
```

## Table of Contents

- [Features](#features)
- [Technology](#technology)
- [Usage](#usage)
- [Examples](#error-handling-examples)

## Features

By passing arguments when running the program from the CLI, such as `--inntekt <amount>`, you will get back an overview of the most important tax calculations: tax on ordinary income (*alminnelig inntekt*), bracket tax (*trinnskatt*) and national insurance contribution (*trygdeavgift*). The standard deduction (*minstefradrag*) and personal allowance (*personfradrag*) are calculated automatically and deducted to arrive at ordinary income. You will easily see your total tax and your effective tax rate.

> The calculations do not include pensions, business income or the Finnmark deduction, and apply to a single income year only

## Technology

- **Node.js** for the runtime
- **TypeScript** for the implementation
- **Vitest** for unit tests

## Usage

### Prerequisites

- [Node.js](https://nodejs.org/en) (version in `.nvmrc`)
- [Git](https://git-scm.com/)

---

### Steps

1. If you use `npm`

```sh
git clone https://github.com/alexdalene/skattekalkulator.git
cd skattekalkulator/
npm install
npm run build
```

```sh
npm run start -- --inntekt <amount> [--renter <amount>] [--reisefradrag <amount>]
```

2. If you use `docker`

```sh
git clone https://github.com/alexdalene/skattekalkulator.git
cd skattekalkulator/
docker build -t skattekalkulator .
```

```sh
docker run --rm skattekalkulator --inntekt <amount> [--renter <amount>] [--reisefradrag <amount>]
```

## Error handling examples

Case 1: Unknown argument

```sh
$ npm run start -- --inntekt 100000 --renterrr 50000
Ukjent argument: --renterrr
                 ^^^^^^^^^^
```

Case 2: Missing a required flag

```sh
$ npm run start -- --renter 50000
Mangler flagg: --inntekt
               ^^^^^^^^^
```

Case 3: Invalid structure (missing value)

```sh
$ npm run start -- --inntekt
Bruk: --inntekt <beløp> [--renter <beløp>] [--reisefradrag <beløp>]
```