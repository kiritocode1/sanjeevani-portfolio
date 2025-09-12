import Image from "next/image";

interface ProjectData {
	id: string;
	title: string;
	category: string;
	description?: string;
	image?: string;
	company?: string;
	industry?: string;
	location?: string;
	companySize?: string;
	website?: string;
	topics?: string;
}

const Casestudy8 = ({ project }: { project?: ProjectData }) => {
	const defaultProject: ProjectData = {
		id: "default",
		title: "Educational Excellence Program",
		category: "Education",
		description: "A comprehensive educational program that combines teacher training, student counseling, and innovative learning methodologies to create transformative educational experiences.",
		image: "https://deifkwefumgah.cloudfront.net/shadcnblocks/block/placeholder-1.svg",
		company: "Education Excellence Center",
		industry: "Educational Services",
		location: "Mumbai, India",
		companySize: "50+ educators",
		website: "https://example.com/",
		topics: "Teacher Training, Student Development, Educational Innovation",
	};

	const currentProject: ProjectData = project || defaultProject;

	return (
		<section className="px-4 py-16 md:px-6 lg:px-8 lg:py-24">
			<div className="mx-auto flex max-w-7xl flex-col gap-12 lg:flex-row lg:gap-24">
				<article className="mx-auto">
					<Image
						src={currentProject.image || "/placeholder.svg"}
						alt={currentProject.title}
						className="mb-8 aspect-video w-full max-w-3xl rounded-lg border object-cover"
						width={600}
						height={400}
					/>
					<div className="prose dark:prose-invert">
						<h1>{currentProject.title}</h1>
						<p>{currentProject.description}</p>
						<h2>Educational Approach</h2>
						<p>
							Our comprehensive methodology combines proven educational theories with innovative practices to create transformative learning experiences for both educators and students.
						</p>
						<blockquote>
							&ldquo;Education is not preparation for life; education is life itself. Every student deserves personalized guidance to unlock their full potential.&rdquo;
						</blockquote>
						<h3>Core Principles</h3>
						<p>Our educational philosophy is built on fundamental principles that drive student success:</p>
						<ul>
							<li>Personalized learning approaches tailored to individual needs</li>
							<li>Evidence-based teaching methodologies and assessment tools</li>
							<li>Continuous professional development for educators</li>
						</ul>
						<p>
							Through our programs, we&apos;ve witnessed remarkable transformations in both teaching effectiveness and student outcomes. Educators gain confidence and skills, while
							students develop critical thinking and problem-solving abilities.
						</p>
						<h3>Impact & Results</h3>
						<p>
							Our educational initiatives have consistently delivered measurable improvements in learning outcomes, teacher satisfaction, and student engagement across diverse
							educational settings.
						</p>
						<div>
							<table>
								<thead>
									<tr>
										<th>Educational Metric</th>
										<th>Improvement Rate</th>
									</tr>
								</thead>
								<tbody>
									<tr>
										<td>Student Engagement</td>
										<td>85%+ increase</td>
									</tr>
									<tr className="even:bg-muted m-0 border-t p-0">
										<td>Teacher Confidence</td>
										<td>90%+ improvement</td>
									</tr>
									<tr className="even:bg-muted m-0 border-t p-0">
										<td>Learning Outcomes</td>
										<td>75%+ enhancement</td>
									</tr>
								</tbody>
							</table>
						</div>
						<p>
							These results demonstrate the power of evidence-based educational practices combined with personalized attention to individual learning needs. Our approach creates lasting
							positive change in educational communities.
						</p>
						<p>The key to educational success lies in understanding each learner&apos;s unique needs and providing the right support at the right time.</p>
					</div>
				</article>

				<aside className="lg:max-w-[300px]">
					<div className="border-border bg-accent flex flex-col items-start rounded-lg border py-6 md:py-8">
						<div className="mb-8 px-6">
							<Image
								src="https://deifkwefumgah.cloudfront.net/shadcnblocks/block/logos/company/fictional-company-logo-3.svg"
								alt="placeholder"
								className="max-h-8 w-full"
								width={200}
								height={32}
							/>
						</div>
						<div className="mb-5 px-6 last:mb-0">
							<div className="mb-2 text-xs font-semibold">Company</div>
							<div className="text-muted-foreground overflow-hidden text-xs md:text-sm">{currentProject.company}</div>
						</div>
						<div className="mb-5 px-6 last:mb-0">
							<div className="mb-2 text-xs font-semibold">Industry</div>
							<div className="text-muted-foreground overflow-hidden text-xs md:text-sm">{currentProject.industry}</div>
						</div>
						<div className="border-border mb-5 w-full border-t px-6 pt-5 last:mb-0">
							<div className="mb-2 text-xs font-semibold">Location</div>
							<div className="text-muted-foreground overflow-hidden text-xs md:text-sm">{currentProject.location}</div>
						</div>
						<div className="mb-5 px-6 last:mb-0">
							<div className="mb-2 text-xs font-semibold">Company size</div>
							<div className="text-muted-foreground overflow-hidden text-xs md:text-sm">{currentProject.companySize}</div>
						</div>
						<div className="mb-5 px-6 last:mb-0">
							<div className="mb-2 text-xs font-semibold">Website</div>
							<div className="text-muted-foreground overflow-hidden text-xs md:text-sm">
								<a
									href={currentProject.website}
									className="hover:text-foreground underline"
								>
									{currentProject.website}
								</a>
							</div>
						</div>
						<div className="mb-5 px-6 last:mb-0">
							<div className="mb-2 text-xs font-semibold">Topics</div>
							<div className="text-muted-foreground overflow-hidden text-xs md:text-sm">{currentProject.topics}</div>
						</div>
					</div>
				</aside>
			</div>
		</section>
	);
};

export { Casestudy8 };
