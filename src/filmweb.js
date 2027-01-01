const API_URL = 'https://www.filmweb.pl/api/v1';

const SEARCH_LIMIT = 6;

const RATED_TYPES = [ 'film', 'serial', 'tvshow' ];

/**
 * Get FilmWeb rating of a film or a series with given title.
 *
 * @param {string} title
 *
 * @return {Promise<string|null>}
 */
export async function getFilmWebRating(title) {
  try {
    const ids = await findIds(title);
    const ratings = (await Promise.all(ids.map(fetchRating))).filter(isRated);

    if (!ratings.length) {
      return null;
    }

    // titles are not unique, so assume that the most popular one is meant
    const { rate } = ratings.reduce((best, rating) => rating.count > best.count ? rating : best);

    return rate.toPrecision(2);
  } catch (error) {
    console.error('Unable to fetch rating: ', error);
  }

  return null;
}

async function findIds(title) {
  const query = encodeURIComponent(title);
  const result = await fetchJSON(`${API_URL}/live/search?query=${query}&pageSize=${SEARCH_LIMIT}`);

  // the search is fuzzy and returns unrelated hits if there is no match
  const expectedTitle = normalizeTitle(title);

  return (result?.searchHits || [])
    .filter(({ type, matchedTitle }) => {
      return RATED_TYPES.includes(type) && normalizeTitle(matchedTitle) === expectedTitle;
    })
    .map(({ id }) => id);
}

/**
 * Despite its name, the endpoint serves ratings of series too.
 */
function fetchRating(id) {
  return fetchJSON(`${API_URL}/film/${id}/rating`);
}

function isRated(rating) {
  return Boolean(rating?.rate);
}

/**
 * Ignore case, diacritics, punctuation and whitespace.
 */
function normalizeTitle(title = '') {
  return title
    .normalize('NFD')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');
}

async function fetchJSON(url) {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`${url} responded with ${res.status}`);
  }

  // no content, e.g. for titles without rating
  if (res.status === 204) {
    return null;
  }

  return res.json();
}
