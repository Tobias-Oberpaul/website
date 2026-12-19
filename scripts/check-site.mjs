/**
 * Runs the Foundation product check (target size R-03, attaching R-12) on every built page.
 * Needs a build (npm run build) and the Foundation with Playwright installed
 * (cd Design-System/Foundation && npm install && npm run setup:browser).
 *
 *   npm run check:product
 */
import { spawn } from 'node:child_process';
import { createReadStream, existsSync, readdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from '../astro.config.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const foundation = join(root, 'Design-System/Foundation');
const base = (config.base ?? '/').replace(/\/$/, '');

if (!existsSync(dist)) {
	console.error('No build found. Run: npm run build');
	process.exit(2);
}
if (!existsSync(join(foundation, 'node_modules/playwright'))) {
	console.error('Foundation checks are not installed. Run: cd Design-System/Foundation && npm install && npm run setup:browser');
	process.exit(2);
}

// small static server for dist/ under the base path, like GitHub Pages
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };
const server = createServer((request, response) => {
	const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
	let file = path.startsWith(`${base}/`) ? join(dist, normalize(path.slice(base.length))) : '';
	if (file && existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
	if (!file || !file.startsWith(dist) || !existsSync(file)) {
		response.writeHead(404).end();
		return;
	}
	response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
	createReadStream(file).pipe(response);
});
await new Promise((resolve) => server.listen(0, resolve));
const { port } = server.address();

const pages = [];
const walk = (dir) => {
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const path = join(dir, entry.name);
		if (entry.isDirectory()) walk(path);
		else if (entry.name === 'index.html' && dir !== dist) pages.push(relative(dist, dir));
	}
};
// the root page only forwards to a language
walk(dist);
const urls = pages.map((page) => `http://localhost:${port}${base}/${page}/`);

const check = spawn('node', ['scripts/check-product.mjs', ...urls, '--widths', '1280,390'], { cwd: foundation, stdio: 'inherit' });
const code = await new Promise((resolve) => check.on('exit', resolve));
server.close();
process.exit(code ?? 1);
