# A/B Test Checker

Find out whether an A/B test result means something or could just be chance, in plain English.

![A result with its verdict, and a planned test](docs/screenshot.png)

## What it does

- **Checks a result:** gives a verdict first, then the likely range of the difference
- **Plans a test:** estimates how many visitors each version needs
- **Shares a result:** copies a link that holds the numbers after the `#`, which browsers don't send to the server

## The method

- Two-sided, two-proportion z-test with a pooled standard error, at 95% confidence
- 95% interval for the difference, with an unpooled standard error. Very close to the cutoff, the two can disagree.
- Sample sizes use 80% power
- No verdict when fewer than 10 conversions, or 10 non-conversions, would be expected in either version

A clear result isn't "a 95% chance that B is better". It means a gap this large would be unusual if both versions
performed the same. "No clear winner" doesn't prove they are equal either.

Choose the number of visitors before starting. Checking every day and stopping at the first win produces false winners.

## Run it

Needs Node 22 or newer.

```bash
npm install
npm run dev      # local site
npm test         # tests
npm run build    # production files in dist/
```

## Credits

By [Werley Lucien](https://www.werleylucien.com). Built with AI assistance from Claude; the commits it worked on are marked as co-authored.
