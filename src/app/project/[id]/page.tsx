import SidebarGabi from "@/components/sidebargabi";
import { Casestudy8 } from "@/components/casestudy8";

const projects = [
	{
		id: "1",
		title: "Pre-Primary Teacher Training Program",
		category: "Training",
		description: "A comprehensive training program that transformed early childhood education practices, resulting in 95% teacher satisfaction and improved student learning outcomes.",
		image: "/Profile-shot.png",
		company: "Early Learning Academy",
		industry: "Early Childhood Education",
		location: "Mumbai, India",
		companySize: "25-30 teachers",
		website: "#",
		topics: "Teacher Training, Child Development, Pedagogy",
	},
	{
		id: "2",
		title: "Career Guidance Workshop",
		category: "Counseling",
		description:
			"A comprehensive career counseling program that helped 200+ students discover their true potential and make informed career decisions, resulting in 85% successful career placements.",
		image: "/Profile-shot2.png",
		company: "Career Development Center",
		industry: "Career Counseling & Guidance",
		location: "Pune, India",
		companySize: "200+ students",
		website: "#",
		topics: "Career Counseling, Personality Assessment, Goal Setting",
	},
	{
		id: "3",
		title: "Handwriting Analysis Case Study",
		category: "Analysis",
		description:
			"A comprehensive handwriting analysis program that helped 150+ individuals understand their personality traits and improve their personal development, achieving 90% accuracy in personality assessments.",
		image: "/Profile-shot3.png",
		company: "Graphology Research Center",
		industry: "Handwriting Analysis & Psychology",
		location: "Delhi, India",
		companySize: "150+ individuals",
		website: "#",
		topics: "Handwriting Analysis, Personality Assessment, Graphology",
	},
	{
		id: "4",
		title: "Phonics Learning Module",
		category: "Education",
		description: "Specialized phonics teaching methods that improved reading and language skills in young learners, resulting in 85% improvement in reading comprehension and pronunciation.",
		image: "/Profile-shot4.png",
		company: "Language Learning Institute",
		industry: "Language Education",
		location: "Bangalore, India",
		companySize: "100+ students",
		website: "#",
		topics: "Phonics Instruction, Reading Development, Language Skills",
	},
	{
		id: "5",
		title: "Student Success Stories",
		category: "Testimonials",
		description: "Documented success stories of students who achieved remarkable academic and personal growth through personalized educational guidance and career counseling.",
		image: "/Profile-shot5.png",
		company: "Educational Success Center",
		industry: "Student Development",
		location: "Chennai, India",
		companySize: "50+ success stories",
		website: "#",
		topics: "Student Mentoring, Academic Success, Personal Development",
	},
	{
		id: "6",
		title: "Educational Assessment Tools",
		category: "Tools",
		description: "Comprehensive assessment tools and methodologies for evaluating student learning progress, teacher effectiveness, and educational program outcomes.",
		image: "/Profile-shot6.png",
		company: "Assessment Solutions",
		industry: "Educational Technology",
		location: "Hyderabad, India",
		companySize: "30+ schools",
		website: "#",
		topics: "Educational Assessment, Learning Evaluation, Progress Tracking",
	},
	{
		id: "7",
		title: "Teacher Development Workshop",
		category: "Training",
		description: "Professional development workshops for educators focusing on modern teaching methodologies, classroom management, and student engagement techniques.",
		image: "/Profile-shot7.png",
		company: "Teacher Excellence Institute",
		industry: "Professional Development",
		location: "Kolkata, India",
		companySize: "75+ teachers",
		website: "#",
		topics: "Teacher Training, Professional Development, Educational Leadership",
	},
	{
		id: "8",
		title: "Career Counseling Sessions",
		category: "Counseling",
		description: "One-on-one career counseling sessions that helped individuals identify their strengths, interests, and career paths, leading to 80% successful career transitions.",
		image: "/Profile-shot8.png",
		company: "Personal Career Guidance",
		industry: "Individual Counseling",
		location: "Ahmedabad, India",
		companySize: "100+ individuals",
		website: "#",
		topics: "Personal Counseling, Career Planning, Life Coaching",
	},
	{
		id: "9",
		title: "Learning Style Analysis",
		category: "Analysis",
		description: "Comprehensive learning style assessments that helped students and teachers understand individual learning preferences, improving educational outcomes by 60%.",
		image: "/Profile-shot9.png",
		company: "Learning Analytics Center",
		industry: "Educational Psychology",
		location: "Jaipur, India",
		companySize: "200+ assessments",
		website: "#",
		topics: "Learning Styles, Educational Psychology, Personalized Learning",
	},
];

export default function ProjectPage({ params }: { params: { id: string } }) {
	const project = projects.find((p) => p.id === params.id);

	if (!project) {
		return <div>Project not found</div>;
	}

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
					<Casestudy8 project={project} />
				</div>
			</div>

			<div className="lg:hidden">
				<SidebarGabi />
				<Casestudy8 project={project} />
			</div>
		</div>
	);
}
