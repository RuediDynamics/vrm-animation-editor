import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { VRM } from '@pixiv/three-vrm';
import { EditorState, isVrmFile, projectNameFromFile } from './editor.svelte.js';

// The real loader needs WebGL and real model files, so it is replaced here.
const loader = vi.hoisted(() => ({
	loadVrm: vi.fn(),
	disposeVrm: vi.fn(),
	VrmLoadError: class VrmLoadError extends Error {}
}));
vi.mock('#lib/vrm/loadVrm.js', () => loader);

const file = (name: string) => new File(['x'], name);

/** Minimal stand-in for a loaded VRM with the given humanoid bones. */
const fakeVrm = (...bones: string[]) =>
	({
		humanoid: { humanBones: Object.fromEntries(bones.map((bone) => [bone, {}])) }
	}) as unknown as VRM;

/** A promise that the test resolves or rejects by hand. */
function deferred<T>() {
	let resolve!: (value: T) => void;
	let reject!: (reason: unknown) => void;
	const promise = new Promise<T>((res, rej) => {
		resolve = res;
		reject = rej;
	});
	return { promise, resolve, reject };
}

beforeEach(() => {
	loader.loadVrm.mockReset();
	loader.disposeVrm.mockReset();
	// By default a load never finishes, so tests that don't care about loading stay unaffected.
	loader.loadVrm.mockReturnValue(new Promise(() => {}));
});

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

describe('EditorState avatar loading', () => {
	it('loads the avatar of an opened .vrm file', async () => {
		const state = new EditorState();
		const avatar = file('Alicia.vrm');
		const vrm = fakeVrm('head', 'hips');
		loader.loadVrm.mockResolvedValue(vrm);

		state.openAvatarFile(avatar);
		expect(state.avatarStatus).toBe('loading');
		expect(loader.loadVrm).toHaveBeenCalledWith(avatar);

		await vi.waitFor(() => expect(state.avatarStatus).toBe('ready'));
		expect(state.vrm).toBe(vrm);
		// Sorted from the hips outwards, whatever order the file uses.
		expect(state.bones).toEqual(['hips', 'head']);
	});

	it('shows the message of a VrmLoadError', async () => {
		const state = new EditorState();
		loader.loadVrm.mockRejectedValue(new loader.VrmLoadError('Not a VRM avatar.'));

		await state.loadAvatar(file('broken.vrm'));

		expect(state.avatarStatus).toBe('error');
		expect(state.avatarError).toBe('Not a VRM avatar.');
		expect(state.vrm).toBeNull();
	});

	it('shows a general message for other errors', async () => {
		const state = new EditorState();
		loader.loadVrm.mockRejectedValue(new Error('out of memory'));

		await state.loadAvatar(file('big.vrm'));

		expect(state.avatarError).toBe('The avatar could not be loaded.');
	});

	it('frees the previous avatar when another one is loaded', async () => {
		const state = new EditorState();
		const first = fakeVrm('hips');
		const second = fakeVrm('hips');
		loader.loadVrm.mockResolvedValueOnce(first).mockResolvedValueOnce(second);

		await state.loadAvatar(file('a.vrm'));
		await state.loadAvatar(file('b.vrm'));

		expect(state.vrm).toBe(second);
		expect(loader.disposeVrm).toHaveBeenCalledExactlyOnceWith(first);
	});

	it('throws away an avatar that finishes after a newer one was requested', async () => {
		const state = new EditorState();
		const slow = deferred<VRM>();
		const fast = deferred<VRM>();
		const old = fakeVrm('hips');
		const current = fakeVrm('hips');
		loader.loadVrm.mockReturnValueOnce(slow.promise).mockReturnValueOnce(fast.promise);

		const first = state.loadAvatar(file('old.vrm'));
		const second = state.loadAvatar(file('current.vrm'));
		fast.resolve(current);
		await second;
		slow.resolve(old);
		await first;

		expect(state.vrm).toBe(current);
		expect(state.avatarFile?.name).toBe('current.vrm');
		expect(state.avatarStatus).toBe('ready');
		expect(loader.disposeVrm).toHaveBeenCalledExactlyOnceWith(old);
	});

	it('ignores a late error of a load that was replaced', async () => {
		const state = new EditorState();
		const slow = deferred<VRM>();
		const current = fakeVrm('hips');
		loader.loadVrm.mockReturnValueOnce(slow.promise).mockResolvedValueOnce(current);

		const first = state.loadAvatar(file('old.vrm'));
		await state.loadAvatar(file('current.vrm'));
		slow.reject(new Error('failed'));
		await first;

		expect(state.avatarStatus).toBe('ready');
		expect(state.avatarError).toBe('');
	});

	it('frees the avatar when a new project starts or the project is closed', async () => {
		const state = new EditorState();
		const first = fakeVrm('hips');
		const second = fakeVrm('hips');
		loader.loadVrm.mockResolvedValueOnce(first).mockResolvedValueOnce(second);

		await state.loadAvatar(file('a.vrm'));
		state.newProject('Empty');
		expect(loader.disposeVrm).toHaveBeenLastCalledWith(first);
		expect(state.vrm).toBeNull();
		expect(state.avatarStatus).toBe('idle');

		await state.loadAvatar(file('b.vrm'));
		state.close();
		expect(loader.disposeVrm).toHaveBeenLastCalledWith(second);
		expect(state.vrm).toBeNull();
	});

	it('cancels a running load when the project is closed', async () => {
		const state = new EditorState();
		const slow = deferred<VRM>();
		const late = fakeVrm('hips');
		loader.loadVrm.mockReturnValueOnce(slow.promise);

		const loading = state.loadAvatar(file('a.vrm'));
		state.close();
		slow.resolve(late);
		await loading;

		expect(state.vrm).toBeNull();
		expect(loader.disposeVrm).toHaveBeenCalledExactlyOnceWith(late);
	});

	it('keeps the selected bone only if the new avatar has it', async () => {
		const state = new EditorState();
		loader.loadVrm
			.mockResolvedValueOnce(fakeVrm('hips', 'leftHand'))
			.mockResolvedValueOnce(fakeVrm('hips'));

		await state.loadAvatar(file('a.vrm'));
		state.selectBone('leftHand');
		await state.loadAvatar(file('b.vrm'));

		expect(state.selectedBone).toBeNull();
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
