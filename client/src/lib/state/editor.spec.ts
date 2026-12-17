import { describe, it, expect } from 'vitest';
import { EditorState } from './editor.svelte.js';

describe('EditorState', () => {
	it('creates an empty project with default values', () => {
		const state = new EditorState();
		const id = state.newProject('Wave', 'avatar.vrm');

		expect(state.project?.id).toBe(id);
		expect(state.project?.data).toMatchObject({
			version: 1,
			name: 'Wave',
			avatar: { fileName: 'avatar.vrm' },
			fps: 30,
			duration: 5,
			tracks: [],
			poses: []
		});
		expect(state.currentTime).toBe(0);
	});

	it('clamps the playhead to 0..duration', () => {
		const state = new EditorState();
		state.newProject('Test');

		state.setTime(2.5);
		expect(state.currentTime).toBe(2.5);
		state.setTime(-1);
		expect(state.currentTime).toBe(0);
		state.setTime(99);
		expect(state.currentTime).toBe(5);
	});

	it('keeps the playhead at 0 without a project', () => {
		const state = new EditorState();
		state.setTime(3);
		expect(state.currentTime).toBe(0);
	});

	it('resets everything on close', () => {
		const state = new EditorState();
		state.newProject('Test');
		state.selectBone('hips');
		state.setTime(1);

		state.close();

		expect(state.project).toBeNull();
		expect(state.vrm).toBeNull();
		expect(state.selectedBone).toBeNull();
		expect(state.currentTime).toBe(0);
	});
});
