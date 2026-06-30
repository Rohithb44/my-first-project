const { add, subtract, multiply, divide } = require('./app.js');

console.log("Testing calculator functions...");

// Test add
if (add(5, 3) === 8) {
  console.log("✓ add(5, 3) = 8");
} else {
  console.log("✗ add test failed");
}

// Test subtract
if (subtract(10, 4) === 6) {
  console.log("✓ subtract(10, 4) = 6");
} else {
  console.log("✗ subtract test failed");
}

// Test multiply
if (multiply(6, 7) === 42) {
  console.log("✓ multiply(6, 7) = 42");
} else {
  console.log("✗ multiply test failed");
}

// Test divide
if (divide(20, 4) === 5) {
  console.log("✓ divide(20, 4) = 5");
} else {
  console.log("✗ divide test failed");
}
