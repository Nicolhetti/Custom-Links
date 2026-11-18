import { test } from 'node:test';
import assert from 'node:assert/strict';
import { check } from './check-profiles.js';

const ok = {
	name: 'A',
	avatar: 'https://x/y.png',
	links: [{ label: 'GH', url: 'https://github.com/a', icon: 'github' }]
};

test('valid profile passes', () => assert.deepEqual(check(ok), []));

test('reports typos clearly', () => {
	const bad = {
		...ok,
		links: [
			{ label: 'GH', url: 'github.com/a', icon: 'githab' },
			{ label: 'GH2', url: 'github.com/a', icon: 'github' }
		]
	};
	const errs = check(bad).join('\n');
	assert.match(errs, /url" no es válida/);
	assert.match(errs, /icono "githab" no existe/);
	assert.match(errs, /repetida/);
});

test('missing links', () => assert.ok(check({ name: 'A', avatar: 'x' }).length > 0));
