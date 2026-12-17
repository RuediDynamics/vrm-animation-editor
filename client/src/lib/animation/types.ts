/**
 * Animation data model and the contract between roles (see docs/PLAN.md, sections 4 and 6).
 *
 * Conventions:
 * - Times are in seconds from the start of the animation.
 * - Rotations are local rotations of the normalized humanoid bones of three-vrm
 *   (`vrm.humanoid.getNormalizedBoneNode(bone).quaternion`), stored as quaternions in
 *   three.js order: [x, y, z, w].
 */

import type { VRMHumanBoneName } from '@pixiv/three-vrm';

export type { VRMHumanBoneName };

/** Quaternion in three.js order: [x, y, z, w]. */
export type Quat = [x: number, y: number, z: number, w: number];

/** Rotations of the normalized humanoid bones. A missing bone stays in its rest pose. */
export type Pose = Partial<Record<VRMHumanBoneName, Quat>>;

/**
 * Transition from one keyframe to the next. A keyframe's easing applies to the segment up to
 * the following keyframe of the same track.
 * - `linear`: constant speed
 * - `easeInOut`: starts slow, speeds up, ends slow
 * - `step`: holds the value until the next keyframe, then jumps
 */
export type Easing = 'linear' | 'easeInOut' | 'step';

export interface Keyframe {
	/** Time in seconds, from 0 to `AnimationProject.duration`. */
	time: number;
	rotation: Quat;
	easing: Easing;
}

/**
 * All keyframes of one bone. There is at most one track per bone.
 * Keyframes are sorted by `time` in ascending order, and each time occurs only once.
 */
export interface Track {
	bone: VRMHumanBoneName;
	keyframes: Keyframe[];
}

/** Entry in the pose library. */
export interface SavedPose {
	name: string;
	bones: Pose;
}

/** Reference to the avatar the project is edited with. */
export interface AvatarRef {
	id: string;
	fileName: string;
}

export interface AnimationProject {
	/** File format version. Increase it when the format changes. */
	version: 1;
	name: string;
	avatar: AvatarRef;
	/** Frames per second, e.g. 30. Sets the timeline grid and the export frame rate. */
	fps: number;
	/** Length of the animation in seconds. */
	duration: number;
	tracks: Track[];
	/** Pose library. */
	poses: SavedPose[];
}
