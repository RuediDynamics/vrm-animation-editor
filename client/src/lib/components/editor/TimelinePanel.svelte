<script lang="ts">
	import { editor } from '#lib/state/editor.svelte.js';

	const duration = $derived(editor.project?.data.duration ?? 0);
</script>

<!-- Placeholder: B (@niklas7986) builds the timeline component in iteration 3. -->
<div class="panel">
	<h2>Timeline</h2>
	<p class="muted">
		{editor.currentTime.toFixed(2)} s / {duration.toFixed(2)} s
	</p>
</div>

<style>
	.panel {
		padding: var(--pad);
	}

	.muted {
		margin: 0;
		color: var(--text-muted);
	}
</style>
