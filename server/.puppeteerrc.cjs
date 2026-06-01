const {join} = require('path');

/**
 * @type {import("puppeteer").Configuration}
 */
module.exports = {
  // Changes the cache location for Puppeteer to be inside the project folder
  // so that Render includes it in the final build output.
  cacheDirectory: join(__dirname, '.cache', 'puppeteer'),
};
