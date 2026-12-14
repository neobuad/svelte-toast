import { get } from 'svelte/store';
import { pauseToast, resumeToast, toasts } from '../toast';

const held = new Set<number>();

function pauseAll(): void {
	for (const toast of get(toasts)) {
		if (toast.paused) continue;
		pauseToast(toast.id);
		held.add(toast.id);
	}
}

function resumeAll(): void {
	for (const id of held) resumeToast(id);
	held.clear();
}

function onVisibilityChange(): void {
	if (document.hidden) pauseAll();
	else resumeAll();
}

/**
 * Keep toasts from expiring while the tab is in the background.
 * Returns a teardown that resumes whatever is still held.
 */
export function pauseWhenHidden(): () => void {
	if (document.hidden) pauseAll();
	document.addEventListener('visibilitychange', onVisibilityChange);
	return () => {
		document.removeEventListener('visibilitychange', onVisibilityChange);
		resumeAll();
	};
}
