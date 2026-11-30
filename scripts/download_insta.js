const fs = require('fs');
const https = require('https');
const path = require('path');

const outDir = path.resolve('public/images/instagram');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const basePath = 'C:/Users/Hxtreme/.gemini/antigravity/brain/e94290bb-bfa4-439b-bc4d-81040b6aa992/browser_sandbox/outputs';
const files = fs.readdirSync(basePath).filter(f => f.endsWith('.json'));

let allImages = [];

files.forEach(f => {
  try {
    const data = JSON.parse(fs.readFileSync(path.join(basePath, f), 'utf8'));
    if (data.value && Array.isArray(data.value.imgList)) {
      data.value.imgList.forEach(img => {
        if (img.src && (img.src.includes('fbcdn.net') || img.src.includes('cdninstagram.com'))) {
          if (!img.alt.includes('profile picture') && !img.src.includes('s150x150')) {
            allImages.push({ alt: img.alt, src: img.src });
          }
        }
      });
    }
  } catch (e) {
    console.error('Error parsing', f, e.message);
  }
});

// Also read step_4 to see if any image URLs exist
try {
  const step4 = JSON.parse(fs.readFileSync(path.join(basePath, 'step_4.json'), 'utf8'));
  console.log('step4 keys:', Object.keys(step4.value || {}));
} catch (e) {}

// Deduplicate
const unique = [];
const seen = new Set();
for (const item of allImages) {
  if (!seen.has(item.src)) {
    seen.add(item.src);
    unique.push(item);
  }
}

console.log('Total unique Instagram photos found:', unique.length);

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location, dest).then(resolve).catch(reject);
      }
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => {
          console.log('Downloaded:', dest, fs.statSync(dest).size, 'bytes');
          resolve();
        });
      });
    }).on('error', err => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  for (let i = 0; i < unique.length; i++) {
    const dest = path.join(outDir, `tj_insta_${i + 1}.jpg`);
    try {
      await download(unique[i].src, dest);
    } catch (e) {
      console.error('Failed to download', i + 1, e.message);
    }
  }
  console.log('Finished downloading all Instagram photos.');
}

run();
