# Contains Duplicate

[NeetCode Problem Link](https://neetcode.io/problems/duplicate-integer/question?list=neetcode250)

## Problem

Given an integer array `nums`, return `true` if any value appears **more than once** in the array, otherwise return `false`.

## Approach

1. Initialize an empty `Set` called `seen` to store unique numbers encountered so far.
2. Iterate through each `num` in `nums`.
3. If `seen` already contains `num`, immediately return `true`.
4. Otherwise, add `num` to `seen`.
5. If the loop finishes without finding duplicates, return `false`.

## Complexity

- **Time Complexity:** $O(n)$ — iterates through the `nums` array once, with $O(1)$ average-time `Set` lookups and insertions.
- **Space Complexity:** $O(n)$ — in the worst case (no duplicates), the `Set` stores all $n$ elements from `nums`.
