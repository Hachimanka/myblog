"use client";

import { useEffect, useRef, useState } from "react";

type Pose = { base: number; shoulder: number; elbow: number; wrist: number; grip: number };

const DEFAULT_POSE: Pose = { base: 0, shoulder: 35, elbow: -70, wrist: 25, grip: 60 };

const JOINTS: { key: keyof Pose; label: string; min: number; max: number; unit: string }[] = [
	{ key: "base", label: "Base", min: -180, max: 180, unit: "°" },
	{ key: "shoulder", label: "Shoulder", min: 0, max: 90, unit: "°" },
	{ key: "elbow", label: "Elbow", min: -130, max: 0, unit: "°" },
	{ key: "wrist", label: "Wrist", min: -90, max: 90, unit: "°" },
	{ key: "grip", label: "Gripper", min: 0, max: 100, unit: "%" },
];

export default function RobotArmViewer() {
	const mountRef = useRef<HTMLDivElement | null>(null);
	const poseRef = useRef<Pose>({ ...DEFAULT_POSE });
	const autoRef = useRef(true);
	const [pose, setPose] = useState<Pose>({ ...DEFAULT_POSE });
	const [auto, setAuto] = useState(true);
	const [ready, setReady] = useState(false);

	useEffect(() => {
		autoRef.current = auto;
	}, [auto]);

	useEffect(() => {
		const mount = mountRef.current;
		if (!mount) return;

		let disposed = false;
		let frameId = 0;
		let cleanup: (() => void) | null = null;

		(async () => {
			const THREE = await import("three");
			const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
			if (disposed) return;

			const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			if (reduceMotion) {
				autoRef.current = false;
				setAuto(false);
			}

			const scene = new THREE.Scene();
			const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
			camera.position.set(5.2, 4.2, 6.2);

			const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
			renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
			renderer.shadowMap.enabled = true;
			renderer.shadowMap.type = THREE.PCFSoftShadowMap;
			mount.appendChild(renderer.domElement);
			renderer.domElement.style.display = "block";
			renderer.domElement.style.width = "100%";
			renderer.domElement.style.height = "100%";

			const controls = new OrbitControls(camera, renderer.domElement);
			controls.target.set(0, 1.6, 0);
			controls.enableDamping = true;
			controls.enableZoom = false;
			controls.enablePan = false;
			controls.minPolarAngle = 0.2;
			controls.maxPolarAngle = Math.PI / 2.05;
			// Let vertical swipes scroll the page on touch screens; horizontal drags orbit.
			renderer.domElement.style.touchAction = "pan-y";

			scene.add(new THREE.HemisphereLight(0xffffff, 0x8a97a8, 1.1));
			const sun = new THREE.DirectionalLight(0xffffff, 2.2);
			sun.position.set(4, 8, 5);
			sun.castShadow = true;
			sun.shadow.mapSize.set(1024, 1024);
			sun.shadow.camera.left = -6;
			sun.shadow.camera.right = 6;
			sun.shadow.camera.top = 6;
			sun.shadow.camera.bottom = -6;
			scene.add(sun);

			const steel = new THREE.MeshStandardMaterial({ color: 0xb9c6d2, metalness: 0.55, roughness: 0.4 });
			const accent = new THREE.MeshStandardMaterial({ color: 0x4a6f76, metalness: 0.3, roughness: 0.45 });
			const dark = new THREE.MeshStandardMaterial({ color: 0x2b3442, metalness: 0.6, roughness: 0.35 });
			const glow = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.6 });

			const mesh = (geo: import("three").BufferGeometry, mat: import("three").Material) => {
				const m = new THREE.Mesh(geo, mat);
				m.castShadow = true;
				m.receiveShadow = true;
				return m;
			};

			// Floor
			const floor = new THREE.Mesh(
				new THREE.CircleGeometry(5, 64),
				new THREE.MeshStandardMaterial({ color: 0xcfd5df, roughness: 0.9 })
			);
			floor.rotation.x = -Math.PI / 2;
			floor.receiveShadow = true;
			scene.add(floor);
			const grid = new THREE.PolarGridHelper(5, 12, 6, 64, 0x9aa7b8, 0x9aa7b8);
			grid.position.y = 0.01;
			(grid.material as import("three").Material).opacity = 0.4;
			(grid.material as import("three").Material).transparent = true;
			scene.add(grid);

			// Base + turret (yaw)
			const base = mesh(new THREE.CylinderGeometry(1.1, 1.3, 0.35, 48), dark);
			base.position.y = 0.175;
			scene.add(base);

			const turret = new THREE.Group();
			turret.position.y = 0.35;
			scene.add(turret);
			const turretBody = mesh(new THREE.CylinderGeometry(0.8, 0.9, 0.5, 48), accent);
			turretBody.position.y = 0.25;
			turret.add(turretBody);

			// Shoulder (pitch about Z)
			const shoulder = new THREE.Group();
			shoulder.position.set(0, 0.7, 0);
			turret.add(shoulder);
			const shoulderJoint = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.9, 32), dark);
			shoulderJoint.rotation.x = Math.PI / 2;
			shoulder.add(shoulderJoint);
			const upperLen = 2.1;
			const upper = mesh(new THREE.BoxGeometry(0.42, upperLen, 0.5), steel);
			upper.position.y = upperLen / 2;
			shoulder.add(upper);

			// Elbow
			const elbow = new THREE.Group();
			elbow.position.y = upperLen;
			shoulder.add(elbow);
			const elbowJoint = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.75, 32), dark);
			elbowJoint.rotation.x = Math.PI / 2;
			elbow.add(elbowJoint);
			const foreLen = 1.8;
			const fore = mesh(new THREE.BoxGeometry(0.34, foreLen, 0.4), accent);
			fore.position.y = foreLen / 2;
			elbow.add(fore);

			// Wrist
			const wrist = new THREE.Group();
			wrist.position.y = foreLen;
			elbow.add(wrist);
			const wristJoint = mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.6, 32), dark);
			wristJoint.rotation.x = Math.PI / 2;
			wrist.add(wristJoint);
			const palm = mesh(new THREE.BoxGeometry(0.7, 0.22, 0.34), steel);
			palm.position.y = 0.28;
			wrist.add(palm);
			const lamp = mesh(new THREE.SphereGeometry(0.06, 16, 16), glow);
			lamp.position.set(0, 0.28, 0.18);
			wrist.add(lamp);

			const fingerGeo = new THREE.BoxGeometry(0.12, 0.6, 0.26);
			const fingerL = mesh(fingerGeo, dark);
			const fingerR = mesh(fingerGeo, dark);
			fingerL.position.y = 0.3;
			fingerR.position.y = 0.3;
			const fL = new THREE.Group();
			const fR = new THREE.Group();
			fL.position.set(-0.2, 0.39, 0);
			fR.position.set(0.2, 0.39, 0);
			fL.add(fingerL);
			fR.add(fingerR);
			wrist.add(fL, fR);

			const resize = () => {
				const { clientWidth: w, clientHeight: h } = mount;
				if (!w || !h) return;
				renderer.setSize(w, h, false);
				camera.aspect = w / h;
				camera.updateProjectionMatrix();
			};
			resize();
			const ro = new ResizeObserver(resize);
			ro.observe(mount);

			let visible = true;
			const io = new IntersectionObserver(([entry]) => {
				visible = entry.isIntersecting;
			});
			io.observe(mount);

			const rad = THREE.MathUtils.degToRad;
			const clock = new THREE.Clock();
			let lastUiSync = 0;

			const tick = () => {
				frameId = requestAnimationFrame(tick);
				if (!visible) return;
				const t = clock.getElapsedTime();
				const p = poseRef.current;

				if (autoRef.current) {
					p.base = Math.sin(t * 0.5) * 120;
					p.shoulder = 45 + Math.sin(t * 0.8) * 30;
					p.elbow = -75 + Math.sin(t * 1.1 + 1) * 40;
					p.wrist = Math.sin(t * 1.4) * 50;
					p.grip = 50 + Math.sin(t * 1.9) * 50;
					if (t - lastUiSync > 0.12) {
						lastUiSync = t;
						setPose({ ...p });
					}
				}

				turret.rotation.y = rad(p.base);
				// "Forward" lean: shoulder 0 = straight up, 90 = horizontal.
				shoulder.rotation.z = -rad(p.shoulder);
				elbow.rotation.z = -rad(p.elbow);
				wrist.rotation.z = -rad(p.wrist);
				const open = 0.12 + (p.grip / 100) * 0.2;
				fL.position.x = -open;
				fR.position.x = open;

				controls.update();
				renderer.render(scene, camera);
			};
			tick();
			setReady(true);

			cleanup = () => {
				cancelAnimationFrame(frameId);
				ro.disconnect();
				io.disconnect();
				controls.dispose();
				scene.traverse((o) => {
					const m = o as import("three").Mesh;
					m.geometry?.dispose?.();
					const mat = m.material as import("three").Material | import("three").Material[] | undefined;
					if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
					else mat?.dispose?.();
				});
				renderer.dispose();
				renderer.domElement.remove();
			};
		})();

		return () => {
			disposed = true;
			cancelAnimationFrame(frameId);
			cleanup?.();
		};
	}, []);

	const onSlide = (key: keyof Pose, value: number) => {
		autoRef.current = false;
		setAuto(false);
		poseRef.current = { ...poseRef.current, [key]: value };
		setPose(poseRef.current);
	};

	const reset = () => {
		autoRef.current = false;
		setAuto(false);
		poseRef.current = { ...DEFAULT_POSE };
		setPose({ ...DEFAULT_POSE });
	};

	return (
		<div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-stretch">
			<div className="relative overflow-hidden rounded-2xl bg-linear-to-b from-[#e8ebf1] to-[#c5ccd8] shadow-[0_16px_40px_rgba(62,76,98,0.22)]">
				<div ref={mountRef} className="aspect-4/3 w-full sm:aspect-16/10 lg:aspect-auto lg:h-full lg:min-h-105" role="img" aria-label="Interactive 3D model of a robot arm" />
				{!ready && (
					<div className="absolute inset-0 flex items-center justify-center text-sm font-medium text-[#545c6e]">Loading 3D model…</div>
				)}
				<p className="pointer-events-none absolute bottom-2 left-3 right-3 text-center text-xs text-[#545c6e]/80">
					Drag sideways to rotate the view
				</p>
			</div>

			<div className="rounded-2xl bg-[#49627a] p-5 text-white sm:p-6">
				<div className="flex items-center justify-between gap-3">
					<h3 className="text-lg font-semibold">Joint controls</h3>
					<div className="flex gap-2">
						<button
							type="button"
							onClick={() => setAuto((v) => !v)}
							aria-pressed={auto}
							className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-white/25"
						>
							{auto ? "Pause demo" : "Play demo"}
						</button>
						<button
							type="button"
							onClick={reset}
							className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold transition-colors hover:bg-white/25"
						>
							Reset
						</button>
					</div>
				</div>

				<div className="mt-5 space-y-4">
					{JOINTS.map((j) => (
						<label key={j.key} className="block">
							<span className="flex items-center justify-between text-sm font-medium">
								<span>{j.label}</span>
								<span className="tabular-nums text-white/80">
									{Math.round(pose[j.key])}
									{j.unit}
								</span>
							</span>
							<input
								type="range"
								min={j.min}
								max={j.max}
								value={Math.round(pose[j.key])}
								onChange={(e) => onSlide(j.key, Number(e.target.value))}
								className="mt-1 h-6 w-full cursor-pointer accent-[#f59e0b]"
							/>
						</label>
					))}
				</div>
			</div>
		</div>
	);
}
