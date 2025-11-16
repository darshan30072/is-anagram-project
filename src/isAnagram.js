/**
 * Check if two strings are anagrams.
 *
 * Defaults:
 * - Case-sensitive
 * - Whitespace and punctuation count
 * - Order does not matter
 *
 * Optional options:
 * - ignoreCase: boolean
 * - ignoreWhitespace: boolean
 * - normalizeUnicode: boolean
 */

function isAnagram(a, b, options = {}) {
  if (typeof a !== "string" || typeof b !== "string") return false;

  // Optional options handling
  if (options.ignoreCase) {
    a = a.toLowerCase();
    b = b.toLowerCase();
  }

  if (options.ignoreWhitespace) {
    a = a.replace(/\s+/g, "");
    b = b.replace(/\s+/g, "");
  }

  if (options.normalizeUnicode) {
    if (String.prototype.normalize) {
      a = a.normalize("NFC");
      b = b.normalize("NFC");
    }
  }

  // Quick length check
  if (a.length !== b.length) return false;

  const counts = Object.create(null);

  for (const ch of a) {
    counts[ch] = (counts[ch] || 0) + 1;
  }

  for (const ch of b) {
    if (!counts[ch]) return false;
    counts[ch]--;
    if (counts[ch] === 0) delete counts[ch];
  }

  // If all counts matched, object should be empty
  return Object.keys(counts).length === 0;
}

module.exports = { isAnagram };