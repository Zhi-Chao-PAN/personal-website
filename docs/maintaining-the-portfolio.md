# Updating the portfolio

The website uses Next.js 16 and the existing Vercel project. English URLs remain at `/` and `/projects/<slug>`; Chinese pages live at `/zh` and `/zh/projects/<slug>`. Existing mixed-case project slugs must stay unchanged.

## Content

Edit `data/portfolio.json`. This is the only project catalog: identity, order, public links, tiers, translated case text, relationships and reviewed evidence live together. There are three flagship projects, four selected projects and seven archive projects. The catalog drives the homepage, case routes, counts, metadata and sitemap.

Write both languages together. Describe actual ownership, tradeoffs and verification scope. A successful CI run establishes the behavior covered by that run, not product adoption, live provider compatibility or a general benchmark improvement. A public overview of private work must not gain a source link without a separate publication decision.

Use `data/public-examples.json` for local-example source references, labels and bounded scoring explanations. The examples do not call a model service. The AutoResearch walkthrough additionally reads `data/autoresearch-fresh-dev-agent-01-state.json`, an exact archived r2 fixture; keep its bytes pinned by SHA-256 and label English hypothesis text as a translation.

## Homepage behavior

The homepage renders all cases in catalog order. It sends the index a localized summary, public status and link destinations. For public repositories it also includes searchable tags, the first decision and first limitation. Choose those two entries with the preview in mind. Search matches every whitespace-separated term across the title, summary, topic and available tags. Filters count matches within that search. No search text is persisted or sent to a service. Without JavaScript, links and native decision disclosures remain usable.

Keep `hasWalkthrough` in `lib/portfolio.ts` in sync with `PortfolioExample`. The shared revenue calculation in `lib/mrr.ts` uses the Playbook cohorts and compares unrounded differences. The homepage slider covers twice the allowed deviation on each side. Only a bounded integer `estimate` on the Playbook URL initializes its judging view. A missing or malformed value leaves the task view in place.

Instrument Sans and Geist Mono are served from pinned Fontsource packages. Builds no longer fetch fonts from Google. Keep the corresponding OFL notices in `public/` aligned with the packages when updating them.

## Refresh and validate

1. Update the catalog and `docs/content-evidence.md` with the reviewed source and date. Set the catalog date only when publishing a content update.
2. `npm run refresh:metadata` optionally updates `data/github-metadata.json`. It fetches only curated public repositories, preserves the old snapshot on failure and never changes editorial text or visibility. Repository timestamps do not claim live feature testing.
3. Run `npm run generate:og` after copy changes, then inspect generated English and Chinese PNGs. This script uses Sharp and the Noto Sans CJK SC system font (install `fonts-noto-cjk` on Linux). Sharing images are checked in so production does not fetch fonts or regenerate claims.
4. Run `npm run lint`, `npm run test:content`, `npm run build`, and `npm run test:e2e`. Install a Chromium runtime with `npx playwright install --with-deps chromium` when needed. Builds consume checked-in content and images. Set `PORTFOLIO_QA_DIR` for a custom test output directory or `PLAYWRIGHT_CHROMIUM_EXECUTABLE` for an existing compatible Chromium binary. The test server listens on 127.0.0.1.
5. Review desktop/mobile layouts, keyboard navigation, both language paths, no-JavaScript fallback, example states and links. Run the mobile Lighthouse script against a production build for the homepage and flagship cases.

## GitHub and release

Keep the profile repository's English and Chinese READMEs consistent with the catalog. The website contains the deep walkthroughs; GitHub contains short introductions and source/case links. Pins are ordered LaunchLens, Playbook, AIW, Model Eval, RAG, Battery and must be checked separately from README publication.

Publish a branch preview using the repository's existing Vercel integration, inspect it, and then merge the verified commit to `main`. Check the production domain, canonical URLs, sitemap, both language sharing images, and profile links after deployment. Preserve the previous production SHA as the rollback target; use a revert commit or Vercel rollback rather than rewriting Git history.

The LaunchLens image is derived from the existing public screenshot at `https://raw.githubusercontent.com/Zhi-Chao-PAN/launchlens-ai/main/public/screenshots/launchlens-desktop.png`, resized to 1200 pixels and WebP encoded. It is a historical product screenshot, not a live view of a selected sample step.

## Check the mobile performance budget

Build first. Run the production server on loopback with
`npm run start -- --hostname 127.0.0.1 --port 3007`. In a second terminal on
macOS or Linux, point `CHROME_PATH` at the Chrome executable. For example, on macOS,

```sh
CHROME_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' \
  PORTFOLIO_QA_DIR=../qa npm run test:performance
```

The audit uses a disposable browser profile on each pass. It records the
platform, per-page reports and three-run medians under the report directory.
Compare runs from similar machines and browser versions. The results describe
simulated mobile loading for that build. They do not measure visitor traffic.
