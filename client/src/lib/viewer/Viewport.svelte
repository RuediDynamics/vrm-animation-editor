<!--
	3D-Ansicht: Szene mit Kamera, Kamera-Steuerung, Licht und Bodenraster.
	Zeigt das übergebene VRM an und ruft in jedem Frame vrm.update(delta) auf.

	Die Ansicht gibt das VRM nicht frei, wenn es wechselt. Das macht der Besitzer
	mit disposeVrm() aus #lib/vrm/loadVrm, sobald er es nicht mehr braucht.

	Das VRM im Aufrufer mit $state.raw halten, nicht mit $state: $state würde
	die Three.js-Objekte in Proxys verpacken, und Three.js kommt damit nicht zurecht.
-->
<script lang="ts">
	import * as THREE from 'three';
	import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
	import type { VRM } from '@pixiv/three-vrm';

	interface Props {
		/** Avatar, der angezeigt wird. `null` zeigt nur die leere Bühne. */
		vrm?: VRM | null;
		/** Wird in jedem Frame vor dem Rendern aufgerufen, z. B. um eine Pose anzuwenden. */
		onframe?: (delta: number) => void;
	}

	let { vrm = null, onframe }: Props = $props();

	let container = $state<HTMLDivElement>();
	let canvas = $state<HTMLCanvasElement>();

	// Szene ohne DOM-Bezug: kann sofort angelegt werden.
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

	/** Kamera so setzen, dass der ganze Avatar von vorn zu sehen ist. */
	function frameAvatar(target: VRM) {
		const box = new THREE.Box3().setFromObject(target.scene);
		if (box.isEmpty()) return;
		const size = box.getSize(new THREE.Vector3());
		const center = box.getCenter(new THREE.Vector3());

		// Waagerecht auf die Hüfte zielen, nicht auf die Mitte der Bounding-Box:
		// Zubehör wie lange Haare oder Flügel würde den Avatar sonst aus der Mitte schieben.
		const hips = target.humanoid.getNormalizedBoneNode('hips');
		if (hips) {
			const hipsPos = hips.getWorldPosition(new THREE.Vector3());
			center.x = hipsPos.x;
			center.z = hipsPos.z;
			size.x = 2 * Math.max(box.max.x - center.x, center.x - box.min.x);
		}

		// Abstand, bei dem Höhe und Breite ins Bild passen, plus etwas Rand.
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

	// Renderer, Kamera-Steuerung, Größenanpassung und Render-Loop.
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
		};
	});

	// Avatar in die Szene hängen und beim Wechsel wieder herausnehmen.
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

	// Geometrie und Material des Rasters beim Entfernen der Ansicht freigeben.
	$effect(() => () => grid.dispose());
</script>

<div class="viewport" bind:this={container}>
	<canvas bind:this={canvas} aria-label="3D-Ansicht des Avatars"></canvas>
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
