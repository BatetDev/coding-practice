# Missing Number (LeetCode 268)

[Problem link](https://leetcode.com/problems/missing-number)

## Problem

Given an array `nums` containing `n` distinct numbers in the range `[0, n]`, return the only number in the range that is missing from the array.

## Notes

- Loop from `0` through `nums.length` (`<=`, since `n` itself can be the missing value) and check `!nums.includes(i)`.
- Straightforward and readable, though `.includes()` inside the loop makes it O(n²) time and O(1) space.
- Fallback `return -1` satisfies TypeScript's return-type check since the main `return` lives inside an `if` block.
- Follow-up on LeetCode: solve in O(n) time and O(1) space. Either subtract the actual sum from the expected sum `n * (n + 1) / 2`, or XOR (`^`) every index `0..n` with every value in `nums` so matching pairs cancel out. Worth trying next.

## Example

```ts
missingNumber([3, 0, 1]); // 2
missingNumber([0, 1]); // 2
missingNumber([9, 6, 4, 2, 3, 5, 7, 0, 1]); // 8
```
