// Wakes a server that sleeps when idle, so a web app opened later answers sooner.
// Site config: params.warmUp = "https://…" (a cheap GET that allows this origin).
// Built by partials/warm-up.html.

declare const WARM_UP_URL: string;

const KEY = "warm-up-at";
const EVERY = 4 * 60 * 1000; // a reader moving between pages pings once, not per page

function lastPing(): number {
	try {
		return Number(localStorage.getItem(KEY)) || 0;
	} catch {
		return 0; // storage blocked: ping on every page
	}
}

if (Date.now() - lastPing() > EVERY) {
	try {
		localStorage.setItem(KEY, String(Date.now()));
	} catch {
		// storage blocked
	}
	// Nobody waits for the answer, and a failure changes nothing on the page.
	fetch(WARM_UP_URL, { credentials: "omit", referrerPolicy: "origin" }).catch(() => {});
}
