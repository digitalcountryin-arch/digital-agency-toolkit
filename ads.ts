function positive(value: number): void {
  if (!Number.isFinite(value) || value <= 0) throw new Error("Expected positive finite value");
}
function nonnegative(value: number): void {
  if (!Number.isFinite(value) || value < 0) throw new Error("Expected nonnegative finite value");
}
export function costPerLead(spend: number, leads: number): number {
  nonnegative(spend); positive(leads);
  if (!Number.isInteger(leads)) throw new Error("Expected whole lead count");
  return spend/leads;
}
export function roas(revenue: number, spend: number): number {
  nonnegative(revenue); positive(spend);
  return revenue/spend;
}
export function dailyBudget(total: number, days: number): number {
  nonnegative(total); positive(days);
  if (!Number.isInteger(days)) throw new Error("Expected whole day count");
  return total/days;
}
