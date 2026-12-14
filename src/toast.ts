import { writable, type Readable } from 'svelte/store';

export type ToastKind = 'info' | 'success' | 'error';

export interface ToastOptions {
	kind?: ToastKind;
	duration?: number;
}

export interface Toast {
	id: number;
	message: string;
	kind: ToastKind;
	/** Milliseconds left before auto-dismiss; frozen while paused. */
	remaining: number;
	/** True while hovered or focused. */
	paused: boolean;
}

/** Handle returned by the host's timer implementation (DOM or Node). */
export type TimerHandle = ReturnType<typeof setTimeout>;

const DEFAULT_DURATION = 5000;
const timers = new Map<number, TimerHandle>();
const startedAt = new Map<number, number>();
let nextId = 1;

const store = writable<Toast[]>([]);

export const toasts: Readable<Toast[]> = store;

/** Queue a toast and start its dismiss timer. Returns the toast id. */
export function addToast(message: string, options: ToastOptions = {}): number {
	const id = nextId++;
	const toast: Toast = {
		id,
		message,
		kind: options.kind ?? 'info',
		remaining: Math.max(1, options.duration ?? DEFAULT_DURATION),
		paused: false
	};
	store.update((list) => [...list, toast]);
	schedule(id);
	return id;
}

/** Freeze a toast's timer, e.g. while the pointer or focus is inside it. */
export function pauseToast(id: number): void {
	const toast = find(id);
	if (!toast || toast.paused) return;
	const elapsed = Date.now() - (startedAt.get(id) ?? Date.now());
	clearTimer(id);
	store.update((list) =>
		list.map((t) => (t.id === id ? { ...t, paused: true, remaining: Math.max(0, t.remaining - elapsed) } : t))
	);
}

/** Restart a paused toast with its remaining time. */
export function resumeToast(id: number): void {
	const toast = find(id);
	if (!toast || !toast.paused) return;
	store.update((list) => list.map((t) => (t.id === id ? { ...t, paused: false } : t)));
	if (toast.remaining > 0) schedule(id);
	else dismissToast(id);
}

export function dismissToast(id: number): void {
	clearTimer(id);
	store.update((list) => list.filter((t) => t.id !== id));
}

export function clearToasts(): void {
	for (const id of timers.keys()) clearTimer(id);
	store.set([]);
}

function find(id: number): Toast | undefined {
	let match: Toast | undefined;
	store.subscribe((list) => (match = list.find((t) => t.id === id)))();
	return match;
}

function schedule(id: number): void {
	startedAt.set(id, Date.now());
	timers.set(id, setTimeout(() => dismissToast(id), find(id)?.remaining ?? DEFAULT_DURATION));
}

function clearTimer(id: number): void {
	clearTimeout(timers.get(id));
	timers.delete(id);
	startedAt.delete(id);
}
