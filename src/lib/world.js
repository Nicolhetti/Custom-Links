import { track } from './track.js';

/**
 * Svelte action for a world's root element.
 * - `[data-link]`: hover/click sounds (profile.sounds) + click tracking.
 * - `[data-sound]`: sounds only (e.g. a button that opens a submenu).
 */
export function world(node, profile) {
	const audio = Object.fromEntries(
		Object.entries(profile.sounds ?? {}).map(([name, src]) => [name, new Audio(src)])
	);
	const play = (name) => {
		const a = audio[name];
		if (!a) return;
		a.currentTime = 0;
		a.play().catch(() => {}); // autoplay policy: ignore until the user interacts
	};
	const target = (e) => e.target.closest('[data-link], [data-sound]');

	/** @param {MouseEvent} e */
	const onover = (e) => {
		const a = target(e);
		if (a && !a.contains(/** @type {Node} */ (e.relatedTarget))) play('hover'); // = mouseenter
	};
	/** @param {FocusEvent} e */
	const onfocusin = (e) => {
		const a = target(e);
		if (a && !a.matches(':hover')) play('hover'); // keyboard selection; mouse already played it
	};
	/** @param {MouseEvent} e */
	const onclick = (e) => {
		const a = target(e);
		if (!a) return;
		play('click');
		if (a.hasAttribute('data-link')) track(a.textContent.trim(), profile.name);
	};

	node.addEventListener('mouseover', onover);
	node.addEventListener('focusin', onfocusin);
	node.addEventListener('click', onclick);
	return {
		destroy() {
			node.removeEventListener('mouseover', onover);
			node.removeEventListener('focusin', onfocusin);
			node.removeEventListener('click', onclick);
		}
	};
}
