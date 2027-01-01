# film-ratings

A web browser extension which displays FilmWeb ratings on HBO Max and Netflix.

## Installation

Download the extension from [Chrome Web Store](https://chrome.google.com/webstore/detail/film-ratings/gbpjlnljknajfeloegmineklgmlnoipf) or [Firefox Add-Ons website](https://addons.mozilla.org/en-US/firefox/addon/film-ratings/) or build it manually and add to your browser.

```sh
npm install
npm run build
```

## Development

You need [Node.js](https://nodejs.org/) 22.22 or newer. Install dependencies, then lint, test and build the project:

```sh
npm install
npm run all
```

The build output is in `dist`, and the package ready for upload to the stores in `artifacts`. Run `npm run lint:ext` to validate the extension against the rules of Firefox Add-Ons.

### Chrome

Use _load unpacked extension_ option available in [chrome://extensions](chrome://extensions) tab and select the project directory. Chrome 121 or newer is required. Rebuild and refresh extension after code changes.

### Firefox

Run `npm start` to test extension locally with [`web-ext`](https://github.com/mozilla/web-ext). Firefox 140 or newer is required.

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

Please make sure to update tests as appropriate.

## License

[MIT](./LICENSE)
