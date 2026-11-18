/** Loads one analytics script (Umami > Plausible > GA) based on VITE_* env vars. Prod only. */
export function loadAnalytics() {
	const env = import.meta.env;
	if (!env.PROD) return;

	const add = (src, attrs = {}) => {
		const s = document.createElement('script');
		s.defer = true;
		s.src = src;
		for (const [k, v] of Object.entries(attrs)) s.setAttribute(k, v);
		document.head.append(s);
	};

	if (env.VITE_UMAMI_WEBSITE_ID) {
		add(env.VITE_UMAMI_SRC || 'https://analytics.umami.is/script.js', {
			'data-website-id': env.VITE_UMAMI_WEBSITE_ID
		});
	} else if (env.VITE_PLAUSIBLE_DOMAIN) {
		add('https://plausible.io/js/script.js', { 'data-domain': env.VITE_PLAUSIBLE_DOMAIN });
	} else if (env.VITE_GA_MEASUREMENT_ID) {
		window.dataLayer = [];
		window.gtag = function () {
			window.dataLayer.push(arguments); // gtag needs the real `arguments` object
		};
		window.gtag('js', new Date());
		window.gtag('config', env.VITE_GA_MEASUREMENT_ID, {
			anonymize_ip: true,
			cookie_flags: 'SameSite=None;Secure'
		});
		add(`https://www.googletagmanager.com/gtag/js?id=${env.VITE_GA_MEASUREMENT_ID}`);
	}
}
