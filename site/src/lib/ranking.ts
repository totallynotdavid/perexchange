import type { Latest } from "./data.ts";
import { houseSite, quoteHouse } from "./houses.ts";
import { rank, rateFor, type Side } from "./market.ts";

interface RankedHouse {
  house: string;
  site: string | null;
  /** Soles for one dollar. */
  rate: number;
  timestamp: string;
}

interface Ranking {
  generated_at: string;
  /** For someone who buys dollars: the house that charges least comes first. */
  buy_dollars: RankedHouse[];
  /** For someone who sells dollars: the house that pays most comes first. */
  sell_dollars: RankedHouse[];
}

/** The order of the home page, for a program that wants the answer and not the rules. */
export function rankingOf(latest: Latest): Ranking {
  const ranked = (side: Side) =>
    rank(latest.rates, side, latest.generated_at).map((quote) => ({
      house: quoteHouse(quote),
      site: houseSite(quote),
      rate: rateFor(quote, side),
      timestamp: quote.timestamp,
    }));

  return {
    generated_at: latest.generated_at,
    buy_dollars: ranked("buy"),
    sell_dollars: ranked("sell"),
  };
}
