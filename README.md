# Retail Media Business Case

An interactive business case: should a large Indian omnichannel retailer launch its own ads business?

**Demo with fictional data.** The retailer does not exist. No number in the model comes from a real company or market report. The only real figures are in the Industry check on the first tab, with sources. Money is in ₹ crore (1 crore = 10 million).

**Live page:** https://manishvka.pages.dev/retail-media

![One-page answer](docs/screenshots/1-answer-desktop.png)

## What is inside

| Tab | What it shows |
|---|---|
| One-page answer | The recommendation, three reasons and the decision needed |
| Market sizing | Top-down and bottom-up estimates, then one range |
| Business model | Ad formats, prices, advertiser types and revenue split |
| Five-year P&L | Revenue, costs, margin and payback, with live sliders |
| Risks | Pre-mortem, sensitivity and the point where the answer flips |
| 90-day plan | Owners, milestones, gates and governance |
| How it works | The method in plain English |

## Base case

- Year 5 ad revenue is ₹365 crore and profit is ₹114 crore.
- Payback takes 3.3 years, and the most cash out is ₹59 crore in the base case.
- The answer flips to "do not launch" if less than 58% of ad spend is new money.

## How it is built

- One file, `index.html`, holds the page, the styles, the fonts and the model.
- There is no backend and no build step. The live host adds its own visit counter. Open the file in a browser to run it.
- `node tools/check.mjs` checks that the numbers add up.

Built by [Manish Arora](https://www.linkedin.com/in/manishvka). Fonts: Inter and Instrument Serif, under the SIL Open Font License.
