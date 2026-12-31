# Site design

The rules the site's look follows, and the values that carry them. The values
live in [`site/src/styles/tokens.css`](../site/src/styles/tokens.css). The
styles every page shares are in
[`site/src/styles/base.css`](../site/src/styles/base.css), and each component
holds its own.

## What the site is for

perexchange publishes the PEN/USD rates that Peruvian exchange houses post. Four
kinds of page serve three readers.

| Page        | Reader                                                  | The page must                                                                                         |
| ----------- | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `/`         | Someone in Peru about to exchange dollars, on a phone   | Take an amount, say what it costs or yields at the best house, send the reader there, rank the others |
| `/history/` | The same person, deciding whether to wait               | Chart how the best rate to buy and to sell has moved, on its own page so the board stays short        |
| `/house/`   | The same person checking one house, or a developer      | Show both sides, where the house stands, its other rates, and the 24 hour, 7 day and 30 day history   |
| `/docs/`    | A developer deciding whether to use the library or data | Render the README, API, CLI, architecture and open-data documents                                     |

The reader's question is "where do I get the best deal, and how many soles is
it?". The home page answers it in one path: type an amount, read the total at
the best house, go to that house. So the design does four things: the amount
field comes before the answer and has focus, the answer is the largest thing on
the page, the one filled button leads to the house, and the age of that rate
sits with the button. Figures are set in tabular digits, so they hold their
place as they change.

## Pages

Every page has the same header and footer. The header holds the brand and four
links: Rates, History, Docs and GitHub, with the current page marked. The GitHub
link is hidden below 40 rem. On a page with a band the header takes the band's
colour. The open data's own document is in the docs navigation, so the header
and footer do not repeat it. The footer is one sentence: "Rates are what each
house publishes, not offers." It sits at the bottom of the window when the page
is shorter than the window.

A page says only what a reader needs to act on. The page's name is its `h1`, and
nothing above it repeats the name. A number or age is shown once, where the
reader decides with it. A message appears when the reader must do something
because of it: the rate is old, a house is missing, a read failed.

### `/`

On a phone the first screen, with no scrolling, is the side switch, the amount
field, the best house for that side with its rate, the button that leads to it,
and how old the rate is. The blocks, in order:

1. The band:
   - The `h1`, "Dollar rates in Peru", the side switch and the amount field.
   - The answer: the best rate and the house, the button, and "Rate from 15 min
     ago". When that rate is 3 hours old or more, a second line asks the reader
     to check it with the house before going.
   - The engraving, a drawing of the last 7 days, with one sentence that says
     how the best rate has moved and a link to the history.
2. The heading, "24 houses, cheapest first", and the table of every house.
3. "1 house is not compared", a disclosure that names each house and why. It
   shows only when a house could not be read.

### `/history/`

1. The band: the `h1`, "Best rate history", and the side switch, the same one as
   on `/`, set to the side the reader last chose.
2. The `h2` for the chosen side, "Cheapest price to buy US$1" or "Best price to
   sell US$1", and its chart.

### `/house/<id>/`

1. The band:
   - The `h1`, the house's name, with its special-rate label for a variant, and
     the age of its rate.
   - "To buy US$1, you pay" and "To sell US$1, you get", each with its price and
     where the house stands.
   - The button to the house's own site.
2. The `h2` "Rate history" and its chart, with the 24 hour, 7 day and 30 day
   range switch and a readout per series.
3. "Other rates from X", when the house has special rates or a standard one
   besides this. Each row links the rate's label, starting with a capital, and
   shows "You pay" and "You get" with their prices.

### `/docs/`

The docs navigation beside the text on a wide screen and above it on a narrow
one, then the rendered document. It has no band.

## Direction

One coloured band and a plain page. The band runs from edge to edge at the top,
header included, and holds the answer in the largest type that fits. Its colour
says which side the reader is on: blue to buy dollars, green to sell them. Below
it the page is neutral, and lines, not cards, separate the rows.

Outside the band colour carries status and nothing else: blue for links and the
"you pay" series, green for the best house and the "you get" series, amber for
old data, red for a failed read. Inside the band text is white or a pale tint,
the button is white, and an old rate stands out by weight, because amber does
not read on blue or green.

