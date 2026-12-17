<script lang="ts">
	import { resolve } from '$app/paths';
	import { editor } from '#lib/state/editor.svelte.js';
</script>

<!-- The buttons are placeholders until save, export and undo/redo exist. -->
<header>
	<a href={resolve('/')} class="home">VRM Animation Editor</a>
	<span class="name">{editor.project?.data.name}</span>
	<div class="actions">
		<button disabled title="Undo">Undo</button>
		<button disabled title="Redo">Redo</button>
		<button disabled>Save</button>
		<button class="primary" disabled>Export</button>
	</div>
</header>

<style>
	header {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 0.5rem var(--pad);
	}

	.home {
		font-weight: 600;
		color: inherit;
		text-decoration: none;
	}

	.name {
		color: var(--text-muted);
	}

	.actions {
		display: flex;
		gap: 0.5rem;
		margin-left: auto;
	}
</style>
