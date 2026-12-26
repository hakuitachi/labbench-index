# LabBench Index

![LabBench Index Homepage](docs/preview-hero.png)

**Tested Directory of STEM Research Writing & Developer AI / MCP Tools**

LabBench Index is an independent, hands-on directory of STEM academic writing, LaTeX, citation, developer AI, and MCP tools — with verified pricing, real free-tier limits, local vs. cloud deployment, LaTeX / citation / MCP support, X vs Y comparisons, and AEO workflow answers.

**Live site:** [https://labbench-index.vercel.app](https://labbench-index.vercel.app)

## Explore

| Section | Link |
| --- | --- |
| Directory | [labbench-index.vercel.app](https://labbench-index.vercel.app/) |
| Best Guides (2026) | [/best](https://labbench-index.vercel.app/best) |
| X vs Y Comparisons | [/compare](https://labbench-index.vercel.app/compare) |
| AEO Answers | [/answers](https://labbench-index.vercel.app/answers) |
| AI Research & Dev Stack Finder | [/stack-finder](https://labbench-index.vercel.app/stack-finder) |
| Submit / Feature Your Tool | [/submit](https://labbench-index.vercel.app/submit) |
| LLM-readable index | [/llms.txt](https://labbench-index.vercel.app/llms.txt) |

## Verified stats

| Metric | Count |
| --- | ---: |
| Verified tools | 127 |
| Best-of-2026 guides | 17 |
| X vs Y comparisons | 45 |
| AEO answers | 46 |
| Static routes | 251 |

## Tool detail preview

![LabBench Index tool detail page](docs/preview-detail.png)

## Embeddable badge for tool makers

Every tool profile includes a **Featured on LabBench Index** badge you can embed on your site, docs, or README.

![Featured on LabBench Index (light)](public/badges/featured-light.svg)
![Featured on LabBench Index (dark)](public/badges/featured-dark.svg)

HTML:

```html
<a href="https://labbench-index.vercel.app/tools/consensus" target="_blank" rel="noopener"><img src="https://labbench-index.vercel.app/badges/featured-light.svg" alt="Featured on LabBench Index — Tested STEM & MCP AI Directory" width="240" height="52" /></a>
```

Markdown:

```markdown
[![Featured on LabBench Index](https://labbench-index.vercel.app/badges/featured-light.svg)](https://labbench-index.vercel.app/tools/consensus)
```

Replace `consensus` with your tool's slug and `featured-light.svg` with `featured-dark.svg` for the dark badge.

## Shareable Stack Finder links

Stack Finder selections are synced to the URL, so a stack can be shared directly:

```
https://labbench-index.vercel.app/stack-finder?w=latex&b=free&r=latex,citation
```

## Local development

```bash
pnpm install
pnpm dev
pnpm typecheck && pnpm build
```
