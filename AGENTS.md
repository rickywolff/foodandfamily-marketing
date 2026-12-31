# Agent guide

The website of Food & Family. Read `docs/content-strategy.md` before adding or changing a page, and `README.md` to run it.

- Keep `/privacy`, `/terms` and `/support` at their addresses. Other services link to them.
- Numbers on a page are counted from the content or have a source. Never invent reviews, users or results.
- Reuse the components in `src/components`. No client framework: small scripts only.
- Full-width sections are welcome, filled with color or several sharp photos. Never stretch one photo over the whole screen or darken it all.
- Every page ends with the shared `Join` section, except legal, support, developer and error pages. Don't make another closing section.
- A label on a card never repeats the heading above it or the card next to it. Say what sets it apart, or leave it out.
- Look at every change at 390, 1440 and 3440 pixels wide, and run `npm run build`.
