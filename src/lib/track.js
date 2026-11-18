/** Send a link click to whichever analytics script is loaded. */
export function track(label, profileName) {
	window.gtag?.('event', 'link_click', {
		event_category: 'engagement',
		event_label: label,
		profile: profileName
	});
	window.plausible?.('Link Click', { props: { link: label, profile: profileName } });
	window.umami?.track('link-click', { link: label, profile: profileName });
}
