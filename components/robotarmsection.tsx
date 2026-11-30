"use client";

import dynamic from "next/dynamic";

const RobotArmViewer = dynamic(() => import("./robotarmviewer"), {
	ssr: false,
	loading: () => (
		<div className="flex aspect-4/3 w-full items-center justify-center rounded-2xl bg-[#e8ebf1] text-sm font-medium text-[#545c6e] sm:aspect-16/10">
			Loading 3D model…
		</div>
	),
});

export default function RobotArmSection() {
	return (
		<section id="robotarm" className="w-full bg-[#d7d9e1] px-4 py-12 sm:px-6 md:px-10 md:py-16">
			<div className="mx-auto w-full max-w-6xl">
				<h2 className="text-center text-3xl font-semibold text-[#545c6e] md:text-4xl">Robot Arm</h2>
				<p className="mx-auto mt-3 max-w-2xl text-center text-base leading-relaxed text-[#29496c] md:text-lg">
					An interactive 3D model of an articulated robot arm: base, shoulder, elbow, wrist and gripper.
					Drag the joint sliders to pose it yourself, or let the demo run.
				</p>
				<div className="mt-8 md:mt-10">
					<RobotArmViewer />
				</div>
			</div>
		</section>
	);
}