The selected item of a switch has the only shadow.

## Tokens

Every surface, text and status colour is a `light-dark()` pair, so the page
follows the browser's colour scheme with no script and no class.
`color-scheme: light dark` is set on `:root`. `--chart-buy`, `--band-fg` and
`--band-muted` are one value in both schemes, and the contrast check covers them
in both.

### Type

| Token         | Value                                                        | Use                             |
| ------------- | ------------------------------------------------------------ | ------------------------------- |
| `--font-sans` | Geist Variable, a metric-matched Arial fallback, `system-ui` | Text and figures. Self-hosted   |
| `--font-mono` | Geist Mono Variable, a metric-matched Courier fallback       | The brand, chart ticks and code |

The fallback faces set `size-adjust` and the vertical overrides from the font
files' metrics, so the swap to the web font moves nothing.

| Use                     | Size in px                               | Weight |
| ----------------------- | ---------------------------------------- | ------ |
| The answer              | Fills its row, up to 240                 | 500    |
| Prices, house page      | 80 to 152, with the window's width       | 500    |
| `h1`, history page      | 40 to 88, with the window's width        | 500    |
| `h1`, home page         | 20                                       | 500    |
| `h1`, other pages       | 28 to 36, with the window's width        | 500    |
| Section `h2`            | 22 to 28, with the window's width        | 500    |
| House name in the table | 18                                       | 500    |
| Figures in the table    | 17                                       | 400    |
| Body                    | 16, line height 1.5, and 1.6 in the docs | 400    |
| Secondary text          | 14, line height 20                       | 400    |
| Chart ticks             | 12, monospaced                           | 400    |

The answer's size comes from its length. The page sets `--characters`, and the
size is the row's width divided by that count and by 0.56, the width of a
character in ems. So a figure of any length stays on one line, and the script
updates the count as the reader types.

Body text uses `-webkit-font-smoothing: antialiased` and
`text-rendering: optimizeLegibility`.

### The band

| Token          | Light                  | Dark                    | Use                              |
| -------------- | ---------------------- | ----------------------- | -------------------------------- |
| `--band-buy`   | `oklch(0.43 0.19 262)` | `oklch(0.33 0.14 262)`  | Buying, and a house's page       |
| `--band-sell`  | `oklch(0.42 0.1 160)`  | `oklch(0.32 0.075 160)` | Selling                          |
| `--band-fg`    | `oklch(0.99 0 0)`      | the same                | Text, the button, the focus ring |
| `--band-muted` | `oklch(0.88 0.02 250)` | the same                | Labels, notes, ages              |

`--band` is the colour in use. `body` sets it from the chosen side, so the
header and the band always agree, and no script is needed.

### Surfaces and lines

| Token              | Light               | Dark               | Use                     |
| ------------------ | ------------------- | ------------------ | ----------------------- |
| `--bg`             | `oklch(1 0 0)`      | `oklch(0.171 0 0)` | Page                    |
| `--bg-subtle`      | `oklch(0.979 …)`    | `oklch(0.198 0 0)` | Messages, code          |
| `--bg-muted`       | `oklch(0.955 …)`    | `oklch(0.236 0 0)` | A switch's track, hover |
| `--border`         | `oklch(0.8514 0 0)` | `oklch(0.269 0 0)` | Code blocks, head rules |
| `--border-subtle`  | `oklch(0.922 0 0)`  | `oklch(0.239 0 0)` | Row rules               |
| `--border-control` | `oklch(0.62 0 0)`   | `oklch(0.52 0 0)`  | A plain button's edge   |

### Text

| Token            | Light     | Dark      | Use                    |
| ---------------- | --------- | --------- | ---------------------- |
| `--fg`           | `#282a30` | `#f7f8f8` | Body, figures          |
| `--fg-secondary` | `#3c4149` | `#d0d6e0` | Messages, chart labels |
| `--fg-muted`     | `#6c6b74` | `#8a8f98` | Labels, ages           |

### Accent and status

