import SidebarGabi from "@/components/sidebargabi";
import { Services4 } from "@/components/services4";

export default function AboutPage() {
	return (
		<div
			className="min-h-screen"
			style={{ backgroundColor: "#F6F4F4" }}
		>
			{/* Sidebar */}
			<SidebarGabi />

			{/* Main content */}
			<div className="lg:ml-[30%] lg:flex lg:flex-col">
				{/* Desktop: content area, Mobile: stacked layout */}
				<div className="lg:overflow-y-auto lg:h-screen">
					<div className="lg:p-8 p-6 space-y-8">
						{/* Hero Section */}
						<section className="space-y-4">
							<h1 className="font-sans text-xl font-regular leading-tight text-foreground">About Me</h1>
							<div className="prose dark:prose-invert space-y-4 text-sm leading-relaxed">
								<p>
									Hello! I&apos;m Sanjeevani Bhalivade, a dedicated education professional with over two decades of experience in teaching, training, and career guidance. My journey
									in education began in 2003, and I&apos;ve been passionately shaping young minds and guiding career paths ever since.
								</p>
								<p>
									With a strong foundation in B.SC and B.ED qualifications, I specialize in pre-primary teacher training, career counseling, handwriting analysis, and phonics
									instruction. My expertise lies in understanding individual learning patterns and providing personalized guidance for both students and educators.
								</p>
								<p>
									I believe every child has unique potential waiting to be unlocked through the right guidance and teaching methods. My approach combines traditional educational
									values with modern analytical techniques to create meaningful learning experiences.
								</p>
							</div>
						</section>

						{/* Education Section */}
						<section className="space-y-4">
							<h2 className="font-sans text-lg font-semibold text-foreground">Education</h2>
							<div className="space-y-3">
								<div>
									<h3 className="font-medium text-foreground text-sm">B.SC (Bachelor of Science)</h3>
									<p className="text-muted-foreground text-xs">Basic qualification in Science</p>
								</div>
								<div>
									<h3 className="font-medium text-foreground text-sm">B.ED (Bachelor of Education)</h3>
									<p className="text-muted-foreground text-xs">Management in Education</p>
								</div>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
									<div>
										<h4 className="font-medium text-foreground text-sm">Pre-Primary Teacher Training</h4>
										<p className="text-muted-foreground text-xs">Specialized Training</p>
									</div>
									<div>
										<h4 className="font-medium text-foreground text-sm">Career Counseling</h4>
										<p className="text-muted-foreground text-xs">Professional Certification</p>
									</div>
									<div>
										<h4 className="font-medium text-foreground text-sm">Handwriting Analysis</h4>
										<p className="text-muted-foreground text-xs">Graphology Certification</p>
									</div>
									<div>
										<h4 className="font-medium text-foreground text-sm">Phonics Teaching</h4>
										<p className="text-muted-foreground text-xs">Language Development</p>
									</div>
								</div>
							</div>
						</section>

						{/* Skills Section */}
						<section className="space-y-4">
							<h2 className="font-sans text-lg font-semibold text-foreground">Skills</h2>
							<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
								<div>
									<h3 className="font-medium text-foreground mb-3 text-sm">Teaching & Training</h3>
									<div className="prose dark:prose-invert text-xs">
										<ul className="space-y-1">
											<li>Pre-Primary Education</li>
											<li>Teacher Training</li>
											<li>Phonics Instruction</li>
											<li>Curriculum Development</li>
											<li>Child Psychology</li>
											<li>Learning Assessment</li>
											<li>Educational Planning</li>
											<li>Classroom Management</li>
											<li>Student Evaluation</li>
											<li>Educational Technology</li>
										</ul>
									</div>
								</div>
								<div>
									<h3 className="font-medium text-foreground mb-3 text-sm">Counseling & Analysis</h3>
									<div className="prose dark:prose-invert text-xs">
										<ul className="space-y-1">
											<li>Career Counseling</li>
											<li>Handwriting Analysis</li>
											<li>Personality Assessment</li>
											<li>Educational Guidance</li>
											<li>Student Mentoring</li>
											<li>Parent Consultation</li>
											<li>Behavioral Analysis</li>
											<li>Goal Setting</li>
											<li>Motivational Techniques</li>
											<li>Communication Skills</li>
										</ul>
									</div>
								</div>
							</div>
						</section>

						{/* Experience Section */}
						<section className="space-y-4">
							<h2 className="font-sans text-lg font-semibold text-foreground">Experience</h2>
							<div className="space-y-3">
								<div>
									<h3 className="font-medium text-foreground text-sm">Professional Journey</h3>
									<p className="text-muted-foreground text-xs">2003 - 2025 (22+ years in Education)</p>
								</div>
								<div>
									<h3 className="font-medium text-foreground text-sm">Key Roles</h3>
									<div className="prose dark:prose-invert text-xs">
										<ul className="space-y-1">
											<li>Pre-Primary Teacher&apos;s Trainer</li>
											<li>Career Counselor & Analyst</li>
											<li>Handwriting Analyst</li>
											<li>Phonics Teacher</li>
											<li>Educational Consultant</li>
											<li>Student Mentor</li>
										</ul>
									</div>
								</div>
							</div>
						</section>

						{/* Focus Section */}
						<section className="space-y-4">
							<h2 className="font-sans text-lg font-semibold text-foreground">Focus</h2>
							<div className="prose dark:prose-invert text-xs">
								<ul className="space-y-1">
									<li>Early Childhood Education</li>
									<li>Teacher Development</li>
									<li>Career Guidance</li>
									<li>Handwriting Analysis</li>
									<li>Phonics & Language</li>
									<li>Student Counseling</li>
									<li>Educational Psychology</li>
								</ul>
							</div>
						</section>

						{/* Services Section */}
						<Services4 />
					</div>
				</div>
			</div>
		</div>
	);
}
