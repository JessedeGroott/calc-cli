const { add, subtract, multiply, divide } = require('../calculator');

/**
 * Unit tests for calculator operations
 * Covers: addition, subtraction, multiplication, division
 * Includes edge cases such as division by zero and floating point values
 */

describe('calculator', () => {
  test('adds two integers', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('adds floating point numbers', () => {
    expect(add(1.5, 2.25)).toBeCloseTo(3.75);
  });

  test('subtracts numbers', () => {
    expect(subtract(5, 2)).toBe(3);
  });

  test('subtracts negative numbers', () => {
    expect(subtract(-1, -1)).toBe(0);
  });

  test('multiplies numbers', () => {
    expect(multiply(3, 4)).toBe(12);
  });

  test('multiplies by zero', () => {
    expect(multiply(5, 0)).toBe(0);
  });

  test('divides numbers', () => {
    expect(divide(10, 2)).toBe(5);
  });

  test('divides to produce floating point result', () => {
    expect(divide(7, 2)).toBeCloseTo(3.5);
  });

  test('division by zero should throw', () => {
    expect(() => divide(1, 0)).toThrow('Division by zero');
  });

  test('handles negative division', () => {
    expect(divide(-6, 3)).toBe(-2);
  });
});