| Token                        | Light                    | Dark                         | Use                                                      |
| ---------------------------- | ------------------------ | ---------------------------- | -------------------------------------------------------- |
| `--accent`                   | `oklch(0.5 0.16 247.27)` | `oklch(0.787 0.128 230.318)` | Links, focus, the "you pay" line                         |
| `--positive`                 | green                    | green                        | "Best" in the table                                      |
| `--warn`                     | amber                    | amber                        | An old rate in the table                                 |
| `--danger`, `-bg`, `-border` | red                      | red                          | A failed read, a wrong amount                            |
| `--chart-buy`                | `#27a644`                | `#27a644`                    | The "you get" line. Reaches 3:1 on both page backgrounds |

An error has a pale fill and a slightly stronger border of the same hue. The
status colour reads on its fill at 4.5:1. A warning is text only.

### Shape and motion

| Token                                    | Value                                  | Use                                         |
| ---------------------------------------- | -------------------------------------- | ------------------------------------------- |
| `--radius-sm`, `--radius`, `--radius-lg` | 5, 8, 12 px                            | Small marks, controls, messages             |
| `--duration`                             | 160 ms                                 | Hover and state transitions                 |
| `--ease`                                 | `cubic-bezier(0.25, 0.46, 0.45, 0.94)` | Every transition                            |
| `--shadow-selected`                      | `0 1px 2px rgb(0 0 0 / 0.08)`          | The selected item of a switch               |
| `--space-1` … `--space-12`               | 0.25, 0.5, 0.75, 1, 1.5, 2, 3 rem      | Gaps and padding                            |
| `--container`, `--gutter`                | 84 rem, 1 rem                          | Page width and its side margin              |
| `--header-height`                        | 3.5 rem                                | The sticky header                           |
| `--control-height`                       | 2.75 rem, 2.25 rem with a mouse        | Touch target 44 px; a fine pointer is 36    |
| `--focus-width`, `--focus-offset`        | 2 px, 2 px                             | The focus ring                              |
| `--progress-height`, `--progress-delay`  | 2 px, 200 ms                           | The pending bar; the delay skips fast loads |

Two things move. The engraving is drawn once from left to right in 900 ms when
the page opens, and the band changes colour in 240 ms when the reader changes
side. Under `prefers-reduced-motion: reduce` the engraving is there from the
start and every transition is cut to 0.01 ms.

A switch's track has a 2 px inset and a 10 px radius around 8 px items. Its
radios are invisible, so focus is drawn on the track: when a radio matches
`:focus-visible`, the whole control gets the focus ring, the same ring every
other focusable element has. A mouse click shows no ring. The ring is
`--band-fg` inside the band and `--accent` elsewhere, and the contrast check
holds both to 3:1 or more.

## Contrast

`site/scripts/check-contrast.ts` reads `tokens.css`, converts each colour, and
fails when a text pair drops under 4.5:1 or a control's edge or chart line under
3:1. The table lists the pairs that matter most.

| Pair                            | Light | Dark  | Used for                     |
| ------------------------------- | ----- | ----- | ---------------------------- |
| `--band-fg` on `--band-buy`     | 8.26  | 12.27 | The answer, the button       |
| `--band-muted` on `--band-buy`  | 5.92  | 8.80  | Labels and notes in the band |
| `--band-fg` on `--band-sell`    | 7.80  | 11.93 | The answer, the button       |
| `--band-muted` on `--band-sell` | 5.59  | 8.56  | Labels and notes in the band |
| `--fg` on `--bg`                | 14.34 | 17.94 | Body                         |
| `--fg-secondary` on `--bg`      | 10.27 | 13.07 | Chart labels                 |
| `--fg-muted` on `--bg`          | 5.26  | 5.88  | Labels, ages                 |
| `--accent` on `--bg`            | 5.85  | 10.03 | Links                        |
| `--warn` on `--bg`              | 6.13  | 11.06 | A late rate                  |
| `--danger` on `--danger-bg`     | 5.48  | 7.48  | An error's heading           |
| `--positive` on `--bg`          | 5.64  | 9.47  | "Best" in the table          |
| `--border-control` on `--bg`    | 3.64  | 3.47  | A plain button's edge        |
| `--chart-buy` on `--bg`         | 3.17  | 6.02  | The "you get" line           |

