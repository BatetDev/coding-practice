# Concatenation of Array

[NeetCode Problem Link](https://neetcode.io/problems/concatenation-of-array/question?list=neetcode250)

## Problem

You are given an integer array `nums` of length `n`. Create an array `ans` of length `2n` where `ans[i] == nums[i]` and `ans[i + n] == nums[i]` for `0 <= i < n` (**0-indexed**).

Specifically, `ans` is the concatenation of two `nums` arrays.

Return the array `ans`.

## Approach

1. Store the length of `nums` as `n` and initialize an empty array `ans`.
2. Iterate through `nums` once with index `i` from `0` to `n - 1`.
3. In each iteration, assign `nums[i]` to both `ans[i]` and `ans[i + n]`.
4. Return `ans`.

## Complexity

- **Time Complexity:** $O(n)$ — single pass through the `nums` array of length `n`.
- **Space Complexity:** $O(n)$ — allocates a new output array of size $2n$ (or $O(1)$ extra space excluding the output array).
