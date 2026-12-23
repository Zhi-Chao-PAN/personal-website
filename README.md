# ZhiChao Pan — Personal Lab

A bilingual portfolio about product-led, AI-assisted engineering: building useful products, defining evaluation criteria, and giving agent tools deliberate execution boundaries.

[English website](https://www.panzhichao.com) · [中文网站](https://www.panzhichao.com/zh) · [GitHub profile](https://github.com/Zhi-Chao-PAN)

## Explore

- **LaunchLens AI:** product decisions, recorded evidence and an editable workflow.
- **LLM Evaluation Playbook:** task specifications, rubric methods and numerical checks.
- **AI CLI Orchestrator:** explicit routing, bounded execution and reviewable outcomes.

Try the homepage revenue estimate. Drag the marker or press the arrow keys to cross the ±2% boundary, then open the full Playbook example with the same answer. The figures are synthetic.

The project index includes 14 cases. Search by method or project name, filter for interactive examples, source code, studies or product links, and expand a technical decision to see its tradeoff, verification and limits. All four walkthroughs run locally in the browser. Some external products require an invitation.

The site also includes the existing public overviews of four private projects. Those entries offer no source or private materials.

## Development

```sh
npm ci
npm run dev
```

Next.js 16, React 19, TypeScript and CSS. Production remains on the existing Vercel project. English and Chinese pages are statically generated; the legacy sharing-image endpoint redirects to a local image.

## Checks

```sh
npm run lint
npm run test:content
npm run build
npx playwright install --with-deps chromium
npm run test:e2e
```

Builds use reviewed, checked-in content. Metadata refresh and sharing-image generation are explicit commands, never automatic prebuild mutations.

See [content evidence](docs/content-evidence.md) for sources and their limits, and [maintenance instructions](docs/maintaining-the-portfolio.md) for adding projects, regenerating sharing images and publishing changes.
