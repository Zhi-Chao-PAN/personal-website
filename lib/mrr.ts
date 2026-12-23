type Cohort = { mrr: number; churn: number; expansion: number };

export function mrrReference({
  cohorts,
  relativeTolerance,
}: {
  cohorts: Cohort[];
  relativeTolerance: number;
}) {
  const base = cohorts.reduce((sum, c) => sum + c.mrr, 0);
  const churn = cohorts.reduce((sum, c) => sum + c.mrr * c.churn, 0);
  const expansion = cohorts.reduce((sum, c) => sum + c.mrr * c.expansion, 0);
  const expected = base - churn + expansion;
  return {
    base,
    churn,
    expansion,
    expected,
    allowedDifference: expected * relativeTolerance,
  };
}

// Compare the actual amounts. A rounded percentage can hide a one-dollar miss.
export function checkMrr(
  amount: number,
  expected: number,
  allowedDifference: number,
) {
  const difference = Math.abs(amount - expected);
  return { difference, passes: difference <= allowedDifference };
}
