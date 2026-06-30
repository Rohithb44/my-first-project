const { add, subtract, multiply, divide, power } = require('./app.js');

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

// Test power
if (power(2, 10) === 1024) {
  console.log("✓ power(2, 10) = 1024");
} else {
  console.log("✗ power test failed");
}

if (power(3, 3) === 27) {
  console.log("✓ power(3, 3) = 27");
} else {
  console.log("✗ power test failed");
}

if (power(5, 0) === 1) {
  console.log("✓ power(5, 0) = 1");
} else {
  console.log("✗ power test failed");
}

// Validation tests
try { add("a", 1); console.log("✗ add validation failed"); }
catch (e) { console.log(e instanceof TypeError ? "✓ add throws TypeError for non-number" : "✗ add threw wrong error"); }

try { subtract(null, 1); console.log("✗ subtract validation failed"); }
catch (e) { console.log(e instanceof TypeError ? "✓ subtract throws TypeError for non-number" : "✗ subtract threw wrong error"); }

try { multiply(undefined, 2); console.log("✗ multiply validation failed"); }
catch (e) { console.log(e instanceof TypeError ? "✓ multiply throws TypeError for non-number" : "✗ multiply threw wrong error"); }

try { divide("x", 2); console.log("✗ divide validation failed"); }
catch (e) { console.log(e instanceof TypeError ? "✓ divide throws TypeError for non-number" : "✗ divide threw wrong error"); }

try { power(2, "y"); console.log("✗ power validation failed"); }
catch (e) { console.log(e instanceof TypeError ? "✓ power throws TypeError for non-number" : "✗ power threw wrong error"); }
