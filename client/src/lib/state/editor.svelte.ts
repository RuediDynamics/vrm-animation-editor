import type { VRM, VRMHumanBoneName } from '@pixiv/three-vrm';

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
	 * The .vrm file the user picked. A's loader turns it into `vrm`.
	 * `$state.raw` because a `File` must not be proxied.
	 */
	avatarFile = $state.raw<File | null>(null);

	/** Bone selected in the skeleton tree, viewport and parameter panel. */
	selectedBone = $state<VRMHumanBoneName | null>(null);

	/** Playhead position in seconds. */
	currentTime = $state(0);

	/** Humanoid bones the loaded avatar actually has. */
	readonly bones = $derived<VRMHumanBoneName[]>(
		this.vrm ? (Object.keys(this.vrm.humanoid.humanBones) as VRMHumanBoneName[]) : []
	);

	/** Opens a new, empty project. Returns the ID for the URL. */
	newProject(name: string, avatarFileName = ''): string {
		const id = crypto.randomUUID();
		this.project = { id, data: createProject(name, avatarFileName) };
		this.avatarFile = null;
		this.vrm = null;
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
		this.avatarFile = file;
		return id;
	}

	setAvatar(vrm: VRM | null): void {
		this.vrm = vrm;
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
		this.avatarFile = null;
		this.vrm = null;
		this.selectedBone = null;
		this.currentTime = 0;
	}
}

export const editor = new EditorState();
