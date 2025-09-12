import SidebarGabi from "@/components/sidebargabi";
import Image from "next/image";

export default function Project3Page() {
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
									src="/Profile-shot3.png"
									alt="Handwriting Analysis Case Study"
									className="mb-6 aspect-video w-full max-w-3xl rounded-lg border object-cover"
									width={600}
									height={400}
								/>
								<div className="prose dark:prose-invert text-sm leading-relaxed">
									<h1 className="text-xl font-regular mb-4">Handwriting Analysis Case Study</h1>
									<p className="mb-6">
										A comprehensive handwriting analysis program that helped 150+ individuals understand their personality traits and improve their personal development, achieving
										90% accuracy in personality assessments.
									</p>

									<h2 className="text-lg font-semibold mb-3">The Analysis Challenge</h2>
									<p className="mb-4">
										Individuals were seeking deeper self-understanding and personal growth. Traditional personality tests weren&apos;t providing the insights they needed.
										Handwriting analysis offered a unique window into subconscious personality traits and behavioral patterns.
									</p>

									<blockquote className="border-l-4 border-gray-300 pl-4 italic text-xs mb-4">
										&ldquo;The handwriting analysis provided incredible insights into my personality and behavior patterns. It helped me understand myself better and make positive
										changes.&rdquo;
									</blockquote>

									<h3 className="text-base font-medium mb-3">Analysis Methodology</h3>
									<p className="mb-3">Our analysis was built on proven graphology principles:</p>
									<ul className="text-xs space-y-1 mb-4">
										<li>Letter formation and stroke patterns analysis</li>
										<li>Spacing and margin evaluation</li>
										<li>Pressure and slant assessment</li>
										<li>Comprehensive personality trait mapping</li>
									</ul>

									<h3 className="text-base font-medium mb-3">Personal Development Impact</h3>
									<p className="mb-4">
										We developed a comprehensive approach that combined handwriting analysis with actionable insights and personal development recommendations, helping individuals
										understand and improve their behavioral patterns.
									</p>

									<h3 className="text-base font-medium mb-3">Analysis Results</h3>
									<p className="mb-3">The analysis success was remarkable:</p>
									<div className="mb-4">
										<table className="w-full text-xs">
											<thead>
												<tr className="border-b">
													<th className="text-left py-2">Metric</th>
													<th className="text-left py-2">Achievement</th>
													<th className="text-left py-2">Timeline</th>
												</tr>
											</thead>
											<tbody>
												<tr className="border-b">
													<td className="py-2">Analysis Accuracy</td>
													<td className="py-2">90% accuracy rate</td>
													<td className="py-2">First month</td>
												</tr>
												<tr className="border-b">
													<td className="py-2">Client Satisfaction</td>
													<td className="py-2">95% positive feedback</td>
													<td className="py-2">Ongoing</td>
												</tr>
												<tr className="border-b">
													<td className="py-2">Personal Growth</td>
													<td className="py-2">85% reported improvement</td>
													<td className="py-2">6 months follow-up</td>
												</tr>
											</tbody>
										</table>
									</div>

									<p>
										This handwriting analysis program demonstrated how scientific graphology can provide deep insights into personality and behavior, leading to meaningful personal
										development and self-awareness.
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
												<dd>Graphology Research Center</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Industry</dt>
												<dd>Handwriting Analysis & Psychology</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Location</dt>
												<dd>Delhi, India</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Participants</dt>
												<dd>150+ individuals</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Duration</dt>
												<dd>
													<a
														href="#"
														className="text-primary hover:underline"
													>
														Ongoing program
													</a>
												</dd>
											</div>
											<div>
												<dt className="font-medium text-muted-foreground">Topics</dt>
												<dd>Handwriting Analysis, Personality Assessment, Graphology</dd>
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
							src="/Profile-shot3.png"
							alt="Handwriting Analysis Case Study"
							className="mb-6 aspect-video w-full rounded-lg border object-cover"
							width={600}
							height={400}
						/>
						<div className="prose dark:prose-invert text-sm leading-relaxed">
							<h1 className="text-xl font-regular mb-4">Handwriting Analysis Case Study</h1>
							<p className="mb-4">
								A comprehensive handwriting analysis program that helped 150+ individuals understand their personality traits and improve their personal development.
							</p>

							<h2 className="text-lg font-semibold mb-3">The Analysis Challenge</h2>
							<p className="mb-4">Individuals were seeking deeper self-understanding and personal growth through scientific handwriting analysis.</p>
						</div>
					</article>

					<div className="mt-6 rounded-lg border bg-card p-4">
						<h3 className="mb-3 text-base font-semibold">Project Details</h3>
						<dl className="space-y-2 text-xs">
							<div>
								<dt className="font-medium text-muted-foreground">Institution</dt>
								<dd>Graphology Research Center</dd>
							</div>
							<div>
								<dt className="font-medium text-muted-foreground">Industry</dt>
								<dd>Handwriting Analysis & Psychology</dd>
							</div>
						</dl>
					</div>
				</section>
			</div>
		</div>
	);
}
