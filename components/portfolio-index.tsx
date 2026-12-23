"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Locale, PortfolioProject, ProjectCopy } from "@/lib/portfolio";
import { useHydrated } from "./use-hydrated";
import styles from "./portfolio-index.module.css";

type IndexEntry = Pick<PortfolioProject, "slug" | "name" | "kind" | "tags"> &
  Pick<ProjectCopy, "summary" | "eyebrow"> & {
    href: string;
    source: boolean;
    walkthrough: boolean;
    productLink: boolean;
    decision?: ProjectCopy["decisions"][number];
    limit?: string;
  };

const filters = {
  all: { en: "All", zh: "全部", matches: () => true },
  example: {
    en: "Interactive",
    zh: "交互样例",
    matches: (p: IndexEntry) => p.walkthrough,
  },
  source: {
    en: "Public source",
    zh: "公开源码",
    matches: (p: IndexEntry) => p.source,
  },
  study: {
    en: "Studies",
    zh: "研究案例",
    matches: (p: IndexEntry) => p.kind === "study",
  },
  product: {
    en: "Product links",
    zh: "产品链接",
    matches: (p: IndexEntry) => p.productLink,
  },
};
type Filter = keyof typeof filters;

function normalize(text: string) {
  return text.normalize("NFKC").toLowerCase().trim();
}

export function PortfolioIndex({
  entries,
  locale,
}: {
  entries: IndexEntry[];
  locale: Locale;
}) {
  const zh = locale === "zh";
  const ready = useHydrated();
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Filter>("all");
  const terms = normalize(query).split(/\s+/);
  const matches = entries.filter((p) => {
    const haystack = normalize(
      [p.name, p.eyebrow, p.summary, ...p.tags].join(" "),
    );
    return terms.every((term) => haystack.includes(term));
  });
  const results = matches.filter(filters[active].matches);
  const reset = () => {
    setQuery("");
    setActive("all");
    input.current?.focus();
  };

  return (
    <div>
      {ready && (
        <search
          className={styles.search}
          aria-label={zh ? "查找项目" : "Find projects"}
        >
          <label>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="10" cy="10" r="7" />
              <path d="M15 15l6 6" />
            </svg>
            <span className="sr-only">
              {zh
                ? "搜索项目、工具或方法"
                : "Search projects, tools or methods"}
            </span>
            <input
              ref={input}
              type="search"
              maxLength={100}
              value={query}
              placeholder={
                zh
                  ? "搜索项目、工具或方法"
                  : "Search projects, tools or methods"
              }
              onChange={(e) => setQuery(e.target.value)}
              aria-controls="project-list"
            />
          </label>
          <div
            className={styles.filters}
            role="group"
            aria-label={zh ? "筛选项目" : "Filter projects"}
          >
            {(Object.keys(filters) as Filter[]).map((key) => (
              <button
                type="button"
                key={key}
                aria-controls="project-list"
                aria-pressed={key === active}
                onClick={() => setActive(key)}
              >
                {filters[key][locale]}{" "}
                <span>{matches.filter(filters[key].matches).length}</span>
              </button>
            ))}
          </div>
          <div className={styles.results}>
            <span role="status" aria-atomic="true">
              {zh
                ? `找到 ${results.length} 个项目`
                : `${results.length} ${results.length === 1 ? "project" : "projects"} found`}
            </span>
            {(query || active !== "all") && (
              <button type="button" onClick={reset}>
                {zh ? "清除筛选" : "Clear filters"}
              </button>
            )}
          </div>
        </search>
      )}
      {results.length === 0 && (
        <p className={styles.empty}>
          {zh
            ? "没有匹配的项目。试试 Python、RAG 或评测，或清除筛选查看所有案例。"
            : "No projects match. Try Python, RAG or evaluation, or clear the filters to see every case."}
        </p>
      )}
      <ul id="project-list" className="project-index">
        {results.map((p) => (
          <li key={p.slug} className={styles.project}>
            <Link href={p.href} prefetch={false} className="index-row">
              <div>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                {query.trim() && p.tags.length > 0 && (
                  <p className={styles.tags}>{p.tags.join(" / ")}</p>
                )}
              </div>
              <span className="index-type">
                <span className="index-topic">{p.eyebrow}</span>
                <small>
                  {p.source
                    ? zh
                      ? "公开源码"
                      : "Public source"
                    : p.kind === "private"
                      ? zh
                        ? "私有项目简述"
                        : "Private project overview"
                      : zh
                        ? "公开证据附件"
                        : "Public evidence package"}
                </small>
              </span>
              <span className="index-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
            {p.decision && (
              <div className={styles.actions}>
                <details>
                  <summary>
                    {zh ? "查看一项决策" : "Inspect a decision"}
                    <span className="sr-only"> {p.name}</span>
                  </summary>
                  <div className={styles.note}>
                    <h4>{p.decision.title}</h4>
                    <dl>
                      <dt>{zh ? "选择" : "Choice"}</dt>
                      <dd>{p.decision.choice}</dd>
                      <dt>{zh ? "取舍" : "Tradeoff"}</dt>
                      <dd>{p.decision.tradeoff}</dd>
                      <dt>{zh ? "如何复核" : "Verification"}</dt>
                      <dd>{p.decision.verification}</dd>
                      <dt>{zh ? "一项限制" : "One limitation"}</dt>
                      <dd>{p.limit}</dd>
                    </dl>
                    <a href={p.href + "#evidence"}>
                      {zh ? "查看原始依据" : "Review the evidence"}
                    </a>
                  </div>
                </details>
                {p.walkthrough && (
                  <a href={p.href + "#example"}>
                    {zh ? "试用交互样例" : "Try the example"}
                    <span className="sr-only"> {p.name}</span>
                  </a>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
