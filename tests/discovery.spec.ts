import { expect, test } from "@playwright/test";
import { projects } from "../data/portfolio.json";

for (const locale of ["en", "zh"] as const) {
  const zh = locale === "zh";
  const prefix = zh ? "/zh" : "";
  const home = prefix || "/";
  const playbook = prefix + "/projects/llm-evaluation-playbook";
  test(`${locale}: adjust the synthetic estimate, check the limits and carry it into the case`, async ({
    page,
  }) => {
    await page.goto(home);
    const slider = page.getByRole("slider");
    await expect(slider).toBeEnabled();
    const within = zh ? "在容差内" : "Within tolerance";
    const outside = zh ? "超出容差" : "Outside tolerance";
    await slider.focus();
    for (const [key, count, amount, result] of [
      ["Home", 1, "4,624,800", outside],
      ["ArrowRight", 10, "4,721,150", within],
      ["ArrowLeft", 1, "4,711,515", outside],
      ["End", 1, "5,010,200", outside],
      ["ArrowLeft", 10, "4,913,850", within],
      ["ArrowRight", 1, "4,923,485", outside],
    ] as const) {
      for (let i = 0; i < count; i++) await page.keyboard.press(key);
      await expect(slider).toHaveAttribute(
        "aria-valuetext",
        new RegExp(result),
      );
      await expect(page.getByTestId("gauge-reading")).toContainText(amount);
    }
    await page.locator(".hero a[href*='estimate=']").click();
    await expect(page).toHaveURL(playbook + "?estimate=4923485#example");
    await expect(page.getByTestId("playbook-mrr-input")).toHaveValue("4923485");
    await expect(page.getByTestId("playbook-mrr-result")).toHaveAttribute(
      "data-result",
      "fail",
    );
    await page.getByTestId("playbook-view-answer").click();
    await expect(page.getByTestId("playbook-reference-mrr")).toContainText(
      "4,817,500",
    );
    await page.getByTestId("playbook-view-judging").click();
    await page.getByTestId("playbook-mrr-input").fill("4913850");
    await expect(page.getByTestId("playbook-mrr-result")).toHaveAttribute(
      "data-result",
      "pass",
    );
    for (const invalid of ["1e6", "-1", "99999999"]) {
      await page.goto(playbook + "?estimate=" + invalid + "#example");
      await expect(page.getByTestId("playbook-view-task")).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      await expect(page.getByTestId("playbook-mrr-input")).toHaveCount(0);
    }
  });

  test(`${locale}: search terms and filters combine without losing recovery or keyboard focus`, async ({
    page,
  }) => {
    await page.goto(home + "#projects");
    const input = page.getByRole("searchbox");
    const catalog = page.locator("#projects");
    const rows = catalog.locator(".index-row");
    await expect(input).toBeVisible();
    await expect(rows).toHaveCount(projects.length);
    for (const [name, size] of [
      [zh ? "交互样例" : "Interactive", 4],
      [
        zh ? "公开源码" : "Public source",
        projects.filter((p) => p.repoUrl).length,
      ],
      [
        zh ? "研究案例" : "Studies",
        projects.filter((p) => p.kind === "study").length,
      ],
      [
        zh ? "产品链接" : "Product links",
        projects.filter((p) => p.demoUrl).length,
      ],
    ] as const) {
      const filter = catalog.getByRole("button", { name: new RegExp(name) });
      await filter.click();
      await expect(filter).toHaveAttribute("aria-pressed", "true");
      await expect(rows).toHaveCount(size);
    }
    await input.fill(" ＰＹＴＨＯＮ   RAG ");
    await expect(rows).toHaveCount(0);
    await expect(catalog.getByRole("status")).toContainText("0");
    await catalog.getByRole("button", { name: /^All|^全部/ }).click();
    await expect(rows).toHaveCount(1);
    await expect(rows).toContainText("Structure-Aware RAG");
    await expect(rows).toContainText("Python");
    await input.fill("zzzz-no-such-project");
    await expect(rows).toHaveCount(0);
    await catalog
      .getByRole("button", { name: zh ? "清除筛选" : "Clear filters" })
      .click();
    await expect(input).toHaveValue("");
    await expect(input).toBeFocused();
    await expect(rows).toHaveCount(projects.length);
    await input.fill(zh ? "评测" : "evaluation");
    await expect(
      rows.filter({ hasText: "LLM Evaluation Playbook" }),
    ).toHaveCount(1);
    await input.fill("LaunchLens AI");
    const decision = catalog
      .locator("li")
      .filter({
        has: page.getByRole("heading", { name: "LaunchLens AI", exact: true }),
      });
    await decision.locator("summary").focus();
    await page.keyboard.press("Enter");
    const first = projects[0].content[locale];
    await expect(decision.locator("dd")).toHaveText([
      first.decisions[0].choice,
      first.decisions[0].tradeoff,
      first.decisions[0].verification,
      first.limits[0],
    ]);
    await decision.locator("a[href$='#evidence']").click();
    await expect(page).toHaveURL(prefix + "/projects/launchlens-ai#evidence");
    await expect(page.locator("#evidence")).toBeInViewport();
    await page.locator(".case-back").click();
    await expect(page).toHaveURL(home + "#projects");
  });
}

test("the complete catalog and decision notes work without client JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    reducedMotion: "reduce",
    viewport: { width: 320, height: 760 },
  });
  try {
    const page = await context.newPage();
    for (const home of ["/", "/zh"]) {
      await page.goto(home + "#projects");
      const catalog = page.locator("#project-list");
      await expect(page.getByRole("searchbox")).toHaveCount(0);
      await expect(page.getByRole("slider")).toBeDisabled();
      await expect(catalog.locator(".index-row")).toHaveCount(projects.length);
      await expect(catalog.locator("a[href$='#example']")).toHaveCount(4);
      await expect(catalog.locator("details")).toHaveCount(
        projects.filter((p) => p.repoUrl).length,
      );
      for (const p of projects.filter((p) => !p.repoUrl)) {
        const row = catalog.locator("li").filter({ hasText: p.name });
        await expect(row.locator("details")).toHaveCount(0);
        await expect(row.locator("a")).toHaveCount(1);
      }
      await catalog.locator("summary").first().focus();
      await page.keyboard.press("Enter");
      await expect(catalog.locator("dd").first()).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(320);
    }
  } finally {
    await context.close();
  }
});
