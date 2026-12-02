export const DECOY_WORDS = ["MOONLIT", "ECLIPSE", "VOWEL", "LETTER",
  "SHADOW", "CRESCENT", "STARLIGHT", "MIDNIGHT"];
export function decoyHint(index) { return DECOY_WORDS[index % DECOY_WORDS.length]; }
