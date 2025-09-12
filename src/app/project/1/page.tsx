import SidebarGabi from "@/components/sidebargabi";
import Image from "next/image";

export default function Project1Page() {
	return (
		<div
			className="min-h-screen"
			style={{ backgroundColor: "#F6F4F4" }}
		>
			<div className="hidden lg:flex h-screen">
				{/* Sidebar */}
				<div className="w-[30%]">
					<SidebarGabi />
				</div>

				{/* Case study main content */}
				<div className="flex-1 overflow-y-auto">
					<section className="px-4 py-12 md:px-6 lg:px-8 lg:py-16">
						<div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:gap-16">
							<article className="mx-auto">
								<Image
									src="/Profile-shot.png"
									alt="Pre-Primary Teacher Training Program"
									className="mb-6 aspect-video w-full max-w-3xl rounded-lg border object-cover"
									width={600}
									height={400}
								/>
								<div className="prose dark:prose-invert text-sm leading-relaxed">
									<h1 className="text-xl font-regular mb-4">Pre-Primary Teacher Training Program</h1>
									<p className="mb-6">
										A comprehensive training program that transformed early childhood education practices, resulting in 95% teacher satisfaction and improved student learning
										outcomes.
									</p>

									<h2 className="text-lg font-semibold mb-3">The Challenge</h2>
									<p className="mb-4">
										Early childhood educators were struggling with outdated teaching methods and lacked proper training in modern pedagogical approaches. Student engagement was
										low, and teachers felt unprepared to handle diverse learning needs.
									</p>

									<blockquote className="border-l-4 border-gray-300 pl-4 italic text-xs mb-4">
										&ldquo;We needed a complete transformation in how we approach early childhood education. The traditional methods weren&apos;t preparing our children for the
										future.&rdquo;
									</blockquote>

									<h3 className="text-base font-medium mb-3">Research & Discovery</h3>
									<p className="mb-3">Our comprehensive assessment revealed key challenges in early childhood education:</p>
									<ul className="text-xs space-y-1 mb-4">
										<li>Teachers lacked modern pedagogical training methods</li>
										<li>Limited understanding of child development stages</li>
										<li>Insufficient resources for diverse learning needs</li>
										<li>Poor parent-teacher communication strategies</li>
									</ul>

									<h3 className="text-base font-medium mb-3">Training Solution</h3>
									<p className="mb-4">
										We developed a comprehensive teacher training program that combined theoretical knowledge with practical application. The program featured hands-on workshops,
										curriculum development, and ongoing mentorship support.
									</p>

									<h3 className="text-base font-medium mb-3">Results</h3>
									<p className="mb-3">The impact was transformative for both teachers and students:</p>
									<div className="mb-4">
										<table className="w-full text-xs">
											<thead>
												<tr className="border-b">
													<th className="text-left py-2">Metric</th>
													<th className="text-left py-2">Before</th>
													<th className="text-left py-2">After</th>
													<th className="text-left py-2">Improvement</th>
												</tr>
											</thead>
											<tbody>
												<tr className="border-b">
													<td className="py-2">Teacher Confidence</td>
													<td className="py-2">45%</td>
													<td className="py-2">92%</td>
													<td className="py-2">+104%</td>
												</tr>
												<tr className="border-b">
													<td className="py-2">Student Engagement</td>
													<td className="py-2">60%</td>
													<td className="py-2">88%</td>
													<td className="py-2">+47%</td>
												</tr>
												<tr className="border-b">
													<td className="py-2">Learning Outcomes</td>
													<td className="py-2">65%</td>
													<td className="py-2">89%</td>
													<td className="py-2">+37%</td>
												</tr>
											</tbody>
										</table>
									</div>

									<p>
										This training program established a new standard for early childhood education, with participating schools reporting significantly improved teacher satisfaction
										and student learning outcomes.
									</p>
								</div>
							</article>

							<aside className="lg:w-80">
								<div className="sticky top-8 space-y-4">
									<div className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
										<h3 className="mb-3 text-base font-semibold">Project Details</h3>
										<dl className="space-y-2 text-xs">
											<div>
												<dt className="font-medium text-muted-foreground">Institution</dt>
												<dd>Early Learning Academy</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Industry</dt>
												<dd>Early Childhood Education</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Location</dt>
												<dd>Mumbai, India</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Participants</dt>
												<dd>25-30 teachers</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Duration</dt>
												<dd>
													<a
														href="#"
														className="text-primary hover:underline"
													>
														6 months program
													</a>
												</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Topics</dt>
												<dd>Teacher Training, Child Development, Pedagogy</dd>
											</div>
										</dl>
									</div>
								</div>
							</aside>
						</div>
					</section>
				</div>
			</div>

			<div className="lg:hidden">
				<SidebarGabi />
				<section className="px-4 py-12">
					<article>
						<Image
							src="/Profile-shot.png"
							alt="Pre-Primary Teacher Training Program"
							className="mb-6 aspect-video w-full rounded-lg border object-cover"
							width={600}
							height={400}
						/>
						<div className="prose dark:prose-invert text-sm leading-relaxed">
							<h1 className="text-xl font-regular mb-4">Pre-Primary Teacher Training Program</h1>
							<p className="mb-4">
								A comprehensive training program that transformed early childhood education practices, resulting in 95% teacher satisfaction and improved student learning outcomes.
							</p>

							<h2 className="text-lg font-semibold mb-3">The Challenge</h2>
							<p className="mb-4">Early childhood educators were struggling with outdated teaching methods and lacked proper training in modern pedagogical approaches.</p>

							<h3 className="text-base font-medium mb-3">Results</h3>
							<p>The impact was transformative with 92% teacher confidence and 88% student engagement rates.</p>
						</div>
					</article>

					<div className="mt-6 rounded-lg border bg-card p-4">
						<h3 className="mb-3 text-base font-semibold">Project Details</h3>
						<dl className="space-y-2 text-xs">
							<div>
								<dt className="font-medium text-muted-foreground">Institution</dt>
								<dd>Early Learning Academy</dd>
							</div>
							<div>
								<dt className="font-medium text-muted-foreground">Industry</dt>
								<dd>Early Childhood Education</dd>
							</div>
						</dl>
					</div>
				</section>
			</div>
		</div>
	);
}
