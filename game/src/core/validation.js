export function isCompleteGuess(word, answer) {
  return word.length === answer.length;
}
export function matchesAnswer(word, answer) { return word === answer; }
export function missingLetters(word, answer) {
  return [...answer].filter((ch, i) => word[i] !== ch);
}
