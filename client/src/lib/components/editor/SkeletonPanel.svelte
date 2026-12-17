<script lang="ts">
	import { editor } from '#lib/state/editor.svelte.js';
</script>

<div class="panel">
	<section>
		<h2>Skeleton</h2>
		{#if editor.bones.length > 0}
			<ul>
				{#each editor.bones as bone (bone)}
					<li>
						<button
							class:selected={editor.selectedBone === bone}
							onclick={() => editor.selectBone(bone)}
						>
							{bone}
						</button>
					</li>
				{/each}
			</ul>
		{:else}
			<p class="muted">No avatar loaded.</p>
		{/if}
	</section>

	<section>
		<h2>Poses</h2>
		<p class="muted">No poses yet.</p>
	</section>
</div>

<style>
	.panel {
		display: grid;
		gap: 1.5rem;
		padding: var(--pad);
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li button {
		width: 100%;
		padding: 0.25rem 0.5rem;
		border: none;
		text-align: left;
		background: none;
	}

	li button:hover {
		background: var(--panel-muted);
	}

	li button.selected {
		background: var(--accent-soft);
		color: var(--accent);
	}

	.muted {
		margin: 0;
		color: var(--text-muted);
	}
</style>
