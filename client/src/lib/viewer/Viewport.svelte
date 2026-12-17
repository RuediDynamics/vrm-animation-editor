<!--
	3D view: scene with camera, orbit controls, lights and a floor grid.
	Shows the given VRM and calls vrm.update(delta) every frame.

	The view does not free the VRM when it changes. The owner does that with
	disposeVrm() from #lib/vrm/loadVrm.js once it no longer needs it.

	Keep the VRM in $state.raw, not $state, in the caller: $state would wrap the
	Three.js objects in proxies, and Three.js does not work with them.
-->
<script lang="ts">
	import * as THREE from 'three';
	import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
	import type { VRM } from '@pixiv/three-vrm';

	interface Props {
		/** Avatar to show. `null` shows the empty stage. */
		vrm?: VRM | null;
		/** Called every frame before rendering, e.g. to apply a pose. */
		onframe?: (delta: number) => void;
	}

	let { vrm = null, onframe }: Props = $props();

	let container = $state<HTMLDivElement>();
	let canvas = $state<HTMLCanvasElement>();

	// The scene does not need the DOM, so it can be created right away.
	const scene = new THREE.Scene();

	const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
	camera.position.set(0, 1.2, 4);

	const keyLight = new THREE.DirectionalLight(0xffffff, Math.PI);
	keyLight.position.set(1, 1, 1).normalize();
	scene.add(keyLight);
	scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 0.6));

	const grid = new THREE.GridHelper(10, 20, 0x888888, 0xcccccc);
	scene.add(grid);

	let controls: OrbitControls | undefined;
	let current: VRM | null = null;

	/** Moves the camera so that the whole avatar is visible from the front. */
	function frameAvatar(target: VRM) {
		const box = new THREE.Box3().setFromObject(target.scene);
		if (box.isEmpty()) return;
		const size = box.getSize(new THREE.Vector3());
		const center = box.getCenter(new THREE.Vector3());

		// Aim horizontally at the hips, not at the centre of the bounding box:
		// accessories such as long hair or wings would push the avatar off-centre.
		const hips = target.humanoid.getNormalizedBoneNode('hips');
		if (hips) {
			const hipsPos = hips.getWorldPosition(new THREE.Vector3());
			center.x = hipsPos.x;
			center.z = hipsPos.z;
			size.x = 2 * Math.max(box.max.x - center.x, center.x - box.min.x);
		}

		// Distance at which height and width fit into the view, plus some margin.
		const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
		const fitHeight = size.y / 2 / tanHalfFov;
		const fitWidth = size.x / 2 / (tanHalfFov * camera.aspect);
		const distance = Math.max(fitHeight, fitWidth) * 1.2 + size.z / 2;

		camera.position.set(center.x, center.y, center.z + distance);
		camera.near = distance / 100;
		camera.far = distance * 100;
		camera.updateProjectionMatrix();
		controls?.target.copy(center);
		controls?.update();
	}

	// Renderer, orbit controls, resizing and render loop.
	$effect(() => {
		if (!canvas || !container) return;
		const host = container;

		const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
		renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

		const orbit = new OrbitControls(camera, canvas);
		orbit.screenSpacePanning = true;
		orbit.enableDamping = true;
		orbit.target.set(0, 1, 0);
		orbit.update();
		controls = orbit;

		const resize = () => {
			const { clientWidth: width, clientHeight: height } = host;
			if (width === 0 || height === 0) return;
			renderer.setSize(width, height, false);
			camera.aspect = width / height;
			camera.updateProjectionMatrix();
		};
		const observer = new ResizeObserver(resize);
		observer.observe(host);
		resize();

		const timer = new THREE.Timer();
		timer.connect(document);

		renderer.setAnimationLoop((time) => {
			timer.update(time);
			const delta = timer.getDelta();
			onframe?.(delta);
			current?.update(delta);
			orbit.update();
			renderer.render(scene, camera);
		});

		return () => {
			renderer.setAnimationLoop(null);
			observer.disconnect();
			timer.dispose();
			orbit.dispose();
			controls = undefined;
			renderer.dispose();
			// Release the WebGL context right away. Browsers only allow about 16 at once,
			// and switching between projects often would otherwise pile them up.
			renderer.forceContextLoss();
		};
	});

	// Add the avatar to the scene and remove it again when it changes.
	$effect(() => {
		const next = vrm;
		if (!next) return;

		scene.add(next.scene);
		current = next;
		frameAvatar(next);

		return () => {
			scene.remove(next.scene);
			if (current === next) current = null;
		};
	});

	// Free the grid's geometry and material when the view is removed.
	$effect(() => () => grid.dispose());
</script>

<div class="viewport" bind:this={container}>
	<canvas bind:this={canvas} aria-label="3D view of the avatar"></canvas>
</div>

<style>
	.viewport {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 0;
		overflow: hidden;
		background: var(--viewport-bg, #ececec);
	}

	canvas {
		display: block;
		width: 100%;
		height: 100%;
		touch-action: none;
	}
</style>
