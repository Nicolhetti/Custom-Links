// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	// analytics globals injected by third-party scripts
	interface Window {
		dataLayer: any[];
		gtag: (...args: any[]) => void;
		plausible: (...args: any[]) => void;
		umami: { track: (...args: any[]) => void };
	}
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
