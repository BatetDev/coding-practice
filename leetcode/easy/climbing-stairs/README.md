# Climbing Stairs (LeetCode 70)

[Problem link](https://leetcode.com/problems/climbing-stairs)

## Problem

Return the number of distinct ways to climb a staircase of `n` steps when you can take either 1 or 2 steps at a time.

## Notes

- To land on step `i`, you must come from either `i - 1` or `i - 2`. That means the ways to reach `i` equal the sum of the previous two steps (`1, 2, 3, 5, 8...`), matching the Fibonacci sequence.
- Plain recursion repeats the same subproblems and gets slow as `n` grows. Building from the bottom up with a `for` loop runs in $O(n)$ time.
- Base cases (`n <= 2`) return `n` directly (`1` step = `1` way, `2` steps = `2` ways).
- Instead of storing an entire array of results, tracking just `oneStepBefore` and `twoStepsBefore` keeps space complexity at $O(1)$.

## Example

```ts
climbStairs(2); // 2
climbStairs(3); // 3
climbStairs(4); // 5
```
