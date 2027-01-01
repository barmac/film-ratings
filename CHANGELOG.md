# Changelog

All notable changes to [film-ratings](https://github.com/barmac/film-ratings) are documented here. We use [semantic versioning](http://semver.org/) for releases.

## Unreleased

___Note:__ Yet to be released changes appear here._

* `FEAT`: add icon
* `FEAT`: support HBO Max ([#2](https://github.com/barmac/film-ratings/issues/2))
* `FEAT`: migrate to Manifest V3; requires Chrome 121 or Firefox 140
* `FIX`: fetch ratings from FilmWeb API as they are no longer part of the search page ([#3](https://github.com/barmac/film-ratings/issues/3))
* `FIX`: show rating only if the title matches, and prefer the same kind (HBO Max only) and the most popular of same titles
* `CHORE`: drop support for discontinued HBO Go
* `CHORE`: update dependencies, use ES modules and ESLint flat config

## 0.2.0

* `FEAT`: add blur filter to films with rating less than 6/10

## 0.1.1

* `FIX`: fix style directory in manifest

## 0.1.0

* `FEAT`: initial version
