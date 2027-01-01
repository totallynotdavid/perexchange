import type { MarketMoment } from "./market.ts";

/** The drawing's own units. The page stretches it, and strokes keep their width. */
export const ENGRAVING = { width: 1440, height: 300 };

const COLUMNS = 96;
const FINE_LINES = 26;

/**
 * The fine lines stop at this share of the houses, best first. A few houses charge far
 * more than the rest, and drawing up to them would flatten everyone else into one line.
 */
const REACH = 0.85;

export interface Engraving {
  /** The line the drawing is about: one house's rate, or the best rate. */
  bold: string;
  /** Every other line, as one path. */
  fine: string;
  /** The first and the last rate of the bold line. */
  first: number;
  last: number;
}

/** The last moment of each of `COLUMNS` equal stretches of time that hold one. */
function sample(moments: MarketMoment[]): MarketMoment[] {
  const start = moments[0]?.t ?? 0;
  const span = (moments.at(-1)?.t ?? 0) - start;
  const columns = new Map<number, MarketMoment>();
  for (const moment of moments) {
    columns.set(
      Math.floor(((moment.t - start) / span) * (COLUMNS - 1)),
      moment,
    );
  }
  return [...columns.values()];
}

/** The rate that `share` of the houses match or beat, between two houses when it falls there. */
function rateAt(rates: number[], share: number): number {
  const at = share * (rates.length - 1);
  const under = rates[Math.floor(at)] as number;
  const over = rates[Math.ceil(at)] as number;
  return under + (over - under) * (at % 1);
}

/** Draws a line that breaks where a point is missing. */
function pathOf(points: ([number, number] | null)[]): string {
  return points
    .map((point, i) => {
      if (point === null) {
        return "";
      }
      const before = points[i - 1] ?? null;
      const [x, y] = point;
      return before === null
        ? `M${x} ${y}`
        : `l${x - before[0]} ${y - before[1]}`;
    })
    .join("");
}

/**
 * Draws the market the way a banknote is engraved: parallel lines, each at a fixed share
 * of the houses, so they crowd where houses agree and spread where they do not. `house`
 * holds one house's rate by time, and its line is then the bold one. Null until the bold
 * line has two readings to join.
 */
export function engrave(
  moments: MarketMoment[],
  house?: ReadonlyMap<number, number>,
): Engraving | null {
  const sampled = sample(moments);
  const start = sampled[0]?.t ?? 0;
  const end = sampled.at(-1)?.t ?? 0;

  const shares = Array.from({ length: FINE_LINES + 1 }, (_, line) =>
    sampled.map(({ rates }) => rateAt(rates, (line / FINE_LINES) * REACH)),
  );
  const [best = [], ...rest] = shares;
  const bold = house ? sampled.map(({ t }) => house.get(t) ?? null) : best;
  const fine = house ? shares : rest;

  const known = bold.filter((rate) => rate !== null);
  const first = known[0];
  const last = known.at(-1);
  if (first === undefined || last === undefined || known.length < 2) {
    return null;
  }

  const low = Math.min(...known, ...shares.flat());
  const high = Math.max(...known, ...shares.flat());
  const { width, height } = ENGRAVING;

  const x = (t: number) => Math.round(((t - start) / (end - start)) * width);
  const y = (rate: number) =>
    high === low
      ? height / 2
      : Math.round(height - ((rate - low) / (high - low)) * height);
  const draw = (line: (number | null)[]) =>
    pathOf(
      line.map((rate, i) =>
        rate === null ? null : [x((sampled[i] as MarketMoment).t), y(rate)],
      ),
    );

  return { bold: draw(bold), fine: fine.map(draw).join(""), first, last };
}
