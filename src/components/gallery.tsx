"use client";

import Image from "next/image";
import Link from "next/link";

interface Project {
	id: string;
	title: string;
	category: string;
	image: string;
}

interface GalleryProps {
	projects?: Project[];
}

const defaultProjects: Project[] = [
	{ id: "1", title: "Pre-Primary Teacher Training Program", category: "Training", image: "/Profile-shot.png" },
	{ id: "2", title: "Career Guidance Workshop", category: "Counseling", image: "/Profile-shot2.png" },
	{ id: "3", title: "Handwriting Analysis Case Study", category: "Analysis", image: "/Profile-shot3.png" },
	{ id: "4", title: "Phonics Learning Module", category: "Education", image: "/Profile-shot4.png" },
	{ id: "5", title: "Student Success Stories", category: "Testimonials", image: "/Profile-shot5.png" },
	{ id: "6", title: "Educational Assessment Tools", category: "Tools", image: "/Profile-shot6.png" },
	{ id: "7", title: "Teacher Development Workshop", category: "Training", image: "/Profile-shot7.png" },
	{ id: "8", title: "Career Counseling Sessions", category: "Counseling", image: "/Profile-shot8.png" },
	{ id: "9", title: "Learning Style Analysis", category: "Analysis", image: "/Profile-shot9.png" },
];

export default function Gallery({ projects = defaultProjects }: GalleryProps) {
	const categories = ["All", "Training", "Counseling", "Analysis", "Education", "Testimonials", "Tools"];

	return (
		<div className="flex flex-col h-full">
			{/* Projects grid */}
			<div className="flex-1">
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6 p-4 auto-rows-max">
					{projects.map((project) => (
						<Link
							key={project.id}
							href={`/project/${project.id}`}
							className="group relative bg-white rounded-[22px] overflow-hidden cursor-pointer w-full aspect-[4/3] block"
						>
							<Image
								src={project.image || "/placeholder.svg?height=300&width=400&query=project image"}
								alt={project.title}
								className="w-full h-full object-cover"
								width={300}
								height={400}
							/>
							<div className="absolute bottom-0 left-0 right-0 h-[30%] bg-gradient-to-t from-neutral-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
								<h3 className="absolute bottom-0 left-0 text-white text-xl font-medium p-[1.5px] px-5 py-1.5">{project.title}</h3>
							</div>
						</Link>
					))}
				</div>
			</div>
		</div>
	);
}
