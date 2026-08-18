const https = require('https');
const fs = require('fs');
const path = require('path');

const items = [
  ['litany-of-sable', '2548635'],
  ['lurid-pact', '2547783'],
  ['harlequin-crest', '609820'],
  ['tyraels-might', '1901484'],
  ['ring-of-starless-skies', '1306338'],
  ['footfalls-waning-world', '2549170'],
  ['heralds-morningstar', '2420785'],
  ['argent-veil', '2429563'],
  ['griswolds-opus', '2420780'],
  ['crown-of-lucion', '1944475'],
];

const dir = path.join(__dirname, '..', 'icons', 'items');
fs.mkdirSync(dir, { recursive: true });

function resolveUrl(url, base) {
  if (url.startsWith('http')) return url;
  return new URL(url, base).href;
}

function get(url, base = 'https://www.wowhead.com/') {
  return new Promise((resolve, reject) => {
    https.get(resolveUrl(url, base), { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return get(res.headers.location, resolveUrl(url, base)).then(resolve).catch(reject);
      }
      let body = '';
      res.on('data', (chunk) => (body += chunk));
      res.on('end', () => resolve(body));
    }).on('error', reject);
  });
}

function save(url, out, base = 'https://www.wowhead.com/') {
  return new Promise((resolve, reject) => {
    https.get(resolveUrl(url, base), { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return save(res.headers.location, out, resolveUrl(url, base)).then(resolve).catch(reject);
      }
      const stream = fs.createWriteStream(out);
      res.pipe(stream);
      stream.on('finish', () => resolve(out));
    }).on('error', reject);
  });
}

async function findId(name) {
  const query = name.replace(/-/g, ' ');
  const html = await get(`https://www.wowhead.com/diablo-4/search?q=${encodeURIComponent(query)}`);
  const match = html.match(new RegExp(`diablo-4/item/${name}-(\\d+)`));
  return match ? match[1] : null;
}

(async () => {
  for (const [name, fallbackId] of items) {
    let id = fallbackId;
    const pageUrl = `https://www.wowhead.com/diablo-4/item/${name}-${id}`;
    let html = await get(pageUrl);
    let icon = html.match(/https:\/\/wow\.zamimg\.com\/d4\/d4\/texture\/hash\/\d+\/\d+\.webp/);

    if (!icon) {
      const found = await findId(name);
      if (found) {
        id = found;
        html = await get(`https://www.wowhead.com/diablo-4/item/${name}-${id}`);
        icon = html.match(/https:\/\/wow\.zamimg\.com\/d4\/d4\/texture\/hash\/\d+\/\d+\.webp/);
      }
    }

    if (!icon) {
      console.log('MISS', name);
      continue;
    }

    const out = path.join(dir, `${name}.webp`);
    await save(icon[0], out);
    console.log('OK', name, icon[0]);
  }
})();
