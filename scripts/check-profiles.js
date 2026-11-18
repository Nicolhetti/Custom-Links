// Validates every src/routes/*/profile.js so typos fail the build with a clear message.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const exists = (p) => fs.existsSync(path.join('static', p));

/** @returns {string[]} human-readable problems (empty = valid) */
export function check(p) {
	const errs = [];
	const need = (ok, msg) => ok || errs.push(msg);

	need(p?.name && typeof p.name === 'string', '"name" debe ser un texto');
	need(p?.avatar && typeof p.avatar === 'string', '"avatar" debe ser una URL');
	need(Array.isArray(p?.links) && p.links.length > 0, '"links" debe tener al menos un link');

	const seen = new Set();
	(Array.isArray(p?.links) ? p.links : []).forEach((l, i) => {
		const at = `links[${i}] (${l?.label ?? '?'})`;
		need(l?.label, `${at}: falta "label"`);
		try {
			new URL(l?.url);
		} catch {
			errs.push(`${at}: "url" no es válida (¿falta https://?)`);
		}
		need(!seen.has(l?.url), `${at}: la url está repetida`);
		seen.add(l?.url);
		need(
			exists(`/images/icons/${l?.icon}.svg`),
			`${at}: el icono "${l?.icon}" no existe en static/images/icons/`
		);
	});
	for (const [k, f] of Object.entries(p?.sounds ?? {}))
		need(exists(f), `sounds.${k}: no existe static${f}`);
	return errs;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
	let failed = false;
	for (const dir of fs.readdirSync('src/routes')) {
		const file = path.join('src/routes', dir, 'profile.js');
		if (!fs.existsSync(file)) continue;
		const errs = check((await import(pathToFileURL(path.resolve(file)))).default);
		if (errs.length) {
			failed = true;
			console.error(`\n✖ ${file}\n${errs.map((e) => `  - ${e}`).join('\n')}`);
		}
	}
	if (failed) process.exit(1);
	console.log('✔ perfiles válidos');
}
