<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
	import { editor } from '#lib/state/editor.svelte.js';
	import Toolbar from '#lib/components/editor/Toolbar.svelte';
	import SkeletonPanel from '#lib/components/editor/SkeletonPanel.svelte';
	import ParameterPanel from '#lib/components/editor/ParameterPanel.svelte';
	import TimelinePanel from '#lib/components/editor/TimelinePanel.svelte';
	import Viewport from '#lib/viewer/Viewport.svelte';

	const isOpen = $derived(editor.project?.id === page.params.id);
</script>

{#if isOpen}
	<div class="editor">
		<div class="toolbar"><Toolbar /></div>
		<aside class="left"><SkeletonPanel /></aside>
		<section class="viewport" aria-label="3D view">
			<Viewport vrm={editor.vrm} />
			{#if editor.avatarStatus === 'loading'}
				<p class="status">Loading {editor.avatarFile?.name} …</p>
			{:else if editor.avatarStatus === 'error'}
				<p class="status error" role="alert">{editor.avatarError}</p>
			{:else if !editor.vrm}
				<p class="status">No avatar loaded.</p>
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
		--viewport-bg: var(--panel-muted);
		grid-area: viewport;
		position: relative;
		overflow: hidden;
	}

	/* Message on top of the 3D view while there is no avatar to show. */
	.status {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		margin: 0;
		padding: 0.5rem 1rem;
		border-radius: var(--radius);
		background: var(--panel);
		color: var(--text-muted);
		pointer-events: none;
	}

	.status.error {
		color: #b3261e;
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
