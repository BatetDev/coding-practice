/**
 * Checks if a string containing brackets (`()`, `{}`, `[]`) is properly closed and nested.
 *
 * @param s - The input string of brackets to validate.
 * @returns `true` if all brackets are balanced, `false` otherwise.
 */
const isValid = (s: string): boolean => {
  if (s.length % 2 !== 0) return false;

  const stack: string[] = [];
  const pairs: Record<string, string> = {
    ')': '(',
    '}': '{',
    ']': '[',
  };

  for (const char of s) {
    if (char in pairs) {
      if (stack.length === 0) return false;
      if (stack.pop() !== pairs[char]) return false;
    } else {
      stack.push(char);
    }
  }

  return stack.length === 0;
};