The two chart lines differ in dash as well as colour, so they stay apart without
colour.

## Layout

The container is `min(100% - 2rem, 84rem)`. The band's colour and the engraving
run past it to the window's edges.

| Width  | What changes from here up                                                                                                                            |
| ------ | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 40 rem | The table shows its columns and heads instead of stacked rows. The button takes its own width. The charts use their wide drawing                     |
| 48 rem | The side switch and the amount field share a row                                                                                                     |
| 52 rem | The docs navigation moves from a row above the text to a column beside it                                                                            |
| 62 rem | The `h1` joins the switch and the field in one row. The table's heading moves to a 20 rem column beside the table and stays in view while it scrolls |

The button and the rate's age move to the right of the answer when the answer's
own row is 60 rem wide or more.

At 390 px nothing scrolls sideways, and the field, the answer and the button fit
the first screen. Docs tables and code blocks scroll inside their own box. A
chart is 20 to 30 rem tall, with the window's height, and 15.5 rem on a phone.
Its drawing stretches to fill the width. Its lines, dots and tick labels keep
their size at every width: the strokes do not scale and the labels are HTML over
the drawing.

## The calculator

The band holds the direction switch, the amount field, the answer and the button
that leads to the house. The table ranks every house for the same amount. The
side's two rates are named in the reader's words: a house has a **sell rate**,
what it charges for US$1, and a **buy rate**, what it pays for US$1. A person
who buys dollars pays the sell rate and a person who sells them gets the buy
rate, and the page says "Rate per US$1" for whichever applies. The terms sell
rate and buy rate appear only in the library's documents.

### The controls and the answer

1. A two-item switch, "I want to buy US$" and "I want to sell US$". It is the
   only direction control. The first item is chosen.
2. One amount field with focus. At its left edge a button shows the unit the
   amount is typed in, `US$` or `S/`, with a two-arrow icon drawn in SVG like
   the logo's, so it needs no font to render. Pressing it flips the unit and
   rewrites the field to what the amount is worth in the other currency at the
   best house's rate, so US$200 becomes S/ 691.00. An empty or invalid field
   stays as it is. The field's label for assistive technology is "Amount to buy"
   or "Amount to sell", and the button's name says what it will change to: "US$,
   change to soles".
3. The answer, an `<output>` tied to the field, so a screen reader hears the
   total as it changes. Its parts are a label, the figure, the house, and a
   note.
4. The button, "Go to X", the one filled element on the page. It opens the
   house's own site in a new tab, where the house publishes its rate. A house
   whose site is not listed gets "See X", which opens the house's page on this
   site.

With no amount the answer is the best rate: the label "Best rate per US$1", the
rate large, and the house. The note is empty. There is no default amount, so the
field shows the placeholder "Amount" and nothing the reader did not type.

With an amount the label is the total's name and the figure is the total at the
best house, as in "You pay S/ 691.00 at Gordito digital". The note says what the
choice saves, once on the page: "S/ 5.40 less than at Kambio Online, which
charges the most", or "more … than at X, which pays the least" for a sum
received. When every house gives the same, the note says so, and for one house
it is empty.

| Side | Unit | The total is | Its label and the table's head |
| ---- | ---- | ------------ | ------------------------------ |
| Buy  | US$  | S/ to pay    | You pay                        |
| Buy  | S/   | US$ received | You get                        |
| Sell | US$  | S/ received  | You get                        |
| Sell | S/   | US$ to sell  | You sell                       |

The note always compares with the worst house of the side: the one that charges
the most to a buyer, or pays the least to a seller.

Beside or under the button the band always says how old the best house's rate
is, "Rate from 15 min ago", in the muted tint. Once that rate is 3 hours old or
more, the age turns white and bold and a second line, "Check it with the house
before you go.", follows. A script updates both while the page is open.

### The engraving

