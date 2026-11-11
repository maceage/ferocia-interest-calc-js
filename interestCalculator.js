const PERIODS_PER_YEAR = Object.freeze({
    annually:  1,
    quarterly: 4,
    monthly:   12,
});

class ValidationError extends Error {
    constructor(fields) {
        super(`Invalid input: ${fields.join(', ')}`);
        this.fields = fields; // caller can re-prompt per field
    }
}

function calculate({ principal, annualRatePercent, termYears, frequency }) {
    const fields = [];

    if (!(principal > 0))           fields.push('principal must be a positive amount');
    if (!(annualRatePercent >= 0))  fields.push('annualRatePercent must be zero or more');
    if (!(termYears > 0))           fields.push('termYears must be a positive number');
    if (!Object.hasOwn(PERIODS_PER_YEAR, frequency) && frequency !== 'atMaturity')
        fields.push(`frequency must be one of: ${[...Object.keys(PERIODS_PER_YEAR), 'atMaturity'].join(', ')}`);

    if (fields.length > 0) throw new ValidationError(fields);

    if (frequency === 'atMaturity') {
        // NOTE: simple interest — matches spec example ($10,000 @ 1.10% / 3yr = $10,330),
        // but awaiting product-owner confirmation given the reinvestment footnote.
        return roundToCents(principal + principal * annualRatePercent / 100 * termYears);
    }

    const n       = PERIODS_PER_YEAR[frequency];
    const i       = annualRatePercent / 100 / n;
    const periods = n * termYears;

    return roundToCents(principal * Math.pow(1 + i, periods));
}

function roundToCents(amount) {
    return Math.round(amount * 100) / 100;  // TODO: move to integer cents / money lib
}

module.exports = { calculate, ValidationError, PERIODS_PER_YEAR };