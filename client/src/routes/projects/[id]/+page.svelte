<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { editor } from '#lib/state/editor.svelte.js';
	import Toolbar from '#lib/components/editor/Toolbar.svelte';
	import SkeletonPanel from '#lib/components/editor/SkeletonPanel.svelte';
	import ParameterPanel from '#lib/components/editor/ParameterPanel.svelte';
	import TimelinePanel from '#lib/components/editor/TimelinePanel.svelte';

	const isOpen = $derived(editor.project?.id === page.params.id);
</script>

{#if isOpen}
	<div class="editor">
		<div class="toolbar"><Toolbar /></div>
		<aside class="left"><SkeletonPanel /></aside>
		<!-- A's viewport (#lib/viewer/Viewport.svelte) goes here. -->
		<section class="viewport" aria-label="3D view">
			{#if editor.avatarFile}
				<p>3D view: {editor.avatarFile.name}</p>
			{:else}
				<p>3D view (no avatar)</p>
			{/if}
		</section>
		<aside class="right"><ParameterPanel /></aside>
		<div class="timeline"><TimelinePanel /></div>
	</div>
{:else}
	<main class="missing">
		<p>This project is not open.</p>
		<a href={resolve('/')}>Back to start</a>
	</main>
{/if}

<style>
	.editor {
		display: grid;
		grid-template:
			'toolbar toolbar toolbar' auto
			'left viewport right' 1fr
			'timeline timeline timeline' 14rem
			/ 16rem 1fr 18rem;
		gap: var(--gap);
		height: 100vh;
		background: var(--border);
	}

	.editor > * {
		min-width: 0;
		min-height: 0;
		overflow: auto;
		background: var(--panel);
	}

	.toolbar {
		grid-area: toolbar;
	}

	.left {
		grid-area: left;
	}

	.viewport {
		grid-area: viewport;
		display: grid;
		place-items: center;
		background: var(--panel-muted);
		color: var(--text-muted);
	}

	.right {
		grid-area: right;
	}

	.timeline {
		grid-area: timeline;
	}

	/* Narrow windows: stack the areas instead of placing them side by side. */
	@media (max-width: 900px) {
		.editor {
			grid-template:
				'toolbar' auto
				'viewport' 50vh
				'left' auto
				'right' auto
				'timeline' 14rem
				/ 1fr;
			height: auto;
			min-height: 100vh;
		}
	}

	.missing {
		display: grid;
		place-items: center;
		gap: 0.5rem;
		align-content: center;
		min-height: 100vh;
	}

	.missing p {
		margin: 0;
	}
</style>
