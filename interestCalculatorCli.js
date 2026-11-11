const readline = require('node:readline/promises');
const { calculate, ValidationError } = require('./interestCalculator');
const { ParseError, parseAmount, parseRate, parseTerm, parseFrequency } = require('./inputParsing');

const QUESTIONS = [
    { key: 'principal',         ask: 'Initial deposit amount ($10,000): ',  parse: parseAmount },
    { key: 'annualRatePercent', ask: 'Annual interest rate (1.10): ',       parse: parseRate },
    { key: 'termYears',         ask: 'Investment term in years (3): ',      parse: parseTerm },
    { key: 'frequency',         ask: 'Interest frequency (quarterly): ',    parse: parseFrequency },
];

async function promptAll(rl) {
    const answers = {};

    for (const q of QUESTIONS) {
        answers[q.key] = await promptField(rl, q);
    }
    
    return answers;
}

async function promptField(rl, question, attempt = 0) {
    const raw = await rl.question(question.ask);
    try {
        return question.parse(raw);
    } catch (err) {
        if (err instanceof ParseError) {
            console.log(`  ✗ ${err.message}`);   // e.g. "amount: must be a positive number…"
            return promptField(rl, question, attempt + 1);
        }
        throw err;
    }
}

function formatMoney(amount) {
    return new Intl.NumberFormat('en-AU', {
        style: 'currency',
        currency: 'AUD',
    }).format(amount);
}

async function main() {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    try {
        console.log('Simple Investment Calculator\n');

        const answers = await promptAll(rl);

        try {
            const finalBalance = calculate(answers);
            console.log(`\nFinal balance: ${formatMoney(finalBalance)}`);
        } catch (err) {
            if (err instanceof ValidationError) {
                console.error(`✗ ${err.message}`);
                process.exitCode = 1;
                return;
            }
            throw err;
        }
    } finally {
        rl.close();
    }
}

if (require.main === module) {
    main().catch((err) => {
        console.error('Something went wrong:', err.message);
        process.exitCode = 1;
    });
}