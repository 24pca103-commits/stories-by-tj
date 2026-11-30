const https = require('https');

const pages = [
  'https://www.pexels.com/video/traditional-indian-wedding-couple-walking-outdoors-40474721/',
  'https://www.pexels.com/video/portrait-of-an-indian-bride-during-a-traditional-ceremony-12597431/',
  'https://www.pexels.com/video/traditional-south-indian-wedding-ritual-elements-35011906/'
];

function checkPage(url) {
  https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, res => {
    let d = '';
    res.on('data', c => d += c);
    res.on('end', () => {
      // Find video file URLs (download link or source)
      const matches = d.match(/https:\/\/[^\s"']+\.mp4[^\s"']*/g);
      console.log('Matches for', url, ':');
      if (matches) {
        matches.slice(0, 5).forEach(m => console.log('  ', m));
      } else {
        console.log('  None');
      }
    });
  });
}

checkPage(pages[0]);
checkPage(pages[1]);
