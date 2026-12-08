/**
 * Computes the integer square root of a non-negative number `x`, rounded down.
 */
const mySqrt = (x: number): number => {
  let i = 1;
  while (i * i <= x) {
    i++;
  }
  return i - 1;
};
