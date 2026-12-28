import type { APIRoute } from "astro";

import { loadLatest } from "../../lib/load.ts";
import { rankingOf } from "../../lib/ranking.ts";

export const prerender = false;

export const GET: APIRoute = async () => {
  const ranking = rankingOf(await loadLatest());
  return new Response(JSON.stringify(ranking, null, 1) + "\n", {
    headers: { "Content-Type": "application/json" },
  });
};
