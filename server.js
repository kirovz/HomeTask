const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 8080;
const SITE_DIR = path.join(__dirname, 'site');

const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};
const dataPath = path.join(__dirname, 'data', 'data.txt');
const content = fs.readFileSync(dataPath, "utf-8");

const out1Path = path.join(__dirname, 'data', 'out-1.txt');
const out2Path = path.join(__dirname, 'data', 'out-2.txt');

const chetnoe = content.split(" ").filter((num) => num % 2 === 0).join(" ");
const stepen = content.split(" ").map((num) => num ** 3).join(" ") ;

fs.writeFileSync(out1Path, chetnoe, 'utf-8');
fs.writeFileSync(out2Path, stepen, 'utf-8');

http.createServer((req, res) => {
    const urlPath = req.url === '/' ? '/index.html' : req.url;

    // 1. Нормализация пути
    const safePath = path.normalize(urlPath).replace(/^(\.\.[\/\\])+/, '');
    const filePath = path.join(SITE_DIR, safePath);

    // 2. Защита от выхода из site/
    if (!filePath.startsWith(SITE_DIR)) {
        res.writeHead(403);
        return res.end('Forbidden');
    }

    const ext = path.extname(filePath);
    const mimeType = mimeTypes[ext] || 'application/octet-stream';

    // 3. Асинхронное чтение
    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(404);
            return res.end('Not Found');
        }

        res.writeHead(200, { 'Content-Type': mimeType });
        res.end(data);
    });

}).listen(PORT, () => {
    console.log(`HTTP server started on port ${PORT}`);
});
