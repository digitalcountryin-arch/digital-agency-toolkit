export function roi(revenue: number, cost: number): number {
  if (!Number.isFinite(revenue) || !Number.isFinite(cost) || cost <= 0) throw new Error("Invalid revenue or cost");
  return (revenue-cost)/cost*100;
}
export function conversionRate(conversions: number, visits: number): number {
  if (!Number.isInteger(conversions) || !Number.isInteger(visits) || visits<=0 || conversions<0 || conversions>visits) throw new Error("Invalid counts");
  return conversions/visits*100;
}
export function campaignUrl(url: string, source: string, medium: string, campaign: string): string {
  const u=new URL(url);
  if (!["http:","https:"].includes(u.protocol)) throw new Error("Invalid protocol");
  for (const [k,v] of Object.entries({utm_source:source,utm_medium:medium,utm_campaign:campaign})) {
    if (!v.trim()) throw new Error("Empty campaign field");
    u.searchParams.set(k,v);
  }
  return u.toString();
}
