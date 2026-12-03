export function calcBreakEven({
  price,
  cogs,
  shipping = 0,
  packaging = 0,
  vatPercent = 15,
  codReturnPercent = 0,
  includeVat = true,
}) {
  const p = Number(price) || 0;
  const c = (Number(cogs) || 0) + (Number(shipping) || 0) + (Number(packaging) || 0);
  const vatRate = includeVat ? (Number(vatPercent) || 0) / 100 : 0;
  const netPrice = vatRate > 0 ? p / (1 + vatRate) : p;
  const deliveryRate = Math.max(0.05, 1 - (Number(codReturnPercent) || 0) / 100);

  // Cost of failed COD deliveries distributed across successfully delivered orders
  const failedReturnShippingCost =
    codReturnPercent > 0 ? ((Number(shipping) || 0) * ((1 - deliveryRate) / deliveryRate)) : 0;

  const grossProfitPerDelivered = netPrice - c - failedReturnShippingCost;
  const marginPercent = netPrice > 0 ? (grossProfitPerDelivered / netPrice) * 100 : 0;

  // Max platform CPA allowed per order before considering COD undelivered orders
  const maxCpaDelivered = grossProfitPerDelivered > 0 ? grossProfitPerDelivered : 0;
  const maxCpaPlatform = maxCpaDelivered * deliveryRate;
  const breakEvenRoas = maxCpaPlatform > 0 ? p / maxCpaPlatform : 0;

  return {
    netPrice: Number(netPrice.toFixed(2)),
    totalCostPerUnit: Number(c.toFixed(2)),
    grossProfitPerDelivered: Number(grossProfitPerDelivered.toFixed(2)),
    marginPercent: Number(marginPercent.toFixed(1)),
    maxCpaDelivered: Number(maxCpaDelivered.toFixed(2)),
    maxCpaPlatform: Number(maxCpaPlatform.toFixed(2)),
    breakEvenRoas: Number(breakEvenRoas.toFixed(2)),
  };
}

export function calcMer({ totalRevenue, totalAdSpend }) {
  const rev = Number(totalRevenue) || 0;
  const spend = Number(totalAdSpend) || 0;
  return spend > 0 ? Number((rev / spend).toFixed(2)) : 0;
}

export function calcCvr({ purchases, visits }) {
  const p = Number(purchases) || 0;
  const v = Number(visits) || 0;
  return v > 0 ? Number(((p / v) * 100).toFixed(2)) : 0;
}

export function calcCtr({ clicks, impressions }) {
  const c = Number(clicks) || 0;
  const i = Number(impressions) || 0;
  return i > 0 ? Number(((c / i) * 100).toFixed(2)) : 0;
}

export function calcCpm({ spend, impressions }) {
  const s = Number(spend) || 0;
  const i = Number(impressions) || 0;
  return i > 0 ? Number(((s / i) * 1000).toFixed(2)) : 0;
}

export function calcCpc({ spend, clicks }) {
  const s = Number(spend) || 0;
  const c = Number(clicks) || 0;
  return c > 0 ? Number((s / c).toFixed(2)) : 0;
}

export function calcAov({ revenue, orders }) {
  const r = Number(revenue) || 0;
  const o = Number(orders) || 0;
  return o > 0 ? Number((r / o).toFixed(2)) : 0;
}

export function calcHookRate({ threeSecPlays, impressions }) {
  const p = Number(threeSecPlays) || 0;
  const i = Number(impressions) || 0;
  return i > 0 ? Number(((p / i) * 100).toFixed(2)) : 0;
}

export function calcHoldRate({ thruPlays, threeSecPlays }) {
  const t = Number(thruPlays) || 0;
  const p = Number(threeSecPlays) || 0;
  return p > 0 ? Number(((t / p) * 100).toFixed(2)) : 0;
}

export function calcLtvCac({ aov, repeatOrders, grossMarginPercent, cac }) {
  const grossLtv =
    (Number(aov) || 0) * (Number(repeatOrders) || 1) * ((Number(grossMarginPercent) || 0) / 100);
  const c = Number(cac) || 0;
  const ratio = c > 0 ? grossLtv / c : 0;
  return {
    ltv: Number(grossLtv.toFixed(2)),
    ratio: Number(ratio.toFixed(2)),
  };
}
