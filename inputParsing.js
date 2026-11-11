const PERIODS_PER_YEAR = require('./interestCalculator').PERIODS_PER_YEAR;

class ParseError extends Error {
    constructor(field, message) {
        super(`${field}: ${message}`);
        this.field = field;
    }
}

// Strip decoration people actually type: "$10,000", " 1,025.50 ", "$500 "
function stripMoneyDecoration(raw) {
    return String(raw).trim().replace(/[$,\s]/g, '');
}

function parseAmount(raw) {
    const cleaned = stripMoneyDecoration(raw);

    if (cleaned === '')            throw new ParseError('amount', 'please enter an amount');
    if (!/^\d+(\.\d{1,2})?$/.test(cleaned))
        throw new ParseError('amount', 'must be a positive number with at most 2 decimal places, e.g. $10,000');

    const value = parseFloat(cleaned);
    if (!(value > 0))            throw new ParseError('amount', 'must be greater than zero');

    return value;
}

function parseRate(raw) {
    const cleaned = String(raw).trim().replace(/%/g, '');

    if (cleaned === '') throw new ParseError('rate', 'please enter a rate');
    if (!/^\d+(\.\d{1,4})?$/.test(cleaned))
        throw new ParseError('rate', 'must be a positive percentage, e.g. 1.10 or 4.25%');

    const value = parseFloat(cleaned);
    if (!(value >= 0))   throw new ParseError('rate', 'cannot be negative');
    if (value > 100)     throw new ParseError('rate', 'seems too high — please confirm you meant percent, not decimal');

    return value;
}

function parseTerm(raw) {
    const cleaned = String(raw).trim();

    if (cleaned === '') throw new ParseError('term', 'please enter a term in years');
    if (!/^\d+(\.5)?$/.test(cleaned))
        throw new ParseError('term', 'must be a positive number of years, e.g. 3 or 2.5');

    const value = parseFloat(cleaned);
    if (!(value > 0)) throw new ParseError('term', 'must be greater than zero');

    return value;
}

function parseFrequency(raw) {
    const cleaned = String(raw).trim().toLowerCase().replace(/[\s_-]+/g, '');
    const canonical = { annually: 'annually', quarterly: 'quarterly', monthly: 'monthly', atmaturity: 'atMaturity' }[cleaned];

    if (!canonical)
        throw new ParseError('frequency',
            `must be one of: ${[...Object.keys(PERIODS_PER_YEAR), 'at maturity'].join(', ')}`);

    return canonical;
}

module.exports = { ParseError, parseAmount, parseRate, parseTerm, parseFrequency };