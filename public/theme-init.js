(function () {
	const STORAGE_KEY = 'theme';
	let stored = null;
	try {
		stored = localStorage.getItem(STORAGE_KEY);
	} catch {
		/* Storage can be blocked; fall back to system preference. */
	}
	const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
	const theme = stored === 'light' || stored === 'dark' ? stored : prefersDark ? 'dark' : 'light';
	document.documentElement.dataset.theme = theme;
})();
