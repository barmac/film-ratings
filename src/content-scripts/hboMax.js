import { setupRatings } from './common.js';
import { parseTitle } from './hboMaxTitle.js';

// Tiles which link to a video directly are limited to the "continue watching" rail.
// Otherwise, we would rate single episodes and trailers.
const itemSelectors = [
  'a[data-testid$="_tile"][href*="/movie/"]',
  'a[data-testid$="_tile"][href*="/show/"]',
  '[data-testid*="continue-watching"] a[data-testid$="_tile"]'
].map(selector => `${selector} [data-testid$="_tileImage"]`);

setupRatings({ itemSelectors, getTitle });

function getTitle(item) {
  return parseTitle(item.closest('a').getAttribute('aria-label'));
}
