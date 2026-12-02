export function dailySeed(date = new Date()) {
  return date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
}
export function dailyLabel() { return "Same 12 moons for everyone today"; }
