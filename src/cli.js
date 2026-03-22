#!/usr/bin/env node
/**
 * CLI wrapper for the calculator module.
 * Supports the following operations (see src/calculator.js):
 * - add
 * - subtract
 * - multiply
 * - divide
 *
 * Usage:
 *   node src/cli.js <operation> <num1> <num2>
 * Examples:
 *   node src/cli.js add 2 3       # -> 5
 *   node src/cli.js divide 10 2   # -> 5
 */

const { add, subtract, multiply, divide } = require('./calculator');

function printHelp() {
  console.log(`Usage: node src/cli.js <operation> <num1> <num2>\n\nOperations:\n  add       Add two numbers\n  subtract  Subtract second number from first\n  multiply  Multiply two numbers\n  divide    Divide first number by second\n\nExamples:\n  node src/cli.js add 2 3\n  node src/cli.js multiply 3 4\n`);
}

const args = process.argv.slice(2);

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  printHelp();
  process.exit(args.length === 0 ? 1 : 0);
}

const [operation, aStr, bStr] = args;

if (!operation || aStr === undefined || bStr === undefined) {
  console.error('Error: operation and two numeric operands are required.');
  printHelp();
  process.exit(1);
}

const a = Number(aStr);
const b = Number(bStr);

if (Number.isNaN(a) || Number.isNaN(b)) {
  console.error('Error: operands must be valid numbers.');
  process.exit(2);
}

try {
  let result;
  switch (operation) {
    case 'add':
      result = add(a, b);
      break;
    case 'subtract':
      result = subtract(a, b);
      break;
    case 'multiply':
      result = multiply(a, b);
      break;
    case 'divide':
      result = divide(a, b);
      break;
    default:
      console.error(`Unknown operation: ${operation}`);
      printHelp();
      process.exit(3);
  }

  // Print result and exit 0 on success
  console.log(result);
  process.exit(0);
} catch (err) {
  console.error('Error:', err.message);
  process.exit(4);
}
