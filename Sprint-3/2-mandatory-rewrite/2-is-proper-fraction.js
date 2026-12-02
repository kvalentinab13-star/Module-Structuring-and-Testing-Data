// add your completed function from key-implement here
function isProperFraction(numerator, denominator) {
  if (Math.abs(numerator) < denominator) return true;
  if (Math.abs(numerator) >= denominator) return false;
}

module.exports = isProperFraction;
