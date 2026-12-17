import { VRMHumanBoneList, type VRM, type VRMHumanBoneName } from '@pixiv/three-vrm';
import { disposeVrm, loadVrm, VrmLoadError } from '#lib/vrm/loadVrm.js';

// Provisional types from docs/PLAN.md, section 4.
// Once B (@niklas7986) has added `#lib/animation/types`, delete these
// and import them from there.
export type Quat = [number, number, number, number];

export interface Keyframe {
	time: number;
	rotation: Quat;
	easing: 'linear' | 'easeInOut' | 'step';
}

export interface Track {
	bone: VRMHumanBoneName;
	keyframes: Keyframe[];
}

export interface SavedPose {
	name: string;
	bones: Partial<Record<VRMHumanBoneName, Quat>>;
}

export interface AnimationProject {
	version: 1;
	name: string;
	avatar: { id: string; fileName: string };
	fps: number;
	duration: number;
	tracks: Track[];
	poses: SavedPose[];
}

/** A project open in the editor: the stored data plus the ID used in the URL. */
export interface OpenProject {
	id: string;
	data: AnimationProject;
}

export function createProject(name: string, avatarFileName: string): AnimationProject {
	return {
		version: 1,
		name,
		avatar: { id: '', fileName: avatarFileName },
		fps: 30,
		duration: 5,
		tracks: [],
		poses: []
	};
}

/** True if the file looks like a VRM avatar (checked by extension). */
export function isVrmFile(file: File): boolean {
	return file.name.toLowerCase().endsWith('.vrm');
}

/** File name without the `.vrm` extension, used as the default project name. */
export function projectNameFromFile(file: File): string {
	return file.name.replace(/\.vrm$/i, '') || 'New animation';
}

/**
 * Central editor state. All areas (viewport, timeline, panels) read and
 * write here instead of passing data between each other.
 */
export class EditorState {
	/** The open project, or `null` if none is loaded. */
	project = $state<OpenProject | null>(null);

	/**
	 * The loaded avatar. `$state.raw` because Svelte would otherwise wrap the
	 * whole Three.js object in proxies. Only ever replace it as a whole.
	 */
	vrm = $state.raw<VRM | null>(null);

	/**
	 * The .vrm file the user picked. `loadAvatar` turns it into `vrm`.
	 * `$state.raw` because a `File` must not be proxied.
	 */
	avatarFile = $state.raw<File | null>(null);

	/** Whether `avatarFile` is being loaded, is shown or could not be loaded. */
	avatarStatus = $state<'idle' | 'loading' | 'ready' | 'error'>('idle');

	/** Message for the user if the avatar could not be loaded. */
	avatarError = $state('');

	// Counts loads and resets, so a load that finishes late can tell that its
	// result is no longer wanted.
	#loadId = 0;

	/** Bone selected in the skeleton tree, viewport and parameter panel. */
	selectedBone = $state<VRMHumanBoneName | null>(null);

	/** Playhead position in seconds. */
	currentTime = $state(0);

	/** Humanoid bones the loaded avatar actually has, from the hips outwards. */
	readonly bones = $derived<VRMHumanBoneName[]>(
		this.vrm ? VRMHumanBoneList.filter((bone) => this.vrm?.humanoid.humanBones[bone]) : []
	);

	/** Opens a new, empty project. Returns the ID for the URL. */
	newProject(name: string, avatarFileName = ''): string {
		const id = crypto.randomUUID();
		this.project = { id, data: createProject(name, avatarFileName) };
		this.#resetAvatar();
		this.selectedBone = null;
		this.currentTime = 0;
		return id;
	}

	/**
	 * Opens a new project for a dropped or picked .vrm file.
	 * Returns the project ID, or `null` if the file is not a .vrm.
	 */
	openAvatarFile(file: File): string | null {
		if (!isVrmFile(file)) return null;
		const id = this.newProject(projectNameFromFile(file), file.name);
		void this.loadAvatar(file);
		return id;
	}

	/**
	 * Loads a .vrm file and shows it as the avatar. If another load or a reset
	 * happens before this one finishes, its result is thrown away and freed.
	 */
	async loadAvatar(file: File): Promise<void> {
		const loadId = ++this.#loadId;
		this.avatarFile = file;
		this.avatarStatus = 'loading';
		this.avatarError = '';

		try {
			const vrm = await loadVrm(file);
			if (loadId !== this.#loadId) {
				disposeVrm(vrm);
				return;
			}
			this.setAvatar(vrm);
			this.avatarStatus = 'ready';
		} catch (error) {
			if (loadId !== this.#loadId) return;
			this.setAvatar(null);
			this.avatarStatus = 'error';
			this.avatarError =
				error instanceof VrmLoadError ? error.message : 'The avatar could not be loaded.';
		}
	}

	/** Shows `vrm` as the avatar and frees the one shown before. */
	setAvatar(vrm: VRM | null): void {
		const previous = this.vrm;
		this.vrm = vrm;
		if (previous && previous !== vrm) disposeVrm(previous);
		if (this.selectedBone && !this.bones.includes(this.selectedBone)) {
			this.selectedBone = null;
		}
	}

	selectBone(bone: VRMHumanBoneName | null): void {
		this.selectedBone = bone;
	}

	/** Sets the playhead, clamped to 0..project duration. */
	setTime(time: number): void {
		const duration = this.project?.data.duration ?? 0;
		this.currentTime = Math.min(Math.max(time, 0), duration);
	}

	/** Resets everything, e.g. when a project is closed. */
	close(): void {
		this.project = null;
		this.#resetAvatar();
		this.selectedBone = null;
		this.currentTime = 0;
	}

	/** Drops the avatar, frees it and cancels a load that is still running. */
	#resetAvatar(): void {
		this.#loadId++;
		this.avatarFile = null;
		this.avatarStatus = 'idle';
		this.avatarError = '';
		this.setAvatar(null);
	}
}

export const editor = new EditorState();
