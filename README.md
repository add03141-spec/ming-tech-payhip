# Ming Tech Lab — Payhip Storefront

Standalone static storefront for the **Ming Tech Lab** Payhip store. Plain HTML, CSS and JavaScript — no build step.

- Target URL: https://add03141-spec.github.io/ming-tech-payhip/
- Payhip store: https://payhip.com/ming01

This site is independent from the other Ming Tech storefronts.

## Products

| # | Product | Price | Payhip URL | Primary Pin | Gallery Pin |
|---|---------|-------|------------|-------------|-------------|
| 1 | AI Agent Production Starter & Prompt Kit | $9 | https://payhip.com/b/P6noJ | assets/pins/agent-fix-outputs-9.jpg | assets/pins/agent-ship-hours-9.jpg |
| 2 | AI Content & SEO Automation Prompt Pack | $9 | https://payhip.com/b/MmlQE | assets/pins/ai-content-seo-pack-9.jpg | — |
| 3 | Web Converter & Utility Tools Source Pack | $12 | https://payhip.com/b/zks1F | assets/pins/web-tools-grid-12.jpg | assets/pins/web-tools-no-ads-12.jpg |
| 4 | Developer & SEO Micro-Tools Source Pack | $12 | https://payhip.com/b/wgfDv | assets/pins/dev-seo-micro-tools-12.jpg | — |
| 5 | Minimalist Pinterest Pin & Social Media Template Kit | $14 | https://payhip.com/b/MiI7S | assets/pins/pinterest-template-kit-14.jpg | — |
| 6 | Solo Creator & Digital Product Launch OS | $15 | https://payhip.com/b/o2ygU | assets/pins/solo-creator-launch-os-15.jpg | — |
| 7 | Digital Product Mockup & Store Cover Template Kit | $14 | https://payhip.com/b/GIL89 | assets/pins/product-mockup-cover-kit-14.jpg | — |
| 8 | Creator Email List & Audience Growth OS | $15 | https://payhip.com/b/QGsjp | assets/pins/email-growth-os-15.jpg | — |
| 9 | 2027 Personal Budget & Debt Payoff Planner | $15 | https://payhip.com/b/ZOVlN | assets/pins/budget-debt-planner-15.jpg | — |
| 10 | Brand Identity Kit Template Set | $14 | https://payhip.com/b/I4bBG | assets/pins/brand-identity-kit-14.jpg | — |
| 11 | Freelancer Bookkeeping & Tax Savings Spreadsheet | $15 | https://payhip.com/b/zIoqD | assets/pins/freelancer-tax-tracker-15.jpg | — |
| 12 | Business Card, Letterhead & Invoice Template Set | $14 | https://payhip.com/b/n70bY | assets/pins/business-stationery-14.jpg | — |

### New product details

- **2027 Personal Budget & Debt Payoff Planner** (Finance Planners) — $15 USD one-time purchase, 18 files; commercial and personal use license; no resale or redistribution of the files. This is a planning tool, not financial advice.
- **Brand Identity Kit Template Set** (Design Templates) — $14 USD one-time purchase, 49 files; MIT license with commercial use.

- **Freelancer Bookkeeping & Tax Savings Spreadsheet** (Finance Planners) — $15 USD one-time purchase, 21 files; commercial and personal use license; no resale or redistribution of the files. This is a planning tool, not financial or tax advice.
- **Business Card, Letterhead & Invoice Template Set** (Design Templates) — $14 USD one-time purchase, 47 files; MIT license with commercial use.

## Structure

```
index.html        Page markup, 12 product cards in five categories, Pin Preview Gallery (14 images), FAQ, footer
css/style.css     Mint-stone / charcoal-pine / forest emerald theme, mobile-first
js/main.js        Category filter tabs (All / AI Agent & Prompts / Web Tools Source Code / Design Templates / Creator Tools / Finance Planners)
favicon.svg       Hexagon "M" mark
robots.txt        Allows all crawlers, points to sitemap.xml
sitemap.xml       Lists the storefront URL
.nojekyll         Serve files as-is on GitHub Pages
assets/pins/      Fourteen 1000×1500 Pinterest Pin images
```

## Design

- Background `#F7F9F8` / `#FFFFFF`, text `#10211B`, accents `#047857` / `#065F46`
- CTA buttons `#059669` (hover `#047857`), full width, min-height 54px
- Typography: Outfit (headings) + Inter (body) via Google Fonts

## Local preview

```bash
python3 -m http.server 8080 --directory .
```

Then open http://localhost:8080/.

## Deploy

Push the contents of this folder to the `ming-tech-payhip` GitHub repository and enable GitHub Pages from the root of the default branch.
