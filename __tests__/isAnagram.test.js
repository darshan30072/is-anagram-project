const { isAnagram } = require("../src/isAnagram");

describe("isAnagram - basic behavior", () => {
  test("returns true for simple anagrams", () => {
    expect(isAnagram("listen", "silent")).toBe(true);
    expect(isAnagram("evil", "vile")).toBe(true);
  });

  test("returns false for different lengths", () => {
    expect(isAnagram("hello", "helloo")).toBe(false);
    expect(isAnagram("", "a")).toBe(false);
  });

  test("is case-sensitive by default", () => {
    expect(isAnagram("Listen", "silent")).toBe(false);
    expect(isAnagram("A", "a")).toBe(false);
  });

  test("counts whitespace and punctuation by default", () => {
    expect(isAnagram("a b", "ab")).toBe(false);
    expect(isAnagram("a!", "!a")).toBe(true);
  });
});

describe("isAnagram - options", () => {
  test("ignoreCase option works", () => {
    expect(isAnagram("Listen", "silent", { ignoreCase: true })).toBe(true);
    expect(isAnagram("A B", "a b", { ignoreCase: true })).toBe(true);
  });

  test("ignoreWhitespace option works", () => {
    expect(isAnagram("a b", "ab", { ignoreWhitespace: true })).toBe(true);
    expect(isAnagram("a  b  c", "abc", { ignoreWhitespace: true })).toBe(true);
  });

  test("normalizeUnicode option handles composed vs decomposed forms", () => {
    // e + acute vs single codepoint é
    const composed = "é"; // 'e' + combining acute
    const single = "é";   // 'é' single codepoint
    expect(isAnagram(composed, single, { normalizeUnicode: true })).toBe(true);
  });

  test("combined options", () => {
    expect(isAnagram("A B!", "b! a", { ignoreCase: true, ignoreWhitespace: true })).toBe(true);
  });
});