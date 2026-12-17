import { describe, it, expect } from 'vitest';
import { EditorState, isVrmFile, projectNameFromFile } from './editor.svelte.js';

const file = (name: string) => new File(['x'], name);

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

	it('opens a project for a .vrm file', () => {
		const state = new EditorState();
		const avatar = file('Alicia.vrm');

		const id = state.openAvatarFile(avatar);

		expect(id).not.toBeNull();
		expect(state.project?.id).toBe(id);
		expect(state.project?.data.name).toBe('Alicia');
		expect(state.project?.data.avatar.fileName).toBe('Alicia.vrm');
		expect(state.avatarFile).toBe(avatar);
	});

	it('rejects files that are not .vrm', () => {
		const state = new EditorState();

		expect(state.openAvatarFile(file('photo.png'))).toBeNull();
		expect(state.project).toBeNull();
		expect(state.avatarFile).toBeNull();
	});

	it('drops the previous avatar when a new project starts', () => {
		const state = new EditorState();
		state.openAvatarFile(file('a.vrm'));

		state.newProject('Empty');

		expect(state.avatarFile).toBeNull();
	});
});

describe('file helpers', () => {
	it('recognises .vrm regardless of case', () => {
		expect(isVrmFile(file('a.vrm'))).toBe(true);
		expect(isVrmFile(file('A.VRM'))).toBe(true);
		expect(isVrmFile(file('a.vrma'))).toBe(false);
		expect(isVrmFile(file('a.glb'))).toBe(false);
	});

	it('derives the project name from the file name', () => {
		expect(projectNameFromFile(file('Alicia.vrm'))).toBe('Alicia');
		expect(projectNameFromFile(file('.vrm'))).toBe('New animation');
	});
});
