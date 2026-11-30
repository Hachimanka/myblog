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

const heroLinks = [
	{ href: "https://web.facebook.com/forrosueloleonard.lape", label: "web.facebook.com/forrosueloleonard.lape", icon: facebookIcon, alt: "Facebook" },
	{ href: "https://github.com/Hachimanka", label: "github.com/Hachimanka", icon: githubIcon, alt: "GitHub" },
	{ href: "tel:+639365314156", label: "(+63)936-5314-156", icon: phoneIcon, alt: "Phone" },
];

function HeroLinks({ className }: { className: string }) {
	return (
		<div className={className}>
			{heroLinks.map((link) => (
				<span key={link.href}>
					<a
						href={link.href}
						target={link.href.startsWith("http") ? "_blank" : undefined}
						rel={link.href.startsWith("http") ? "noreferrer" : undefined}
						className="group inline-flex items-center gap-2 break-all text-sm font-medium text-ink-2 transition-colors hover:text-brand"
					>
						<Image
							src={link.icon}
							alt={link.alt}
							width={14}
							height={14}
							className="h-3.5 w-3.5 shrink-0 object-contain opacity-70 brightness-0 group-hover:opacity-100 dark:brightness-100"
						/>
						{link.label}
					</a>
				</span>
			))}
		</div>
	);
}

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
			className="w-full overflow-hidden bg-page pt-16 transition-[filter,opacity] duration-300"
			style={{
				opacity: sectionOpacity,
				filter: `blur(${sectionBlurPx.toFixed(2)}px)`,
			}}
		>
			<div className="px-4 pb-6 pt-6 sm:px-8 lg:hidden">
				<div className="mx-auto max-w-xl">
					<div className="slide-in-top-down relative flex justify-center overflow-hidden rounded-2xl bg-brand-block pt-8">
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

					<article className="slide-in-card relative -mt-4 rounded-2xl bg-surface p-5 text-ink shadow-[0_12px_32px_rgba(15,20,25,0.12)] ring-1 ring-line sm:p-7">
						<h1 className="text-3xl font-bold leading-tight sm:text-4xl">
							<span className={`${damion.className} mr-2 text-5xl font-normal text-brand`}>Hi!</span>
							I&apos;m Leonard,
						</h1>
						<p className="mt-2 text-lg leading-6 text-ink-2">and I am a passionate full-stack developer!</p>
						<p className="mt-4 text-base leading-7">
							I build web and mobile applications with a focus on backend development, including APIs,
							databases, and server-side logic. I have experience creating efficient and scalable
							systems while also having basic knowledge in UI design and full-stack development.
						</p>
						<div className="mt-5 flex flex-wrap gap-3">
							<a href="#projects" className="rounded-full bg-brand-block px-5 py-2.5 text-sm font-semibold text-white">
								View my work
							</a>
							<a href="#contact" className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink">
								Contact me
							</a>
						</div>
						<HeroLinks className="mt-5 flex flex-col gap-2.5" />
					</article>
				</div>
			</div>

			<div className="relative hidden h-[calc(100svh-4rem)] max-h-[68rem] min-h-[36rem] w-full lg:block">
				{/* Green block hanging from the navbar */}
				<div
					className={`slide-in-top-down ${hoverClass} absolute left-[20%] top-0 h-[42%] w-[46%] rounded-b-2xl bg-brand-block`}
				/>
				{/* Frame (not animated) shared by the light block and the photo, so they always line up.
				    The block and the photo are siblings, so each keeps its own hover animation. */}
				<div className="absolute bottom-[6%] left-0 z-10 h-[56%] w-[47%]">
					<div
						className={`slide-in-left-right ${hoverClass} absolute inset-0 rounded-r-2xl bg-brand-tint`}
					/>

					{/* Photo sized from the block, centred, hanging below its bottom edge with a soft fade */}
					<div className="absolute -bottom-[9%] left-1/2 aspect-[360/380] h-[92%] max-w-[90%] -translate-x-1/2">
						<div className="pointer-events-none absolute left-1/2 top-[-12%] aspect-square w-[98%] -translate-x-1/2 rounded-full border border-brand/25" />
						<div className="pointer-events-none absolute left-1/2 top-[-1%] aspect-square w-[70%] -translate-x-1/2 rounded-full border border-brand/35" />
						<div
							className={`${pictureMotionClass} relative h-full`}
							onMouseEnter={() => setIsFaceHovered(true)}
							onMouseLeave={() => setIsFaceHovered(false)}
						>
							{/* Both faces are loaded up front and cross-faded, so the hover swap is instant. */}
							<Image
								src={myFace}
								alt="Leonard profile"
								width={360}
								height={380}
								sizes="(min-width: 1024px) 30vw, 360px"
								className={`block h-full w-full object-contain object-bottom mask-[linear-gradient(to_bottom,black_0%,black_86%,transparent_100%)] transition-opacity duration-150 ${isFaceHovered ? "opacity-0" : "opacity-100"}`}
							/>
							<Image
								src={myFace4}
								alt=""
								aria-hidden="true"
								width={360}
								height={380}
								sizes="(min-width: 1024px) 30vw, 360px"
								className={`absolute inset-0 h-full w-full object-contain object-bottom mask-[linear-gradient(to_bottom,black_0%,black_86%,transparent_100%)] transition-opacity duration-150 ${isFaceHovered ? "opacity-100" : "opacity-0"}`}
							/>
							<div className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-page/30 backdrop-blur-[1px]" />
						</div>
					</div>
				</div>

				{/* Intro card running to the right edge */}
				<article
					className={`${darkBoxMotionClass} absolute right-0 top-[15%] z-20 w-[57%] rounded-l-2xl bg-surface py-[clamp(2rem,5svh,3.5rem)] pl-[clamp(2rem,4vw,4.5rem)] pr-[max(2rem,calc((100vw-80rem)/2+3rem))] text-ink shadow-[0_24px_60px_rgba(15,20,25,0.18)] ring-1 ring-line`}
				>
					<h1 className="text-3xl font-bold leading-tight text-ink lg:text-4xl">
						<span className="typing-line inline-block align-top">
							<span className={`${damion.className} mr-2 text-5xl font-normal text-brand lg:text-6xl`}>Hi!</span>
							<span className="ml-1 inline-block md:ml-2">I&apos;m Leonard,</span>
						</span>
					</h1>
					<p className="mt-2 text-lg leading-7 text-ink-2 lg:text-xl">and I am a passionate full-stack developer!</p>

					<p className="mt-5 max-w-[62ch] text-base leading-7 text-ink-2 lg:mt-6 lg:text-lg lg:leading-8">
						I build web and mobile applications with a focus on backend development, including APIs,
						databases, and server-side logic. I have experience creating efficient and scalable systems
						while also having basic knowledge in UI design and full-stack development.
					</p>

					<div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
						<a
							href="#projects"
							className="rounded-full bg-brand-block px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
						>
							View my work
						</a>
						<a
							href="#contact"
							className="rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
						>
							Contact me
						</a>
					</div>

					<HeroLinks className="links-slide-in mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 lg:mt-8" />
				</article>
			</div>
		</section>
	);
}