The band ends in a drawing of the market over the last 7 days, made of parallel
lines like the ones on a banknote. The thick line is the best rate. Each of the
26 thin lines is the rate at a fixed share of the houses, so the lines crowd
where houses agree and spread where they do not. They stop at 85% of the houses,
because the few that charge far more would flatten the rest.

`lib/engraving.ts` draws it from at most 96 moments. The drawing is decoration
to assistive technology, and the sentence under it, "The best rate is S/ 0.0030
lower than a week ago.", says what it shows. When the history cannot be read or
holds fewer than two readings, the band ends without it.

### The table

The table ranks every house by rate, best first. Its heading gives the count and
the order, "24 houses, cheapest first". Its columns are:

- **House.** The name is a link to the house's own site, and its target covers
  the whole row, so a thumb has a row-high target. A rate 3 hours or more older
  than the fetch adds the line "Rate from 5 h ago" with the age in amber. A
  fresh rate adds nothing, because the band gives the age of the best rate.
- **Rate per US$1.**
- **You pay**, **You get** or **You sell**, with a second line that names the
  amount, "for US$200.00" or "to get S/ 691.00". The column and its head appear
  only while the amount is valid.
- **Against the best.** What the house costs or loses next to the best one:
  "+0.0020" to pay more, "−0.0020" to get less, and a green "Best" for the best
  house and any that equals it. With an amount it compares the totals.
- **Details**, a link to the house's page on this site.

On a phone a row has the name at the left, one figure with the difference under
it, and Details. The figure is the rate, or the total once there is an amount.

The amount, the side and the unit are kept in `localStorage` under
`perexchange:amount`, `perexchange:side` and `perexchange:unit`. A blocked store
or an empty one gives the placeholder, the buy side and US$. A page that cannot
write keeps the values until it closes.

### Rounding and limits

The arithmetic runs in whole cents.

- A typed amount is rounded to the nearest cent. Grouping commas, spaces and
  underscores are ignored.
- An amount paid or given is rounded to the nearest cent.
- An amount received is rounded down, because a house hands over whole cents and
  the figure never exceeds what the money buys.
- The note and the differences are taken between rounded results, so the figures
  on the page add up.
- Binary noise is removed before rounding: 690 soles at 3.45 is exactly
  US$200.00.
- The largest amount is 1,000,000,000.

| Input                        | The field | The note says                                 |
| ---------------------------- | --------- | --------------------------------------------- |
| Empty                        | Normal    | Nothing                                       |
| Zero, or rounds to zero      | Red edge  | Type an amount above zero.                    |
| Letters, symbols, two points | Red edge  | Use digits only, for example 200 or 1,250.50. |
| Above 1,000,000,000          | Red edge  | Type 1,000,000,000 or less.                   |

For these inputs the answer shows the best rate and the total column is hidden.
The field sets `aria-invalid` for the last three. The note reserves one line,
empty or not, except on a phone, where an empty note takes no room.

The server renders the answer for no amount and leaves the field hidden, so the
best rate and the full table are in the page before any script runs. The script
shows the field, restores the saved values, moves focus into it, and replaces
the answer, the totals and the differences on every keystroke with the same
function the server used.

## The best-rate chart

The `/history/` page charts the best rate over time, one chart per side: the
cheapest sell rate on the buying side and the highest buy rate on the selling
side. It has its own page so the board stays short and the page that reads every
recorded day is one a reader opens on purpose. The side switch is the home
page's, and the two pages share the choice in `perexchange:side`. The points are
the runs the pipeline recorded in `history/`, one per run, so the chart needs no
storage of its own.

- A point is the best rate among the houses that were current in that run: a
  quote older than 24 hours does not count, and neither does a variant, a
  house's second rate such as "from US$5,000".
- The range switch has 7 days, 30 days and All, and starts on 7 days. A range
  counts back from the newest point. How many days All reads is in the
  [site README](../site/README.md).
- The line is a single series with one dot per point, drawn in SVG by
  `lib/chart.ts`, with a wide and a narrow drawing like the house charts.
- A readout above the line gives each series its line sample, its name, the
  latest price and the change over the range, "+0.0050 (0.1%)". It is the
  legend, so the chart has no other. The drawing's text description gives the
  latest price, the low and the high.
