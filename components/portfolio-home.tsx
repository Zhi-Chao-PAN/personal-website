import { PortfolioGauge } from "./portfolio-gauge";
import { PortfolioIndex } from "./portfolio-index";
import { mrrReference } from "@/lib/mrr";
import examples from "@/data/public-examples.json";
import { PortfolioHeader, PortfolioFooter } from "./portfolio-shell";
import { PortfolioFeatured } from "./portfolio-featured";
import {
  portfolio,
  hasWalkthrough,
  stats,
  updatedAt,
  pagePath,
  githubUrl,
  type Locale,
} from "@/lib/portfolio";

export function PortfolioHome({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const flagship = portfolio.filter((p) => p.tier === "flagship");
  const { expected, allowedDifference } = mrrReference(examples.playbook);
  return (
    <div id="top">
      <PortfolioHeader locale={locale} />
      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-statement">
            <h1 id="hero-title" className="hero-name">
              ZhiChao <span>Pan.</span>
            </h1>
            <h2>
              {zh ? (
                <>
                  我做 AI 产品，
                  <br />
                  也设计检验它们的方法。
                </>
              ) : (
                "I build AI products and design ways to test them."
              )}
            </h2>
            <p>
              {zh
                ? "我是潘志超，计算机专业在读。我负责梳理需求、选择方案，借助 AI 实现，再用可复查的样例检验结果。"
                : "I’m a computer science student in Yangzhou. I define the problem, use AI to help implement a solution, and build examples you can check for yourself."}
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                {zh ? "看代表作" : "Selected work"}
              </a>
              <a className="button button-secondary" href="#projects">
                {zh ? "浏览全部项目" : "Browse projects"}
              </a>
              <a className="button button-quiet" href={githubUrl}>
                GitHub ↗
              </a>
            </div>
          </div>
          <PortfolioGauge
            locale={locale}
            expected={expected}
            allowedDifference={allowedDifference}
            href={pagePath(locale, "llm-evaluation-playbook")}
          />
        </section>
        <section
          className="section wrap"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-meta">
            <span className="eyebrow">{zh ? "精选作品" : "Selected work"}</span>
            <span className="small-note">2026</span>
          </div>
          <div className="section-heading">
            <h2 id="work-title">
              {zh ? (
                <>
                  做出产品。定义质量。
                  <br />
                  <span>约束执行。</span>
                </>
              ) : (
                <>
                  Build it. Evaluate it.
                  <br />
                  <span>Give it boundaries.</span>
                </>
              )}
            </h2>
            <p>
              {zh
                ? "三个互补的项目，展示我如何组织工作、做出取舍，并留下可检查的结果。"
                : "Three complementary projects, with the decisions, working examples, and evidence behind them."}
            </p>
          </div>
          <PortfolioFeatured
            items={flagship.map((p) => ({
              slug: p.slug,
              name: p.name,
              eyebrow: p.content[locale].eyebrow,
              summary: p.content[locale].summary,
            }))}
            locale={locale}
          />
        </section>
        <section
          className="section wrap"
          id="projects"
          aria-labelledby="projects-title"
        >
          <div className="section-meta">
            <span className="eyebrow">{zh ? "项目目录" : "Project index"}</span>
            <span className="small-note">
              {stats.cases} {zh ? "篇案例" : "cases"} ·{" "}
              {stats.publicRepositories}{" "}
              {zh ? "个公开项目仓库" : "public project repositories"}
            </span>
          </div>
          <div className="section-heading">
            <h2 id="projects-title">
              {zh ? "探索全部项目" : "Explore all projects"}
            </h2>
            <p>
              {zh
                ? "从一项技术取舍开始，查看验证方法与限制。交互样例在本地浏览器中运行，无需模型账号。"
                : "Inspect a decision, see how it was checked and where it falls short. Interactive examples run here without a model account."}
            </p>
          </div>
          <PortfolioIndex
            locale={locale}
            entries={portfolio.map((p) => {
              const copy = p.content[locale];
              return {
                name: p.name,
                slug: p.slug,
                kind: p.kind,
                href: pagePath(locale, p.slug),
                summary: copy.summary,
                eyebrow: copy.eyebrow,
                source: Boolean(p.repoUrl),
                walkthrough: hasWalkthrough(p.slug),
                productLink: Boolean(p.demoUrl),
                tags: p.repoUrl ? p.tags : [],
                decision: p.repoUrl ? copy.decisions[0] : undefined,
                limit: p.repoUrl ? copy.limits[0] : undefined,
              };
            })}
          />
          <p className="index-footnote">
            {zh
              ? "外部产品可能需要受邀登录。请在案例中核对各自的访问要求。"
              : "Some linked products require an invitation. Check the case for access details."}
          </p>
        </section>
        <section
          className="section about-section wrap"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="section-meta">
            <span className="eyebrow">{zh ? "背景与进展" : "About"}</span>
            <span className="small-note">
              {zh ? "更新于" : "UPDATED"} {updatedAt}
            </span>
          </div>
          <div className="about-grid">
            <div>
              <h2 id="about-title">
                {zh ? (
                  <>
                    好奇心驱动。
                    <br />
                    <span>判断力落地。</span>
                  </>
                ) : (
                  <>
                    Curiosity first.
                    <br />
                    <span>Follow-through always.</span>
                  </>
                )}
              </h2>
              <p className="about-lead">
                {zh
                  ? "扬州大学广陵学院计算机科学与技术专业在读，正在准备海外 AI / 计算机相关硕士申请，同时寻找能继续学习和交付的工程、产品机会。"
                  : "I study Computer Science at Guangling College, Yangzhou University. I’m preparing for overseas graduate study in AI and computing, while exploring opportunities to contribute to engineering and product work."}
              </p>
              <p>
                {zh
                  ? "我的工作方式是先弄清楚问题，再组织工具实现。我会借助 AI 写代码，也会追问方案为何成立、结果如何复查、下一轮应该改什么。具体职责和限制都放在案例里。"
                  : "My work starts with clarifying the problem and organizing the tools to address it. I use AI in implementation, then question the choices, inspect the results, and guide the next iteration. Each case makes my role and the limits explicit."}
              </p>
            </div>
            <div className="current-notes">
              <h3>{zh ? "最近公开的工作" : "Recently made public"}</h3>
              <a href="https://github.com/Zhi-Chao-PAN/llm-evaluation-playbook/releases/tag/v0.2.0">
                <time dateTime="2026-09-11">2026.09</time>
                <div>
                  <strong>LLM Evaluation Playbook</strong>
                  <p>
                    {zh
                      ? "把评测实践整理为公开方法、合成样例和自动检查工具。"
                      : "Evaluation practice, published as methods, synthetic examples, and automated checks."}
                  </p>
                </div>
                <span aria-hidden="true">↗</span>
              </a>
              <a href="https://github.com/Zhi-Chao-PAN/ai-cli-orchestrator/releases/tag/v0.3.0">
                <time dateTime="2026-07-31">2026.07</time>
                <div>
                  <strong>AI CLI Orchestrator</strong>
                  <p>
                    {zh
                      ? "为本地 AI CLI 提供显式路由、执行边界和结果记录。"
                      : "Explicit routing, execution boundaries, and result records for local AI CLIs."}
                  </p>
                </div>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <PortfolioFooter locale={locale} />
    </div>
  );
}
