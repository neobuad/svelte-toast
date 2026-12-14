<script lang="ts">
	import { toasts, dismissToast, pauseToast, resumeToast } from './toast';
</script>

<div class="region" aria-live="polite">
	{#each $toasts as toast (toast.id)}
		<div
			class="toast toast--{toast.kind}"
			role={toast.kind === 'error' ? 'alert' : 'status'}
			onmouseenter={() => pauseToast(toast.id)}
			onmouseleave={() => resumeToast(toast.id)}
			onfocusin={() => pauseToast(toast.id)}
			onfocusout={() => resumeToast(toast.id)}
		>
			<p>{toast.message}</p>
			<button type="button" aria-label="Dismiss notification" onclick={() => dismissToast(toast.id)}>
				×
			</button>
		</div>
	{/each}
</div>

<style>
	.region {
		position: fixed;
		inset-block-end: 1rem;
		inset-inline-end: 1rem;
		display: grid;
		gap: 0.5rem;
		width: min(22rem, calc(100vw - 2rem));
	}
	.toast {
		display: flex;
		align-items: start;
		gap: 0.75rem;
		padding: 0.75rem 1rem;
		border-radius: 0.5rem;
		background: #1f2430;
		color: #f7f8fa;
		box-shadow: 0 4px 16px rgb(0 0 0 / 0.2);
	}
	.toast--success {
		border-inline-start: 3px solid #2f9e64;
	}
	.toast--error {
		border-inline-start: 3px solid #d0453a;
	}
	p {
		margin: 0;
		flex: 1;
		line-height: 1.4;
	}
	button {
		border: 0;
		background: none;
		color: inherit;
		font-size: 1.1rem;
		line-height: 1;
		cursor: pointer;
	}
	@media (prefers-reduced-motion: no-preference) {
		.toast {
			animation: rise 150ms ease-out;
		}
		@keyframes rise {
			from {
				opacity: 0;
				translate: 0 0.5rem;
			}
		}
	}
</style>
