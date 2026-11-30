const https = require('https');

https.get('https://raw.githubusercontent.com/pcakhilnadh/SethuWedsAkhil/master/client/src/App.tsx', res => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    const lines = d.split('\n');
    lines.forEach(l => {
      if (l.toLowerCase().includes('video') || l.toLowerCase().includes('mp4')) {
        console.log('App.tsx line:', l.trim());
      }
    });
  });
});
