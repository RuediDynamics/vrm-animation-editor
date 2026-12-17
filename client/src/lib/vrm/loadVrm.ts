import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils, type VRM } from '@pixiv/three-vrm';

/** Fehler beim Laden einer VRM-Datei, mit einer Meldung, die man so anzeigen kann. */
export class VrmLoadError extends Error {
	constructor(message: string, options?: { cause?: unknown }) {
		super(message, options);
		this.name = 'VrmLoadError';
	}
}

/**
 * Lädt eine `.vrm`-Datei (VRM 0.x oder 1.0) und gibt das VRM zurück.
 *
 * - VRM-0.x-Modelle werden um 180° gedreht, damit alle Avatare in +Z schauen,
 *   also zur Kamera der 3D-Ansicht.
 * - Das VRM gehört danach dem Aufrufer: Wird es nicht mehr gebraucht,
 *   mit `disposeVrm` freigeben.
 */
export async function loadVrm(source: Blob | ArrayBuffer): Promise<VRM> {
	const buffer = source instanceof ArrayBuffer ? source : await source.arrayBuffer();

	const loader = new GLTFLoader();
	loader.register((parser) => new VRMLoaderPlugin(parser));

	let gltf;
	try {
		gltf = await loader.parseAsync(buffer, '');
	} catch (error) {
		throw new VrmLoadError('Die Datei ist keine gültige VRM-Datei.', { cause: error });
	}

	const vrm = gltf.userData.vrm as VRM | undefined | null;
	if (!vrm) {
		throw new VrmLoadError('Die Datei ist ein 3D-Modell, aber kein VRM-Avatar.');
	}

	// Empfehlung von three-vrm: spart Speicher und Rechenzeit.
	VRMUtils.removeUnnecessaryVertices(gltf.scene);
	VRMUtils.combineSkeletons(gltf.scene);
	VRMUtils.combineMorphs(vrm);

	// VRM 0.x schaut in -Z, VRM 1.0 in +Z. Danach schauen alle in +Z.
	VRMUtils.rotateVRM0(vrm);

	// Skinned Meshes haben oft zu kleine Bounding-Boxen und würden sonst
	// beim Drehen der Kamera teilweise verschwinden.
	vrm.scene.traverse((obj) => {
		obj.frustumCulled = false;
	});

	return vrm;
}

/** Gibt Geometrien, Materialien und Texturen eines VRM frei. Danach ist das VRM unbrauchbar. */
export function disposeVrm(vrm: VRM): void {
	vrm.scene.removeFromParent();
	VRMUtils.deepDispose(vrm.scene);
}
