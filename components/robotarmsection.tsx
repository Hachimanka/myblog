"use client";

import { useState } from "react";

const MODEL_URL = "/robocoach/arm.html";

const specs = [
	{ label: "Joints", value: "3-DOF + tilt servo" },
	{ label: "Motors", value: "3× NEMA17 steppers" },
	{ label: "Gearboxes", value: "Planetary 5:1 · 25:1" },
	{ label: "Face screen", value: "7″ 1024×600, self-levelling" },
	{ label: "Vision", value: "Webcam tracks your face" },
	{ label: "Controller", value: "Raspberry Pi 4 + ESP32" },
	{ label: "Height", value: "663 mm" },
	{ label: "Base", value: "350 × 350 mm" },
];

export default function RobotArmSection() {
	const [modelLoaded, setModelLoaded] = useState(false);

	return (
		<section id="robotarm" className="w-full bg-[#0f1419] px-4 py-14 text-white sm:px-6 md:px-10 md:py-20">
			<div className="mx-auto w-full max-w-7xl">
				<div className="mx-auto max-w-3xl text-center">
					<p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8fd16a]">Robot Arm</p>
					<h2 className="mt-2 text-4xl font-semibold md:text-5xl">
						Robo<span className="text-[#8fd16a]">Coach</span>
					</h2>
					<p className="mt-2 text-lg text-white/70">Practise before it counts.</p>
					<p className="mt-5 text-base leading-relaxed text-white/85 md:text-lg">
						An interview-practice robot: a 7″ face screen on a 3-joint arm that follows you with a webcam,
						asks real questions and gives honest feedback. It comes with a mobile app for your sessions and
						scores, and a controller dashboard that runs the whole robot.
					</p>
				</div>

				<div className="mt-10 grid gap-6 lg:mt-12 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
					<figure className="overflow-hidden rounded-2xl bg-black shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
						<video
							className="aspect-video w-full"
							src="/robocoach/robocoach.mp4"
							poster="/robocoach/poster.jpg"
							controls
							playsInline
							preload="metadata"
						>
							Your browser can&apos;t play this video.
						</video>
						<figcaption className="bg-[#0b0f13] px-4 py-2 text-xs text-white/55">
							RoboCoach promo. Music: &ldquo;Inspired&rdquo; by Kevin MacLeod (incompetech.com), CC BY 4.0.
						</figcaption>
					</figure>

					<div className="rounded-2xl bg-[#1a232b] p-5 sm:p-6">
						<h3 className="text-lg font-semibold">Build specs</h3>
						<dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
							{specs.map((spec) => (
								<div key={spec.label} className="border-b border-white/10 pb-2">
									<dt className="text-xs uppercase tracking-wider text-white/50">{spec.label}</dt>
									<dd className="mt-0.5 text-sm font-medium text-white/90">{spec.value}</dd>
								</div>
							))}
						</dl>
						<p className="mt-5 text-sm text-white/60">Built with Divan and Michael.</p>
					</div>
				</div>

				<div className="mt-10 lg:mt-14">
					<div className="flex flex-wrap items-end justify-between gap-3">
						<div>
							<h3 className="text-2xl font-semibold">Interactive 3D model</h3>
							<p className="mt-1 text-sm text-white/65">
								Move each joint, explode the six modules, cut sections and look inside the control base.
							</p>
						</div>
						<a
							href={MODEL_URL}
							target="_blank"
							rel="noreferrer"
							className="hidden rounded-full bg-white/10 px-4 py-2 text-sm font-semibold transition-colors hover:bg-white/20 lg:inline-flex"
						>
							Open full screen ↗
						</a>
					</div>

					{/* Phones/tablets: open the model full screen; nested scrolling inside an embed is awkward on touch. */}
					<a
						href={MODEL_URL}
						target="_blank"
						rel="noreferrer"
						className="group relative mt-5 flex aspect-4/3 items-center justify-center overflow-hidden rounded-2xl bg-cover bg-center shadow-[0_20px_50px_rgba(0,0,0,0.35)] sm:aspect-video lg:hidden"
						style={{ backgroundImage: "linear-gradient(rgba(15,20,25,0.5), rgba(15,20,25,0.8)), url(/robocoach/poster.jpg)" }}
					>
						<span className="rounded-full bg-[#8fd16a] px-6 py-3 text-base font-semibold text-[#0b0f13] shadow-lg transition-transform group-hover:scale-105">
							Open interactive 3D model ↗
						</span>
					</a>

					<div className="relative mt-5 hidden h-[min(88svh,860px)] min-h-140 overflow-hidden lg:block rounded-2xl bg-[#0b0f13] shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
						{modelLoaded ? (
							<iframe
								src={MODEL_URL}
								title="RoboCoach 3-DOF screen arm, interactive 3D model"
								className="h-full w-full border-0"
								loading="lazy"
								allow="fullscreen"
							/>
						) : (
							<button
								type="button"
								onClick={() => setModelLoaded(true)}
								className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-cover bg-center"
								style={{ backgroundImage: "linear-gradient(rgba(15,20,25,0.55), rgba(15,20,25,0.8)), url(/robocoach/poster.jpg)" }}
							>
								<span className="rounded-full bg-[#8fd16a] px-6 py-3 text-base font-semibold text-[#0b0f13] shadow-lg transition-transform group-hover:scale-105">
									Load interactive 3D model
								</span>
								<span className="text-sm text-white/70">About 0.7 MB · drag to orbit, scroll to zoom</span>
							</button>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}
