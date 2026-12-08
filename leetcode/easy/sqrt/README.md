# [69. Sqrt(x)](https://leetcode.com/problems/sqrtx)

## Problem

Given a non-negative integer `x`, return the square root of `x` rounded down to the nearest integer. The returned integer should be non-negative as well, without using any built-in exponent functions or operators (e.g., `Math.sqrt`, `**`).

## Approach

Incrementally test integers starting from `1` while `i * i <= x`. Once `i * i` exceeds `x`, return `i - 1`.

## Complexity

- **Time:** $O(\sqrt{x})$
- **Space:** $O(1)$
