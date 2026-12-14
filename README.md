# svelte-toast

Small toast store and component for Svelte. Messages auto-dismiss after five seconds, and the timer freezes while the pointer or keyboard focus is inside the toast, so a message does not vanish mid-read.

## Install

```sh
npm install svelte-toast
```

Requires Svelte 5.

## Usage

Mount the region once, near the root of the app:

```svelte
<script lang="ts">
	import { Toast } from 'svelte-toast';
</script>

<Toast />
```

Queue messages from anywhere:

```ts
import { addToast } from 'svelte-toast';

addToast('Saved to drafts', { kind: 'success' });
addToast('Upload failed, retry?', { kind: 'error', duration: 8000 });
```

## API

| Export | Description |
| --- | --- |
| `addToast(message, { kind, duration })` | Queue a toast, returns its numeric id. |
| `dismissToast(id)` | Remove one toast now. |
| `pauseToast(id)` / `resumeToast(id)` | Freeze / restart the countdown. |
| `clearToasts()` | Remove everything and cancel timers. |
| `toasts` | Readable store of active toasts. |

`kind` is `info` (default), `success` or `error`; `duration` is milliseconds. Errors use `role="alert"`, everything else `role="status"` inside a polite live region. The component pauses on `mouseenter`/`focusin` and resumes on `mouseleave`/`focusout`; enter animation is skipped under `prefers-reduced-motion`.

Live example on the [Svelte REPL](https://svelte.dev/repl/hello-world?version=5) (placeholder until the demo page ships).

## Background tabs

Timers keep running while a tab is hidden, so a toast can be gone before the user returns. Opt in during component init:

```ts
import { autoPause } from 'svelte-toast';

autoPause();
```

`autoPause()` wires `visibilitychange` to pause every open toast on hide and resume it on show, and tears itself down with the component. `pauseWhenHidden()` is the lower-level variant returning a teardown.

## Layout

```
src/toast.ts      store, timers, pause/resume bookkeeping
src/Toast.svelte  live region, styles, hover and focus hooks
src/index.ts      public exports
src/focus/        background-tab auto-pause hooks
```

## Scripts

```sh
npm run check
```

## License

MIT
