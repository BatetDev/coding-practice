/**
 * Removes all occurrences of `val` from `nums` in place and returns the
 * number of remaining elements. The first `k` elements of `nums` hold
 * the kept values; the rest is unspecified.
 *
 * @param nums - Array to modify in place.
 * @param val - Value to remove.
 * @returns `k`, the count of elements not equal to `val`.
 */
const removeElement = (nums: number[], val: number): number => {
  let k = 0;
  for (let j = 0; j < nums.length; j++) {
    if (nums[j] !== val) {
      nums[k] = nums[j];
      k++;
    }
  }
  return k;
};
