/**
 * Calculates the number of distinct ways to climb a staircase of `n` steps,
 * taking either 1 or 2 steps at a time.
 *
 * @param n - The total number of steps in the staircase.
 * @returns The total number of distinct ways to reach the top.
 */
const climbStairs = (n: number): number => {
  let oneStepBefore: number = 2;
  let twoStepsBefore: number = 1;

  if (n <= 2) return n;

  let current: number = 0;

  for (let i = 3; i <= n; i++) {
    current = oneStepBefore + twoStepsBefore;
    twoStepsBefore = oneStepBefore;
    oneStepBefore = current;
  }

  return current;
};
