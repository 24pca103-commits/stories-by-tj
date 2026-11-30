const https = require('https');

https.get('https://www.pexels.com/search/temple%20jewellery/', { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, res => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    const titles = d.match(/alt=\"([^\"]*gold[^\"]*|jewel[^\"]*)\"/gi);
    console.log('Alt texts:', titles ? titles.slice(0, 10) : 'None');
    const imgs = d.match(/https:\/\/images\.pexels\.com\/photos\/\d+\/[^"'\s]+/g);
    console.log('Images:', imgs ? [...new Set(imgs)].slice(0, 5) : 'None');
  });
});
