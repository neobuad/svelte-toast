import { pauseWhenHidden } from './visibility';

/** Start background-tab auto-pause for the lifetime of the calling component. */
export function autoPause(): void {
	$effect(() => pauseWhenHidden());
}
