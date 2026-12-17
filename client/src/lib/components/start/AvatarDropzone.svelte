<script lang="ts">
	import { isVrmFile } from '#lib/state/editor.svelte.js';

	interface Props {
		/** Called with a file that has the .vrm extension. */
		onfile: (file: File) => void;
	}

	let { onfile }: Props = $props();

	let input: HTMLInputElement;
	// Counts nested dragenter/dragleave pairs so child elements don't cause flicker.
	let dragDepth = $state(0);
	let error = $state('');

	const dragging = $derived(dragDepth > 0);

	function accept(files: FileList | null | undefined) {
		const file = files?.[0];
		if (!file) return;
		if (!isVrmFile(file)) {
			error = `"${file.name}" is not a .vrm file.`;
			return;
		}
		error = '';
		onfile(file);
	}

	function hasFiles(event: DragEvent) {
		return event.dataTransfer?.types.includes('Files') ?? false;
	}

	function ondragenter(event: DragEvent) {
		if (!hasFiles(event)) return;
		event.preventDefault();
		dragDepth++;
	}

	function ondragover(event: DragEvent) {
		if (!hasFiles(event)) return;
		event.preventDefault();
		if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
	}

	function ondragleave(event: DragEvent) {
		if (!hasFiles(event)) return;
		dragDepth = Math.max(0, dragDepth - 1);
	}

	function ondrop(event: DragEvent) {
		event.preventDefault();
		dragDepth = 0;
		accept(event.dataTransfer?.files);
	}

	function onchange() {
		accept(input.files);
		// Reset so picking the same file again still fires `change`.
		input.value = '';
	}
</script>

<section
	class="dropzone"
	class:dragging
	aria-label="Load avatar"
	{ondragenter}
	{ondragover}
	{ondragleave}
	{ondrop}
>
	<p class="title">Drop a <strong>.vrm</strong> file here</p>
	<p class="muted">or</p>
	<button class="primary" onclick={() => input.click()}>Choose file</button>
	<input bind:this={input} type="file" accept=".vrm" hidden {onchange} />
	{#if error}
		<p class="error" role="alert">{error}</p>
	{/if}
</section>

<style>
	.dropzone {
		display: grid;
		place-items: center;
		align-content: center;
		gap: 0.75rem;
		min-height: 16rem;
		padding: 2rem;
		border: 2px dashed var(--border);
		border-radius: var(--radius);
		background: var(--panel);
		text-align: center;
		transition:
			border-color 0.15s,
			background 0.15s;
	}

	.dropzone.dragging {
		border-color: var(--accent);
		background: var(--accent-soft);
	}

	p {
		margin: 0;
	}

	.title {
		font-size: 1.1rem;
	}

	.muted {
		color: var(--text-muted);
	}

	.error {
		color: #b3261e;
	}
</style>
