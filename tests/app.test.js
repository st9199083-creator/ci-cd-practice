const assert = require('assert');
const sum = require('../src/index');

describe('Sum function', () => {
    it('should add two numbers', () => {
        assert.strictEqual(sum(2, 3), 5);
    });
});
