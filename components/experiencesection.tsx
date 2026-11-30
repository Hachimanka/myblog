type Experience = {
	role: string;
	company: string;
	type: string;
	period: string;
	current?: boolean;
	accent: string;
	summary: string;
	points: string[];
	tags: string[];
};

const experiences: Experience[] = [
	{
		role: "IoT Intern",
		company: "NTV360 (N-CompassTV 360)",
		type: "Internship",
		period: "June 2026 – May 2027",
		current: true,
		accent: "#3f7a17",
		summary:
			"Working on IoT as an intern at NTV360, while rotating through other departments to learn how the whole company builds and runs its digital-signage products.",
		points: [
			"Hands-on exposure to IoT and connected-display systems.",
			"Learning across different departments, from engineering to day-to-day operations.",
			"Contributing to the N-CompassTV web front end (Angular, Tailwind, Strapi CMS).",
		],
		tags: ["IoT", "Angular", "Tailwind CSS", "Strapi CMS", "Cross-department"],
	},
	{
		role: "Freelance Full-Stack Developer",
		company: "Aznar Shipping Corporation",
		type: "Freelance",
		period: "2026 – Present",
		accent: "#263947",
		summary:
			"Designed and built internal software for a shipping company: an employee self-service app, a payroll system, and a fleet and requisition management platform.",
		points: [
			"AZONE: employee app for payslips, attendance, leave requests and announcements.",
			"APAY: payroll app with a server-side payroll engine, role permissions, maker-checker approval and audit trail.",
			"FleetWatch: fleet dashboard with live route map, drydock and compliance tracking, plus a role-based requisition workflow.",
			"Shared REST API on PostgreSQL with JWT auth, rate limiting and automated tests.",
		],
		tags: ["React", "TypeScript", "Express", "PostgreSQL", "Supabase", "Drizzle ORM", "Vite"],
	},
];

export default function ExperienceSection() {
	return (
		<section id="experience" className="w-full bg-[#f5f7f4] px-4 py-12 sm:px-6 md:px-10 md:py-16">
			<div className="mx-auto w-full max-w-5xl">
				<h2 className="text-center text-3xl font-semibold text-[#1e2b34] md:text-4xl">Experience</h2>

				<ol className="relative mt-10 space-y-8 border-l-2 border-[#d3f0bc] pl-6 sm:pl-8 md:mt-12 md:space-y-10">
					{experiences.map((exp) => (
						<li key={exp.role + exp.company} className="relative">
							<span
								className="absolute -left-[33px] top-6 h-4 w-4 rounded-full border-4 border-[#f5f7f4] sm:-left-[41px]"
								style={{ backgroundColor: exp.accent }}
								aria-hidden="true"
							/>
							<article className="rounded-2xl bg-[#ffffff] p-5 ring-1 ring-[#e0e4e1] shadow-[0_10px_30px_rgba(30,43,52,0.15)] transition-shadow duration-300 hover:shadow-[0_16px_40px_rgba(30,43,52,0.26)] sm:p-6 md:p-8">
								<div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
									<div>
										<h3 className="text-xl font-semibold sm:text-2xl" style={{ color: exp.accent }}>
											{exp.role}
										</h3>
										<p className="mt-0.5 text-base font-semibold text-[#3b4852] sm:text-lg">{exp.company}</p>
									</div>
									<div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
										<span className="text-sm font-medium text-[#1e2b34]">{exp.period}</span>
										<span className="flex items-center gap-2">
											<span className="rounded-full bg-[#1e2b34]/10 px-2.5 py-0.5 text-xs font-semibold text-[#1e2b34]">
												{exp.type}
											</span>
											{exp.current && (
												<span className="rounded-full bg-[#d3f0bc] px-2.5 py-0.5 text-xs font-semibold text-[#2f5e10]">
													Current
												</span>
											)}
										</span>
									</div>
								</div>

								<p className="mt-4 text-base leading-relaxed text-[#3b4852]">{exp.summary}</p>

								<ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-[#5b6670] sm:text-base">
									{exp.points.map((point) => (
										<li key={point}>{point}</li>
									))}
								</ul>

								<ul className="mt-5 flex flex-wrap gap-2">
									{exp.tags.map((tag) => (
										<li key={tag} className="rounded-full bg-[#eef2e5] px-3 py-1 text-xs font-semibold text-[#3f7a17] ring-1 ring-[#d3f0bc]">
											{tag}
										</li>
									))}
								</ul>
							</article>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
