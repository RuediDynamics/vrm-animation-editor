/**
 * Datenmodell der Animation und Vertrag zwischen den Rollen (siehe docs/PLAN.md, Abschnitt 4 und 6).
 *
 * Konventionen:
 * - Zeiten sind in Sekunden angegeben, gemessen vom Anfang der Animation.
 * - Rotationen sind lokale Rotationen der normalisierten Humanoid-Knochen von three-vrm
 *   (`vrm.humanoid.getNormalizedBoneNode(bone).quaternion`), als Quaternion in der
 *   Reihenfolge von three.js: [x, y, z, w].
 */

import type { VRMHumanBoneName } from '@pixiv/three-vrm';

export type { VRMHumanBoneName };

/** Quaternion in der Reihenfolge von three.js: [x, y, z, w]. */
export type Quat = [x: number, y: number, z: number, w: number];

/** Rotationen der normalisierten Humanoid-Knochen. Fehlt ein Knochen, bleibt er in der Ruhepose. */
export type Pose = Partial<Record<VRMHumanBoneName, Quat>>;

/**
 * Übergang von einem Keyframe zum nächsten. Das Easing eines Keyframes gilt für den Abschnitt
 * bis zum folgenden Keyframe derselben Spur.
 * - `linear`: gleichmäßig
 * - `easeInOut`: langsam los, schneller, langsam an
 * - `step`: der Wert bleibt bis zum nächsten Keyframe stehen und springt dann
 */
export type Easing = 'linear' | 'easeInOut' | 'step';

export interface Keyframe {
	/** Zeitpunkt in Sekunden, 0 bis `AnimationProject.duration`. */
	time: number;
	rotation: Quat;
	easing: Easing;
}

/**
 * Alle Keyframes eines Knochens. Pro Knochen gibt es höchstens eine Spur.
 * Die Keyframes sind nach `time` aufsteigend sortiert, und jeder Zeitpunkt kommt nur einmal vor.
 */
export interface Track {
	bone: VRMHumanBoneName;
	keyframes: Keyframe[];
}

/** Eintrag der Pose-Bibliothek. */
export interface SavedPose {
	name: string;
	bones: Pose;
}

/** Verweis auf den Avatar, mit dem das Projekt bearbeitet wird. */
export interface AvatarRef {
	id: string;
	fileName: string;
}

export interface AnimationProject {
	/** Version des Dateiformats. Ändert sich das Format, wird sie erhöht. */
	version: 1;
	name: string;
	avatar: AvatarRef;
	/** Bilder pro Sekunde, z. B. 30. Bestimmt das Raster der Timeline und den Export. */
	fps: number;
	/** Länge der Animation in Sekunden. */
	duration: number;
	tracks: Track[];
	/** Pose-Bibliothek. */
	poses: SavedPose[];
}
