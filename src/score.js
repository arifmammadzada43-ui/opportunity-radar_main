// The total is always added up here.
export const MAX_POINTS = {
  market_demand: 25,
  competition_gap: 20,
  low_startup_cost: 20,
  profit_potential: 15,
  scalability: 10,
  future_relevance: 10,
};

// Fixed rule based on the upper end of the estimated starting capital.
export function lowCostPoints(maxEur) {
  const bands = [[250, 20], [500, 18], [1000, 16], [2500, 10], [5000, 6], [10000, 3]];
  return bands.find(([limit]) => maxEur <= limit)?.[1] ?? 0;
}

export function buildScore(scores, capitalMaxEur) {
  const breakdown = {};
  for (const [key, max] of Object.entries(MAX_POINTS)) {
    const { points, reason } = key === 'low_startup_cost'
      ? { points: lowCostPoints(capitalMaxEur), reason: `Fixed rule: estimated maximum starting capital is €${capitalMaxEur}.` }
      : scores[key];
    breakdown[key] = { points: Math.min(max, Math.max(0, Math.round(points))), max, reason };
  }
  return { breakdown, total: Object.values(breakdown).reduce((sum, c) => sum + c.points, 0) };
}
