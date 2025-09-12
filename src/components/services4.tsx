"use client";

import { BookOpen, Users, Search, GraduationCap } from "lucide-react";

const Services4 = () => {
	const services = [
		{
			icon: <BookOpen className="h-6 w-6" />,
			title: "Pre-Primary Teacher Training",
			description: "Comprehensive training programs for educators working with young children, focusing on modern teaching methodologies and child development.",
			items: ["Curriculum Development", "Classroom Management", "Child Psychology"],
		},
		{
			icon: <Search className="h-6 w-6" />,
			title: "Career Counseling",
			description: "Personalized career guidance and analysis to help students and professionals make informed decisions about their future paths.",
			items: ["Career Assessment", "Goal Setting", "Pathway Planning"],
		},
		{
			icon: <GraduationCap className="h-6 w-6" />,
			title: "Handwriting Analysis",
			description: "Professional graphology services to understand personality traits and learning patterns through handwriting analysis.",
			items: ["Personality Assessment", "Learning Style Analysis", "Behavioral Insights"],
		},
		{
			icon: <Users className="h-6 w-6" />,
			title: "Phonics Instruction",
			description: "Specialized phonics teaching methods to improve reading and language skills in young learners.",
			items: ["Reading Development", "Language Skills", "Pronunciation Training"],
		},
	];

	return (
		<section className="py-10">
			<div className="container">
				<div className="mx-auto max-w-6xl space-y-12">
					<div className="space-y-4 text-center">
						<h2 className="font-semibold tracking-tight text-lg">Services</h2>
						<p className="text-muted-foreground mx-auto max-w-2xl tracking-tight text-base">
							Empowering educators and students through specialized training, counseling, and analysis services.
						</p>
					</div>

					<div className="grid grid-cols-1 gap-8 md:grid-cols-2">
						{services.map((service, index) => (
							<div
								key={index}
								className="border-border space-y-6 rounded-lg border p-8 transition-shadow hover:shadow-sm shadow-none"
							>
								<div className="flex items-center gap-4">
									<div className="bg-muted rounded-full p-3">{service.icon}</div>
									<h3 className="font-semibold text-base">{service.title}</h3>
								</div>
								<p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
								<div className="space-y-2">
									{service.items.map((item, itemIndex) => (
										<div
											key={itemIndex}
											className="flex items-center gap-2"
										>
											<div className="bg-foreground h-1.5 w-1.5 rounded-full" />
											<span className="font-medium text-xs">{item}</span>
										</div>
									))}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
};

export { Services4 };
