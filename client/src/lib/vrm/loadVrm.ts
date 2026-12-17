import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { VRMLoaderPlugin, VRMUtils, type VRM } from '@pixiv/three-vrm';

/** Error while loading a VRM file. The message can be shown to the user as is. */
export class VrmLoadError extends Error {
	constructor(message: string, options?: { cause?: unknown }) {
		super(message, options);
		this.name = 'VrmLoadError';
	}
}

/**
 * Loads a `.vrm` file (VRM 0.x or 1.0) and returns the VRM.
 *
 * - VRM 0.x models are turned by 180° so that every avatar faces +Z,
 *   i.e. towards the camera of the 3D view.
 * - The caller owns the returned VRM: once it is no longer needed,
 *   free it with `disposeVrm`.
 */
export async function loadVrm(source: Blob | ArrayBuffer): Promise<VRM> {
	const buffer = source instanceof ArrayBuffer ? source : await source.arrayBuffer();

	const loader = new GLTFLoader();
	loader.register((parser) => new VRMLoaderPlugin(parser));

	let gltf;
	try {
		gltf = await loader.parseAsync(buffer, '');
	} catch (error) {
		throw new VrmLoadError('The file is not a valid VRM file.', { cause: error });
	}

	const vrm = gltf.userData.vrm as VRM | undefined | null;
	if (!vrm) {
		throw new VrmLoadError('The file is a 3D model, but not a VRM avatar.');
	}

	// Recommended by three-vrm: saves memory and render time.
	VRMUtils.removeUnnecessaryVertices(gltf.scene);
	VRMUtils.combineSkeletons(gltf.scene);
	VRMUtils.combineMorphs(vrm);

	// VRM 0.x faces -Z, VRM 1.0 faces +Z. Afterwards all of them face +Z.
	VRMUtils.rotateVRM0(vrm);

	// Skinned meshes often have bounding boxes that are too small, so parts of
	// the avatar would disappear while orbiting the camera.
	vrm.scene.traverse((obj) => {
		obj.frustumCulled = false;
	});

	return vrm;
}

/** Frees the geometries, materials and textures of a VRM. The VRM is unusable afterwards. */
export function disposeVrm(vrm: VRM): void {
	vrm.scene.removeFromParent();
	VRMUtils.deepDispose(vrm.scene);
}
