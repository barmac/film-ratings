import { stub } from 'sinon';
import assert from 'assert';

import { stubFilmWeb } from './helper.js';

import { getFilmWebRating } from '../src/filmweb.js';


describe('filmweb', function() {

  let fetch;

  afterEach(function() {
    fetch.restore();
  });


  it('should return rating', async function() {

    // given
    fetch = stubFilmWeb({
      searchHits: [ { id: 187, type: 'film', matchedTitle: 'Titanic' } ],
      ratings: { 187: { rate: 7.31287, count: 758572 } }
    });

    // when
    const rating = await getFilmWebRating('Titanic');

    // then
    assert.strictEqual(rating, '7.3');
  });


  it('should return rating of series', async function() {

    // given
    fetch = stubFilmWeb({
      searchHits: [ { id: 430668, type: 'serial', matchedTitle: 'Breaking Bad' } ],
      ratings: { 430668: { rate: 8.8, count: 400000 } }
    });

    // when
    const rating = await getFilmWebRating('Breaking Bad');

    // then
    assert.strictEqual(rating, '8.8');
  });


  it('should prefer most popular of same titles', async function() {

    // given
    fetch = stubFilmWeb({
      searchHits: [
        { id: 1281, type: 'film', matchedTitle: 'Wiedźmin' },
        { id: 724464, type: 'serial', matchedTitle: 'Wiedźmin' }
      ],
      ratings: {
        1281: { rate: 4.00124, count: 56615 },
        724464: { rate: 7.1, count: 200000 }
      }
    });

    // when
    const rating = await getFilmWebRating('Wiedźmin');

    // then
    assert.strictEqual(rating, '7.1');
  });


  describe('same title of film and series', function() {

    const searchHits = [
      { id: 30571, type: 'film', matchedTitle: 'Harry Potter' },
      { id: 10033772, type: 'serial', matchedTitle: 'Harry Potter' }
    ];

    const film = { rate: 7.5, count: 500000 };
    const series = { rate: 8.1, count: 100 };


    it('should return rating of given kind', async function() {

      // given
      fetch = stubFilmWeb({ searchHits, ratings: { 30571: film, 10033772: series } });

      // then
      assert.strictEqual(await getFilmWebRating('Harry Potter', 'series'), '8.1');
      assert.strictEqual(await getFilmWebRating('Harry Potter', 'film'), '7.5');
    });


    it('should not use rating of other kind if not rated', async function() {

      // given
      fetch = stubFilmWeb({ searchHits, ratings: { 30571: film } });

      // then
      assert.strictEqual(await getFilmWebRating('Harry Potter', 'series'), null);
    });


    it('should use other kind if it is the only match', async function() {

      // given
      fetch = stubFilmWeb({ searchHits: searchHits.slice(0, 1), ratings: { 30571: film } });

      // then
      assert.strictEqual(await getFilmWebRating('Harry Potter', 'series'), '7.5');
    });

  });


  it('should ignore case, punctuation and diacritics', async function() {

    // given
    fetch = stubFilmWeb({
      searchHits: [ { id: 1, type: 'film', matchedTitle: 'Amélie: The Queen\'s Cut' } ],
      ratings: { 1: { rate: 8, count: 1 } }
    });

    // when
    const rating = await getFilmWebRating('Amelie – the Queen’s cut');

    // then
    assert.strictEqual(rating, '8.0');
  });


  it('should return null if only unrelated titles are found', async function() {

    // given
    fetch = stubFilmWeb({
      searchHits: [
        { id: 99098, type: 'film', matchedTitle: 'The Life Aquatic with Steve Zissou' },
        { id: 30, type: 'person' }
      ],
      ratings: { 99098: { rate: 6.9728, count: 24083 } }
    });

    // when
    const rating = await getFilmWebRating('asdkjhqwezz');

    // then
    assert.strictEqual(rating, null);
  });


  it('should return null if title is not rated', async function() {

    // given
    fetch = stubFilmWeb({
      searchHits: [ { id: 1, type: 'film', matchedTitle: 'Titanic' } ]
    });

    // when
    const rating = await getFilmWebRating('Titanic');

    // then
    assert.strictEqual(rating, null);
  });


  it('should encode title in search URL', async function() {

    // given
    fetch = stubFilmWeb();

    // when
    await getFilmWebRating('Love & Basketball #1');

    // then
    const { searchParams } = new URL(fetch.firstCall.args[0]);

    assert.strictEqual(searchParams.get('query'), 'Love & Basketball #1');
  });


  it('should return null if request fails', async function() {

    // given
    const logError = stub(console, 'error');
    fetch = stub(globalThis, 'fetch').resolves(new Response('', { status: 500 }));

    // when
    const rating = await getFilmWebRating('Titanic').finally(() => logError.restore());

    // then
    assert.strictEqual(rating, null);
    assert.ok(logError.calledOnce);
  });

});
