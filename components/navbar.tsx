"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useTheme } from "./usetheme";
import myLogo from "../assets/navbar/mylogo.png";

const navLinks = [
	{ id: "aboutme", label: "About" },
	{ id: "projects", label: "Projects" },
	{ id: "experience", label: "Experience" },
	{ id: "robotarm", label: "RoboCoach" },
	{ id: "skills", label: "Skills" },
	{ id: "contact", label: "Contact" },
];

const RESUME_URL = "https://drive.google.com/drive/folders/1FNzOdgGRDz_RezNOV2jILQqXiCIJ6SgU?usp=drive_link";
const NAV_HEIGHT = 64;

function ThemeIcon({ dark }: { dark: boolean }) {
	return dark ? (
		<svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
			<path d="M6.76 4.84 5.35 3.43 3.93 4.85l1.42 1.41zM1 13h3v-2H1zm10-9h2V1h-2zm9.07.85-1.41-1.42-1.41 1.42 1.41 1.41zM17.24 19.16l1.41 1.41 1.42-1.41-1.42-1.41zM20 13h3v-2h-3zM11 23h2v-3h-2zm-7.07-3.44 1.41 1.41 1.42-1.41-1.42-1.41zM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10" />
		</svg>
	) : (
		<svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
			<path d="M21.75 15.5A9 9 0 0 1 12.5 2.25 10 10 0 1 0 21.75 15.5" />
		</svg>
	);
}

export default function Navbar() {
	const { isDarkMode, toggleDarkMode } = useTheme();
	const [menuOpen, setMenuOpen] = useState(false);
	const [activeId, setActiveId] = useState<string | null>(null);
	const [scrolled, setScrolled] = useState(false);

	const scrollToSection = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
		event.preventDefault();
		setMenuOpen(false);
		const target = document.getElementById(targetId);
		if (!target) return;
		const top = target.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT + 1;
		window.scrollTo({ top, behavior: "smooth" });
	};

	// Highlight the section currently under the navbar.
	useEffect(() => {
		const sections = navLinks
			.map((link) => document.getElementById(link.id))
			.filter((el): el is HTMLElement => el !== null);

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries.filter((entry) => entry.isIntersecting);
				if (visible.length > 0) setActiveId(visible[0].target.id);
			},
			{ rootMargin: `-${NAV_HEIGHT + 8}px 0px -60% 0px` }
		);
		sections.forEach((section) => observer.observe(section));

		const onScroll = () => {
			setScrolled(window.scrollY > 8);
			if (window.scrollY < 120) setActiveId(null);
		};
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });

		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", onScroll);
		};
	}, []);

	useEffect(() => {
		if (!menuOpen) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") setMenuOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [menuOpen]);

	return (
		<header
			className={`fixed inset-x-0 top-0 z-50 border-b bg-nav backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
				scrolled || menuOpen ? "border-line shadow-[0_6px_24px_rgba(15,20,25,0.08)]" : "border-transparent"
			}`}
		>
			<div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-12">
				<a
					href="#about"
					onClick={(event) => scrollToSection(event, "about")}
					aria-label="Back to top"
					className="flex shrink-0 items-center gap-2.5"
				>
					<Image
						src={myLogo}
						alt="LLF logo"
						width={50}
						height={30}
						priority
						className="h-auto w-10 object-contain brightness-0 transition-transform duration-300 hover:scale-105 dark:brightness-100"
					/>
					<span className="hidden text-sm font-semibold text-ink sm:inline">
						Leonard<span className="text-brand">.</span>
					</span>
				</a>

				<nav className="hidden items-center gap-1 rounded-full border border-line bg-surface/70 p-1 lg:flex" aria-label="Primary">
					{navLinks.map((link) => {
						const active = activeId === link.id;
						return (
							<a
								key={link.id}
								href={`#${link.id}`}
								onClick={(event) => scrollToSection(event, link.id)}
								aria-current={active ? "true" : undefined}
								className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors xl:px-4 ${
									active ? "bg-brand-soft text-brand-strong" : "text-ink-2 hover:text-brand"
								}`}
							>
								{link.label}
							</a>
						);
					})}
				</nav>

				<div className="flex items-center gap-2">
					<a
						href={RESUME_URL}
						target="_blank"
						rel="noreferrer"
						className="hidden rounded-full bg-brand-block px-4 py-2 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 sm:inline-flex"
					>
						Resume
					</a>
					<button
						type="button"
						onClick={toggleDarkMode}
						aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
						className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:text-brand"
					>
						<ThemeIcon dark={isDarkMode} />
					</button>
					<button
						type="button"
						onClick={() => setMenuOpen((open) => !open)}
						aria-label={menuOpen ? "Close menu" : "Open menu"}
						aria-expanded={menuOpen}
						aria-controls="mobile-menu"
						className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink lg:hidden"
					>
						<svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
							{menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
						</svg>
					</button>
				</div>
			</div>

			{menuOpen && (
				<nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-page px-4 pb-4 pt-2 lg:hidden">
					<ul className="grid gap-1">
						{navLinks.map((link) => (
							<li key={link.id}>
								<a
									href={`#${link.id}`}
									onClick={(event) => scrollToSection(event, link.id)}
									className={`block rounded-xl px-4 py-3 text-base font-medium ${
										activeId === link.id ? "bg-brand-soft text-brand-strong" : "text-ink hover:bg-surface"
									}`}
								>
									{link.label}
								</a>
							</li>
						))}
						<li className="pt-2 sm:hidden">
							<a
								href={RESUME_URL}
								target="_blank"
								rel="noreferrer"
								className="block rounded-xl bg-brand-block px-4 py-3 text-center text-base font-semibold text-white"
							>
								Resume
							</a>
						</li>
					</ul>
				</nav>
			)}
		</header>
	);
}
