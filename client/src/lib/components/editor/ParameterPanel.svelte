<script lang="ts">
	import { editor } from '#lib/state/editor.svelte.js';
</script>

<!-- Rotation X/Y/Z, position (hips only) and options follow in iteration 2. -->
<div class="panel">
	<h2>Parameters</h2>
	{#if editor.selectedBone}
		<p class="bone">{editor.selectedBone}</p>
	{:else}
		<p class="muted">No bone selected.</p>
	{/if}
</div>

<style>
	.panel {
		padding: var(--pad);
	}

	p {
		margin: 0;
	}

	.bone {
		font-weight: 600;
	}

	.muted {
		color: var(--text-muted);
	}
</style>
