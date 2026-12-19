/**
 * Finds the single missing integer in the range `[0, nums.length]`.
 *
 * @param nums - Array of distinct integers taken from `0` to `nums.length`.
 * @returns The missing integer from the range.
 */
const missingNumber = (nums: number[]): number => {
  for (let i = 0; i <= nums.length; i++) {
    if (!nums.includes(i)) return i;
  }
  return -1;
};
