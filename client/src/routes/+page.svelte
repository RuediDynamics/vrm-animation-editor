<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { editor } from '#lib/state/editor.svelte.js';
	import AvatarDropzone from '#lib/components/start/AvatarDropzone.svelte';

	function openEditor(id: string) {
		void goto(resolve('/projects/[id]', { id }));
	}

	function onfile(file: File) {
		const id = editor.openAvatarFile(file);
		if (id) openEditor(id);
	}

	function startWithoutAvatar() {
		openEditor(editor.newProject('New animation'));
	}
</script>

<main>
	<header>
		<h1>VRM Animation Editor</h1>
		<p>Load an avatar, set poses, play and export the animation.</p>
	</header>

	<div class="load">
		<AvatarDropzone {onfile} />
		<button class="link" onclick={startWithoutAvatar}>Open the editor without an avatar</button>
	</div>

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

	.load {
		display: grid;
		gap: 0.5rem;
	}

	.link {
		justify-self: center;
		padding: 0;
		border: none;
		background: none;
		color: var(--text-muted);
		text-decoration: underline;
	}
</style>
