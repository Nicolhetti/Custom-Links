/**
 * Svelte action for a flat menu: selection = focus. ↑/↓ move between `[data-link]`
 * items (wrapping), hovering selects, and the first item starts selected.
 */
export function menu(node) {
	const items = () => [...node.querySelectorAll('[data-link]')];

	/** @param {KeyboardEvent} e */
	const onkeydown = (e) => {
		const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
		if (!step || e.altKey || e.ctrlKey || e.metaKey) return;
		e.preventDefault();
		const list = items();
		const i = list.indexOf(/** @type {HTMLElement} */ (document.activeElement));
		list[i < 0 ? 0 : (i + step + list.length) % list.length]?.focus();
	};
	/** @param {MouseEvent} e */
	const onover = (e) =>
		/** @type {HTMLElement | null} */ (
			/** @type {HTMLElement} */ (e.target).closest('[data-link]')
		)?.focus();

	window.addEventListener('keydown', onkeydown);
	node.addEventListener('mouseover', onover);
	items()[0]?.focus();
	return {
		destroy() {
			window.removeEventListener('keydown', onkeydown);
			node.removeEventListener('mouseover', onover);
		}
	};
}
