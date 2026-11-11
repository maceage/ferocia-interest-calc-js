const {calculate} = require("./interestCalculator");
const assert = require('assert');

it('matches the spec example', () => {
    assert.equal(
        calculate({ principal: 10000, annualRatePercent: 1.10, termYears: 3, frequency: 'monthly' }),
        10335.35 // compound — or 10330.00 if product owner confirms simple
    );
});

it('should calculate monthly interest', () => {
    assert.equal(
        calculate({ principal: 10000, annualRatePercent: 1.10, termYears: 1, frequency: 'monthly' }),
        10110.56
    );
});

it('should calculate quarterly interest', () => {
    assert.equal(
        calculate({ principal: 10000, annualRatePercent: 1.10, termYears: 1, frequency: 'quarterly' }),
        10110.45
    );
});

it('should calculate annual interest', () => {
    assert.equal(
        calculate({ principal: 10000, annualRatePercent: 1.10, termYears: 1, frequency: 'annually' }),
        10110.00
    );
});

it('should calculate interest at maturity', () => {
    assert.equal(
        calculate({ principal: 10000, annualRatePercent: 1.10, termYears: 1, frequency: 'atMaturity' }),
        10110.00
    );
});

it('should handle simple calculation', () => {
    assert.equal(
        calculate({ principal: 10000, annualRatePercent: 1.00, termYears: 1, frequency: 'annually' }),
        10100.00
    );
}); 