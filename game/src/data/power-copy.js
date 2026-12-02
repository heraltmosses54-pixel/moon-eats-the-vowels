export const POWER_COPY = {
  moonbeam: "Buy back a letter the moon stole.",
  hint: "The next letter glows for you.",
  freeze: "Hold the shadow still for ten seconds.",
  shuffle: "Same tiles, new arrangement.",
};
export function powerCopy(id) { return POWER_COPY[id] || ""; }
