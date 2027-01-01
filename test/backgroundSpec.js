import assert from 'assert';

import { stubFilmWeb } from './helper.js';


describe('background', function() {

  let fetch, handleMessage, store;

  before(async function() {

    // webextension-polyfill re-exports an existing `browser` global,
    // but only if it detects an extension context via `chrome`
    globalThis.chrome = globalThis.browser = {
      runtime: {
        id: 'test',
        onMessage: {
          addListener: listener => { handleMessage = listener; }
        }
      },
      storage: {
        local: {
          get: async key => key in store ? { [key]: store[key] } : {},
          set: async items => { Object.assign(store, items); }
        }
      }
    };

    await import('../src/background.js');
  });

  after(function() {
    delete globalThis.browser;
    delete globalThis.chrome;
  });

  beforeEach(function() {
    store = {};
    fetch = stubFilmWeb({
      searchHits: [ { id: 187, type: 'film', matchedTitle: 'Titanic' } ],
      ratings: { 187: { rate: 7.31287, count: 758572 } }
    });
  });

  afterEach(function() {
    fetch.restore();
  });


  it('should fetch and save rating', async function() {

    // when
    const rating = await handleMessage({ type: 'getRating', title: 'Titanic' });

    // then
    assert.strictEqual(rating, '7.3');
    assert.deepStrictEqual(store, { Titanic: { rating: '7.3' } });
  });


  it('should return saved rating without fetching', async function() {

    // given
    store = { Titanic: { rating: '9.1' } };

    // when
    const rating = await handleMessage({ type: 'getRating', title: 'Titanic' });

    // then
    assert.strictEqual(rating, '9.1');
    assert.ok(fetch.notCalled);
  });


  it('should save ratings of film and series separately', async function() {

    // given
    store = { 'series:Titanic': { rating: '9.1' } };

    // when
    const rating = await handleMessage({ type: 'getRating', title: 'Titanic', kind: 'film' });

    // then
    assert.strictEqual(rating, '7.3');
    assert.deepStrictEqual(store, {
      'series:Titanic': { rating: '9.1' },
      'film:Titanic': { rating: '7.3' }
    });
  });


  it('should ignore unknown messages', async function() {

    // when
    const result = await handleMessage({ type: 'unknown' });

    // then
    assert.strictEqual(result, undefined);
    assert.ok(fetch.notCalled);
  });

});