- Hovering, dragging or pressing the arrow keys on the plot picks a reading. A
  dashed guide marks it, the time shows on the time axis, a marker sits on each
  line, and the readout shows the prices at that moment without the change.
  Leaving the plot returns the readout to the latest prices. There is no
  floating tooltip, because a finger would cover it. `lib/scrub.ts` does this
  from the drawn points the page carries.
- The price axis spans at least 4% of the price, centred on the data, so a move
  of a cent or two reads as the small move it is. A larger move widens the axis
  to fit.
- The time axis ticks are whole days in Lima time when the chart covers more
  than a day and a half, and whole hours aligned to the step otherwise. A tick
  never shows a minute. There are up to 8 ticks on the wide drawing and 4 on the
  narrow one.
- When the first and the last point are under two days apart, the chart is
  replaced by one sentence. A few hours of readings would read as a trend, so
  the page waits.

## States

Every page has the states below. The site loads no data in the browser: the
server reads the data and sends finished HTML. So the only wait a reader sees is
the wait for the next page.

### Pending

Every page is rendered on request, so a click on a link or the submit of a form
can wait on the server. Once either starts a request to a page of the site,
`lib/pending.ts` sets `data-pending` on `<html>` (and `aria-busy` on a submitted
form). The header's styles then show a 2 px bar crossing its lower edge, and the
cursor becomes `progress`. The bar appears after `--progress-delay` (200 ms), so
a fast answer shows nothing. The mark clears when the new page replaces this
one, when the browser restores this page from memory on Back, and after 15 s if
the navigation was cancelled.

A link or form that goes to another site, a jump within the page, a new tab, a
download, a dialog form, a click with a modifier key and an event another script
already handled start no wait and set no mark. Under
`prefers-reduced-motion: reduce` the bar stops moving and shows as a still line.
Without scripts the browser's own loading indicator is all there is. No page has
a form today: the amount field computes in the page, and the side and range
switches are CSS.

### Cases

| Where                       | Condition                                | What shows                                                                                                      |
| --------------------------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `/`                         | The best rate is old                     | The age by the button turns white and bold, and a line asks the reader to check the rate with the house         |
| `/`                         | One rate in the table is late            | The line "Rate from 5 h ago" under the house's name, with the age in amber                                      |
| `/`                         | No house has a current rate              | No band. A message pointing to the houses that could not be read, which opens by default                        |
| `/`                         | Some houses could not be read            | A disclosure naming each house and the reason                                                                   |
| `/`                         | The amount is zero, invalid or huge      | The note gives a hint, the answer shows the best rate, the total column is hidden and the field's edge is red   |
| `/`                         | The history cannot be read               | The band ends without the engraving and its sentence                                                            |
| `/history/`                 | The best rate spans under two days       | In place of the chart, one sentence: the chart appears once two days are recorded, and the first is from a date |
| `/history/`                 | No reading is recorded                   | In place of the chart, "No readings are recorded yet."                                                          |
| `/history/`                 | The history cannot be read               | A red message with a "Try again" link                                                                           |
| `/`, `/history/`, `/house/` | `latest.json` cannot be read             | Status 503 and a red message with a "Try again" link                                                            |
| `/house/`                   | The history cannot be read               | The rates show; the chart area becomes a red message with a "Try again" link                                    |
| `/house/`                   | A range holds no reading, or one reading | A message saying so, or a point and its price with no change                                                    |
| `/house/` for an unknown id | The id is not in the snapshot            | Status 404 and the not-found page                                                                               |
| Any other address           | No such page                             | The not-found page with links to the rates and the docs                                                         |

Without scripts the page still shows the best rate per side, every rate in the
table and the charts. The amount field stays hidden, because it cannot work, and
the side and range switches still work, because they are CSS. The "Go to" button
works too. Without scripts the side switch starts on buying and does not
remember a choice.

## Checking a change

Run `mise run check`. To look at the pages, run `bun run --cwd site dev`, then
open the home page, the history page, a house page and a docs page in both
colour schemes at 1440, 768 and 390 px.
