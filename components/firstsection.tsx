"use client";

import Image from "next/image";
import { Damion } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import myFace from "../assets/firstpage/MyFace.png";
import myFace4 from "../assets/firstpage/myface4.png";
import facebookIcon from "../assets/footer/facebook.png";
import githubIcon from "../assets/footer/github.png";
import phoneIcon from "../assets/footer/phone.png";

const damion = Damion({
	weight: "400",
	subsets: ["latin"],
});

export default function FirstSection() {
	const [hoverReady, setHoverReady] = useState(false);
	const [visibleRatio, setVisibleRatio] = useState(1);
	const [isFaceHovered, setIsFaceHovered] = useState(false);
	const sectionRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		const timer = setTimeout(() => setHoverReady(true), 3200);
		return () => clearTimeout(timer);
	}, []);

	useEffect(() => {
		const updateVisibleRatio = () => {
			const section = sectionRef.current;
			if (!section) return;

			const rect = section.getBoundingClientRect();
			const viewportHeight = window.innerHeight;
			const visibleHeight = Math.max(
				0,
				Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0)
			);
			const ratio = viewportHeight > 0 ? visibleHeight / viewportHeight : 0;
			setVisibleRatio(Math.max(0, Math.min(1, ratio)));
		};

		updateVisibleRatio();
		window.addEventListener("scroll", updateVisibleRatio, { passive: true });
		window.addEventListener("resize", updateVisibleRatio);

		return () => {
			window.removeEventListener("scroll", updateVisibleRatio);
			window.removeEventListener("resize", updateVisibleRatio);
		};
	}, []);

	const hoverClass = hoverReady ? "hover-shake" : "";
	const pictureMotionClass = hoverReady ? "hover-shake" : "slide-in-bottom-up";
	const darkBoxMotionClass = hoverReady ? "hover-shake" : "slide-in-card";
	const belowThresholdProgress = visibleRatio <= 0.5 ? Math.max(0, visibleRatio / 0.4) : 1;
	const sectionOpacity = 0.55 + 0.45 * belowThresholdProgress;
	const sectionBlurPx = 8 * (1 - belowThresholdProgress);

	return (
		<section
			id="about"
			ref={sectionRef}
			className="w-full overflow-x-hidden bg-[#f5f7f4] pb-2 pt-14 transition-[filter,opacity] duration-300 md:flex md:min-h-svh md:flex-col md:justify-center md:pb-4"
			style={{
				opacity: sectionOpacity,
				filter: `blur(${sectionBlurPx.toFixed(2)}px)`,
			}}
		>
			<div className="px-4 pb-6 pt-6 sm:px-8 md:hidden">
				<div className="mx-auto max-w-xl">
					<div className="slide-in-top-down relative flex justify-center overflow-hidden rounded-2xl bg-[#3f7a17] pt-8">
						<div className="pointer-events-none absolute left-1/2 top-6 h-56 w-56 -translate-x-1/2 rounded-full border border-white/25" />
						<Image
							src={myFace}
							alt="Leonard profile"
							width={360}
							height={380}
							priority
							className="relative h-auto w-52 object-contain sm:w-60"
						/>
					</div>

					<article className="slide-in-card relative -mt-4 rounded-2xl bg-[#ffffff] p-5 text-[#1e2b34] shadow-lg sm:p-7">
						<h1 className="text-3xl font-bold leading-tight sm:text-4xl">
							<span className={`${damion.className} mr-2 text-5xl font-normal text-[#3f7a17]`}>Hi!</span>
							I&apos;m Leonard,
						</h1>
						<p className="mt-2 text-lg leading-6 text-[#3b4852]">and I am a passionate full-stack developer!</p>
						<p className="mt-4 text-base leading-7">
							I build web and mobile applications with a focus on backend development, including APIs,
							databases, and server-side logic. I have experience creating efficient and scalable
							systems while also having basic knowledge in UI design and full-stack development.
						</p>
						<ul className="mt-5 space-y-2 text-sm font-medium text-[#3b4852]">
							<li className="flex items-center gap-2 break-all">
								<Image src={facebookIcon} alt="Facebook" width={14} height={14} className="h-3.5 w-3.5 shrink-0 object-contain brightness-0 opacity-70" />
								web.facebook.com/forrosueloleonard.lape
							</li>
							<li className="flex items-center gap-2">
								<Image src={githubIcon} alt="GitHub" width={14} height={14} className="h-3.5 w-3.5 shrink-0 object-contain brightness-0 opacity-70" />
								github.com/Hachimanka
							</li>
							<li className="flex items-center gap-2">
								<Image src={phoneIcon} alt="Phone" width={14} height={14} className="h-3.5 w-3.5 shrink-0 object-contain brightness-0 opacity-70" />
								(+63)936-5314-156
							</li>
						</ul>
					</article>
				</div>
			</div>

			<div className="relative mx-auto hidden w-full max-w-7xl px-8 pb-20 pt-6 md:block lg:px-12">
				{/* Teal backdrop block */}
				<div
					className={`slide-in-top-down ${hoverClass} absolute left-[14%] top-0 h-[46%] w-[60%] rounded-b-md bg-[#3f7a17]`}
				/>

				<div className="relative grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-end pt-[clamp(5rem,10vw,9rem)]">
					{/* Photo column */}
					<div className="relative flex justify-center self-stretch">
						<div
							className={`slide-in-left-right ${hoverClass} absolute bottom-0 left-[-100vw] right-[-6%] h-[78%] rounded-r-md bg-[#dfe9d3]`}
						/>
						<div className="pointer-events-none absolute left-1/2 top-[30%] aspect-square w-[78%] max-w-96 -translate-x-1/2 rounded-full border border-[#3f7a17]/25" />
						<div className="pointer-events-none absolute left-1/2 top-[38%] aspect-square w-[56%] max-w-72 -translate-x-1/2 rounded-full border border-[#3f7a17]/35" />

						<div
							className={`${pictureMotionClass} relative z-10 mt-auto w-[min(88%,24rem)] translate-y-8`}
							onMouseEnter={() => setIsFaceHovered(true)}
							onMouseLeave={() => setIsFaceHovered(false)}
						>
							<Image
								src={isFaceHovered ? myFace4 : myFace}
								alt="Leonard profile"
								width={360}
								height={380}
								sizes="(min-width: 1280px) 384px, 30vw"
								className="h-auto w-full object-contain mask-[linear-gradient(to_bottom,black_0%,black_86%,transparent_100%)]"
							/>
						</div>
					</div>

					{/* Intro card */}
					<article
						className={`${darkBoxMotionClass} relative z-20 -ml-[6%] mb-[14%] flex min-h-[clamp(22rem,30vw,28rem)] flex-col justify-center rounded-2xl bg-[#ffffff] p-8 text-[#1e2b34] ring-1 ring-[#e0e4e1] shadow-[0_20px_50px_rgba(30,43,52,0.25)] lg:p-12 xl:p-14`}
					>
						<h1 className="text-3xl font-bold leading-tight text-[#1e2b34] lg:text-4xl">
							<span className="typing-line inline-block align-top">
								<span className={`${damion.className} mr-2 text-5xl font-normal text-[#3f7a17] lg:text-6xl`}>Hi!</span>
								<span className="ml-1 inline-block md:ml-2">I&apos;m Leonard,</span>
							</span>
						</h1>
						<p className="mt-2 text-lg leading-7 text-[#3b4852] lg:text-xl">
							and I am a passionate full-stack developer!
						</p>

						<p className="mt-6 max-w-[62ch] text-base leading-7 lg:mt-8 lg:text-lg lg:leading-8">
							I build web and mobile applications with a focus on backend development, including APIs,
							databases, and server-side logic. I have experience creating efficient and scalable systems
							while also having basic knowledge in UI design and full-stack development.
						</p>

						<div className="links-slide-in mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[#3b4852] lg:mt-10">
							<span className="inline-flex items-center gap-2">
								<Image src={facebookIcon} alt="Facebook" width={14} height={14} className="h-3.5 w-3.5 object-contain brightness-0 opacity-70" />
								web.facebook.com/forrosueloleonard.lape
							</span>
							<span className="inline-flex items-center gap-2">
								<Image src={githubIcon} alt="GitHub" width={14} height={14} className="h-3.5 w-3.5 object-contain brightness-0 opacity-70" />
								github.com/Hachimanka
							</span>
							<span className="inline-flex items-center gap-2">
								<Image src={phoneIcon} alt="Phone" width={14} height={14} className="h-3.5 w-3.5 object-contain brightness-0 opacity-70" />
								(+63)936-5314-156
							</span>
						</div>
					</article>
				</div>
			</div>
		</section>
	);
}
