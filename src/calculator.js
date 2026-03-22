/**
 * Calculator module
 * Supported operations:
 * - add: addition
 * - subtract: subtraction
 * - multiply: multiplication
 * - divide: division (handles division-by-zero)
 */

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    // Division by zero is not allowed
    throw new Error('Division by zero');
  }
  return a / b;
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
};
