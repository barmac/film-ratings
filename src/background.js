import browser from 'webextension-polyfill';

import { getFilmWebRating } from './filmweb.js';

browser.runtime.onMessage.addListener(fetchRating);

async function fetchRating(message) {
  if (message.type !== 'getRating') {
    return;
  }

  const { title, kind } = message;

  // same title can be used by a film and a series
  const key = kind ? `${kind}:${title}` : title;

  let rating = await getSavedRating(key);

  if (rating) {
    return rating;
  }

  rating = await getFilmWebRating(title, kind);

  if (rating) {
    await saveRating(key, rating);
  }

  return rating;
}

async function getSavedRating(key) {
  let data;
  try {
    data = await browser.storage.local.get(key);
    return data && data[key] && data[key].rating;
  } catch (error) {
    console.error('unable to get rating: ', error);
    return null;
  }
}

function saveRating(key, rating) {
  return browser.storage.local.set({ [key]: { rating } });
}
