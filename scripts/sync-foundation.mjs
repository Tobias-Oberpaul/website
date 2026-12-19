/**
 * Copies the generated Foundation tokens into the site.
 * The design system is not part of this repository, so the site keeps a copy in
 * src/styles/foundation.css. Run after every Foundation build: npm run sync:foundation
 */
import { copyFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../Design-System/Foundation/dist/foundation.css', import.meta.url));
const target = fileURLToPath(new URL('../src/styles/foundation.css', import.meta.url));

if (!existsSync(source)) {
	console.error(`Not found: ${source}\nBuild the Foundation first: cd Design-System/Foundation && npm run build`);
	process.exit(1);
}
copyFileSync(source, target);
console.log(`Copied ${source}\n    to ${target}`);
