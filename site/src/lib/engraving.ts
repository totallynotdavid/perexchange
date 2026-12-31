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
  /** The best rate over time. */
  best: string;
  /** Every other line, as one path. */
  fine: string;
  first: { t: number; rate: number };
  last: { t: number; rate: number };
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

function pathOf(points: [number, number][]): string {
  return points
    .map(([x, y], i) => {
      const before = points[i - 1];
      return before === undefined
        ? `M${x} ${y}`
        : `l${x - before[0]} ${y - before[1]}`;
    })
    .join("");
}

/**
 * Draws the market the way a banknote is engraved: parallel lines, each at a fixed share
 * of the houses, so they crowd where houses agree and spread where they do not. Null
 * until there are two readings to join.
 */
export function engrave(moments: MarketMoment[]): Engraving | null {
  const sampled = sample(moments);
  const first = sampled[0];
  const last = sampled.at(-1);
  if (first === undefined || last === undefined || first === last) {
    return null;
  }

  const lines = Array.from({ length: FINE_LINES + 1 }, (_, line) =>
    sampled.map(({ rates }) => rateAt(rates, (line / FINE_LINES) * REACH)),
  );
  const low = Math.min(...lines.flat());
  const high = Math.max(...lines.flat());
  const { width, height } = ENGRAVING;

  const x = (t: number) =>
    Math.round(((t - first.t) / (last.t - first.t)) * width);
  const y = (rate: number) =>
    high === low
      ? height / 2
      : Math.round(height - ((rate - low) / (high - low)) * height);
  const paths = lines.map((line) =>
    pathOf(line.map((rate, i) => [x((sampled[i] as MarketMoment).t), y(rate)])),
  );

  const rateOf = (moment: MarketMoment) => moment.rates[0] as number;
  return {
    best: paths[0] as string,
    fine: paths.slice(1).join(""),
    first: { t: first.t, rate: rateOf(first) },
    last: { t: last.t, rate: rateOf(last) },
  };
}
