const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  try {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto('https://curvedconcrete.com', { waitUntil: 'networkidle' });
    const text = await page.evaluate(() => document.body.innerText);
    const images = await page.evaluate(() => Array.from(document.querySelectorAll('img')).map(img => img.src));
    fs.writeFileSync('scraped_data.txt', text + '\n\nImages:\n' + images.join('\n'));
    await browser.close();
    console.log('Scraped successfully');
  } catch (error) {
    console.error('Error scraping:', error);
  }
})();
