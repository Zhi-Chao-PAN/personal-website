"use client";

import { useState } from "react";
import { checkMrr } from "@/lib/mrr";
import type { Locale } from "@/lib/portfolio";
import { useHydrated } from "./use-hydrated";
import styles from "./portfolio-gauge.module.css";

const usd = (value: number) => "$" + value.toLocaleString("en-US");

type Props = {
  locale: Locale;
  href: string;
  expected: number;
  allowedDifference: number;
};

export function PortfolioGauge({
  locale,
  href,
  expected,
  allowedDifference,
}: Props) {
  const zh = locale === "zh";
  const ready = useHydrated();
  // Tenths of the allowed error give exact keyboard stops at both boundaries.
  const [offset, setOffset] = useState(7);
  const proposed = expected + Math.round((offset * allowedDifference) / 10);
  const { passes } = checkMrr(proposed, expected, allowedDifference);
  const tolerance = (allowedDifference / expected) * 100;
  const percent = (offset * tolerance) / 10;
  const verdict = passes
    ? zh
      ? "在容差内"
      : "Within tolerance"
    : zh
      ? "超出容差"
      : "Outside tolerance";
  const error = (percent > 0 ? "+" : "") + percent.toFixed(1) + "%";
  return (
    <section
      className={styles.gauge}
      aria-labelledby="gauge-heading"
      data-pass={passes}
    >
      <p className={styles.caption}>
        LLM Evaluation Playbook{" "}
        <span>{zh ? "合成数据" : "Synthetic data"}</span>
      </p>
      <h2 id="gauge-heading">
        {zh ? "这个估算值合格吗？" : "Does this estimate pass?"}
      </h2>
      <p id="gauge-rule">
        {zh
          ? `每月经常性收入（MRR）参考值为 ${usd(expected)}，允许误差为 ±${tolerance}%。`
          : `The reference monthly recurring revenue is ${usd(expected)}. Estimates within ±${tolerance}% pass.`}
      </p>
      <div className={styles.ruler}>
        <div className={styles.scale} aria-hidden="true">
          <span>−{2 * tolerance}%</span>
          <span>−{tolerance}%</span>
          <span>0</span>
          <span>+{tolerance}%</span>
          <span>+{2 * tolerance}%</span>
        </div>
        <input
          type="range"
          aria-label={zh ? "调整月收入估算" : "Adjust the revenue estimate"}
          aria-valuetext={`${usd(proposed)}, ${error}, ${verdict}`}
          aria-describedby="gauge-rule"
          disabled={!ready}
          min={-20}
          max={20}
          value={offset}
          onChange={(event) => setOffset(event.target.valueAsNumber)}
        />
      </div>
      <div className={styles.reading} data-testid="gauge-reading">
        <strong>{usd(proposed)}</strong>
        <span>
          {error} <br />
          {verdict}
        </span>
      </div>
      <p className={styles.hint}>
        {ready
          ? zh
            ? "拖动滑块或按方向键，试试容差边界。"
            : "Drag the marker or use the arrow keys to test the limits."
          : zh
            ? "此处仅检查数值误差。"
            : "This checks the numeric tolerance only."}
      </p>
      <a
        href={
          ready ? `${href}?estimate=${proposed}#example` : href + "#example"
        }
      >
        {ready
          ? zh
            ? "在完整样例中检查这个估算值"
            : "Check this estimate in the full example"
          : zh
            ? "查看完整样例"
            : "See the full example"}
      </a>
    </section>
  );
}
