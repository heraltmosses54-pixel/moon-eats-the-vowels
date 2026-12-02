export const VOWELS = "AEIOU";
export const DECOY_POOL = "AEIOURSTLNBCDFGHMPWYK";
export const isVowel = (ch) => VOWELS.includes(ch);
export function letterValue(ch) {
  if ("AEIOULNRST".includes(ch)) return 10;
  if ("DG".includes(ch)) return 20;
  if ("BCMP".includes(ch)) return 30;
  if ("FHVWY".includes(ch)) return 40;
  return 80;
}
export function wordValue(word) {
  return [...word].reduce((sum, ch) => sum + letterValue(ch), 0);
}
