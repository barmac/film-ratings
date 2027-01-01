import assert from 'assert';

import { parseTitle } from '../src/content-scripts/hboMaxTitle.js';


describe('hboMaxTitle', function() {

  it('should parse title of film or series', function() {

    // given
    const label = '\u2066\u2068\u2068Noc. Dzień\u2069\u2069. \u20681 z 20\u2069. \u2068Top Ten\u2069\u2069';

    // then
    assert.strictEqual(parseTitle(label), 'Noc. Dzień');
  });


  it('should parse title of started film', function() {

    // given
    const label = '\u2066\u2068Oglądaj \u2068\u2068Titanic\u2069\u2069\u2069. \u20681 z 7\u2069. ' +
      '\u2068Pozostało \u20681 godzina\u2069\u2069\u2069';

    // then
    assert.strictEqual(parseTitle(label), 'Titanic');
  });


  it('should parse title of series from episode', function() {

    // given
    const label = '\u2066\u2068Oglądaj \u2068\u2068Rick i Morty\u2069. Sezon 1, odcinek 1: ' +
      '\u2068Pilot\u2069\u2069\u2069. \u20683 z 7\u2069\u2069';

    // then
    assert.strictEqual(parseTitle(label), 'Rick i Morty');
  });


  it('should return null if there is no title', function() {
    assert.strictEqual(parseTitle(null), null);
    assert.strictEqual(parseTitle('Titanic'), null);
  });

});
