function validateNumbers(...args) {
  args.forEach((arg, i) => {
    if (typeof arg !== 'number' || isNaN(arg)) {
      throw new TypeError(`Argument ${i + 1} must be a number, got ${typeof arg}`);
    }
  });
}

function add(a, b) {
  validateNumbers(a, b);
  return a + b;
}

function subtract(a, b) {
  validateNumbers(a, b);
  return a - b;
}

function multiply(a, b) {
  validateNumbers(a, b);
  return a * b;
}

function divide(a, b) {
  validateNumbers(a, b);
  if (b === 0) {
    return "Cannot divide by zero";
  }
  return a / b;
}

function power(x, y) {
  validateNumbers(x, y);
  return Math.pow(x, y);
}

// Test the functions
console.log("5 + 3 =", add(5, 3));
console.log("10 - 4 =", subtract(10, 4));
console.log("6 * 7 =", multiply(6, 7));
console.log("20 / 4 =", divide(20, 4));
console.log("2 ^ 10 =", power(2, 10));

module.exports = { add, subtract, multiply, divide, power };
