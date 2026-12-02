const isProperFraction = require("./2-is-proper-fraction");

test("should return true for a proper fraction", () => {
  expect(isProperFraction(2, 3)).toEqual(true);
});

// Case 2: Identify Improper Fractions:
test("should return false for a improper fraction", () => {
  expect(isProperFraction(5, 2)).toEqual(false);
});

// Case 3: Identify Negative Fractions:
test("should return true for a negative fraction", () => {
  expect(isProperFraction(-4, 7)).toEqual(true);
});

// Case 4: Identify improper Negative Fractions:
test("should return false for a improper negative fraction", () => {
  expect(isProperFraction(-8, 7)).toEqual(false);
});

// Case 5: Identify Equal Numerator and Denominator:
test("should return false for a equal fraction", () => {
  expect(isProperFraction(3, 3)).toEqual(false);
});
