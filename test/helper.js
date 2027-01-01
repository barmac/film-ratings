import { stub } from 'sinon';

const SEARCH_PATH = '/api/v1/live/search';

/**
 * Stub global `fetch` with a fake FilmWeb API.
 *
 * @param {object} options
 * @param {object[]} [options.searchHits]
 * @param {Record<string, { rate: number, count: number }>} [options.ratings] ratings by ID
 */
export function stubFilmWeb({ searchHits = [], ratings = {} } = {}) {
  return stub(globalThis, 'fetch').callsFake(async url => {
    const { pathname } = new URL(url);

    if (pathname === SEARCH_PATH) {
      return Response.json({ total: searchHits.length, searchHits });
    }

    const [ , id ] = /^\/api\/v1\/film\/(\d+)\/rating$/.exec(pathname);

    return ratings[id] ? Response.json(ratings[id]) : new Response(null, { status: 204 });
  });
}
