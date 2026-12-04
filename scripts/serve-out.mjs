// Check the built site (out/) before uploading it: serves the folder the way
// the nginx on pioneeruae.com should (try_files $uri $uri.html $uri/ =404,
// error_page 404 /404.html). No packages needed.
//
//   npm run build
//   node scripts/serve-out.mjs            -> http://localhost:8080
//   node scripts/serve-out.mjs out 8081   (folder, port)
//
// Note: a build made without .env files sends bookings to the LIVE workshop
// system. Browse and click around, but do not submit the forms.
import http from 'http';
import fs from 'fs';
import path from 'path';

const root = path.resolve(process.argv[2] || 'out');
const port = Number(process.argv[3] || 8080);
if (!fs.existsSync(path.join(root, 'index.html'))) {
  console.error(`No index.html in ${root}. Run "npm run build" first.`);
  process.exit(1);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.mp4': 'video/mp4',
};
const isFile = (p) => { try { return fs.statSync(p).isFile() ? p : null; } catch { return null; } };

http.createServer((req, res) => {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { res.writeHead(400); return res.end(); }
  const target = path.join(root, path.normalize(urlPath));
  if (!target.startsWith(root)) { res.writeHead(403); return res.end(); }
  let file = isFile(target) || isFile(`${target}.html`) || isFile(path.join(target, 'index.html'));
  let status = 200;
  if (!file) { file = isFile(path.join(root, '404.html')); status = 404; }
  if (!file) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(status, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(port, () => console.log(`Serving ${root} on http://localhost:${port} (Ctrl+C to stop)`));
