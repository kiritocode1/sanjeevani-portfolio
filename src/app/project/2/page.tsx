import SidebarGabi from "@/components/sidebargabi";
import Image from "next/image";

export default function Project2Page() {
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
									src="/Profile-shot2.png"
									alt="Career Guidance Workshop"
									className="mb-6 aspect-video w-full max-w-3xl rounded-lg border object-cover"
									width={600}
									height={400}
								/>
								<div className="prose dark:prose-invert text-sm leading-relaxed">
									<h1 className="text-xl font-regular mb-4">Career Guidance Workshop</h1>
									<p className="mb-6">
										A comprehensive career counseling program that helped 200+ students discover their true potential and make informed career decisions, resulting in 85%
										successful career placements.
									</p>

									<h2 className="text-lg font-semibold mb-3">The Challenge</h2>
									<p className="mb-4">
										Students were struggling with career confusion, lack of direction, and pressure to choose paths that didn&apos;t align with their interests or strengths. Many
										felt lost and unsure about their future career prospects.
									</p>

									<blockquote className="border-l-4 border-gray-300 pl-4 italic text-xs mb-4">
										&ldquo;The career guidance workshop opened my eyes to possibilities I never considered. I now have a clear path forward and feel confident about my
										future.&rdquo;
									</blockquote>

									<h3 className="text-base font-medium mb-3">Counseling Approach</h3>
									<p className="mb-3">Our comprehensive methodology included:</p>
									<ul className="text-xs space-y-1 mb-4">
										<li>Personality and aptitude assessments</li>
										<li>Interest mapping and skill evaluation</li>
										<li>Career exploration and research guidance</li>
										<li>Goal setting and action planning</li>
									</ul>

									<h3 className="text-base font-medium mb-3">Workshop Process</h3>
									<p className="mb-4">
										We developed an interactive workshop format that combined individual assessments with group activities. The program included hands-on exercises, peer
										discussions, and one-on-one counseling sessions.
									</p>

									<h3 className="text-base font-medium mb-3">Impact</h3>
									<p className="mb-3">The results exceeded all expectations:</p>
									<div className="mb-4">
										<table className="w-full text-xs">
											<thead>
												<tr className="border-b">
													<th className="text-left py-2">Achievement</th>
													<th className="text-left py-2">Timeline</th>
													<th className="text-left py-2">Impact</th>
												</tr>
											</thead>
											<tbody>
												<tr className="border-b">
													<td className="py-2">Career Clarity</td>
													<td className="py-2">3 months post-workshop</td>
													<td className="py-2">85% students</td>
												</tr>
												<tr className="border-b">
													<td className="py-2">Job Placements</td>
													<td className="py-2">6 months</td>
													<td className="py-2">78% success rate</td>
												</tr>
												<tr className="border-b">
													<td className="py-2">Student Satisfaction</td>
													<td className="py-2">1 year follow-up</td>
													<td className="py-2">94% positive feedback</td>
												</tr>
											</tbody>
										</table>
									</div>

									<p>This career guidance program became a model for student success, demonstrating how personalized counseling can transform lives and career trajectories.</p>
								</div>
							</article>

							<aside className="lg:w-80">
								<div className="sticky top-8 space-y-4">
									<div className="rounded-lg border bg-card p-4 text-card-foreground shadow-sm">
										<h3 className="mb-3 text-base font-semibold">Project Details</h3>
										<dl className="space-y-2 text-xs">
											<div>
												<dt className="font-medium text-muted-foreground">Institution</dt>
												<dd>Career Development Center</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Industry</dt>
												<dd>Career Counseling & Guidance</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Location</dt>
												<dd>Pune, India</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Participants</dt>
												<dd>200+ students</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Duration</dt>
												<dd>
													<a
														href="#"
														className="text-primary hover:underline"
													>
														3 months program
													</a>
												</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Topics</dt>
												<dd>Career Counseling, Personality Assessment, Goal Setting</dd>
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
							src="/Profile-shot2.png"
							alt="Career Guidance Workshop"
							className="mb-6 aspect-video w-full rounded-lg border object-cover"
							width={600}
							height={400}
						/>
						<div className="prose dark:prose-invert text-sm leading-relaxed">
							<h1 className="text-xl font-regular mb-4">Career Guidance Workshop</h1>
							<p className="mb-4">A comprehensive career counseling program that helped 200+ students discover their true potential and make informed career decisions.</p>

							<h2 className="text-lg font-semibold mb-3">The Challenge</h2>
							<p className="mb-4">Students were struggling with career confusion, lack of direction, and pressure to choose paths that didn&apos;t align with their interests.</p>
						</div>
					</article>

					<div className="mt-6 rounded-lg border bg-card p-4">
						<h3 className="mb-3 text-base font-semibold">Project Details</h3>
						<dl className="space-y-2 text-xs">
							<div>
								<dt className="font-medium text-muted-foreground">Institution</dt>
								<dd>Career Development Center</dd>
							</div>
							<div>
								<dt className="font-medium text-muted-foreground">Industry</dt>
								<dd>Career Counseling & Guidance</dd>
							</div>
						</dl>
					</div>
				</section>
			</div>
		</div>
	);
}
