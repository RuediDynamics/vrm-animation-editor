<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { editor } from '#lib/state/editor.svelte.js';

	function startNewProject() {
		const id = editor.newProject('New animation');
		void goto(resolve('/projects/[id]', { id }));
	}
</script>

<main>
	<header>
		<h1>VRM Animation Editor</h1>
		<p>Load an avatar, set poses, play and export the animation.</p>
	</header>

	<!-- Placeholder: drag & drop for .vrm comes with the integration step (iteration 1, "all"). -->
	<section class="dropzone" aria-label="Load avatar">
		<p>Drop a <strong>.vrm</strong> file here.</p>
		<button class="primary" onclick={startNewProject}>New project</button>
	</section>

	<section class="recent">
		<h2>Recent projects</h2>
		<p class="muted">No projects yet.</p>
	</section>
</main>

<style>
	main {
		max-width: 52rem;
		margin: 0 auto;
		padding: 3rem 1.5rem;
		display: grid;
		gap: 2rem;
	}

	h1 {
		margin: 0 0 0.25rem;
		font-size: 1.75rem;
	}

	header p,
	.muted {
		margin: 0;
		color: var(--text-muted);
	}

	.dropzone {
		display: grid;
		place-items: center;
		gap: 1rem;
		min-height: 16rem;
		padding: 2rem;
		border: 2px dashed var(--border);
		border-radius: var(--radius);
		background: var(--panel);
		text-align: center;
	}

	.dropzone p {
		margin: 0;
	}
</style>
