import { Language, LevelOfStudy } from "@/app/generated/prisma/enums";
import { prisma } from "@/app/lib/prisma";

export async function seedCurricularCourses() {
	console.log("Seeding curricular courses...");

	const departments = await prisma.department.findMany({
		select: { id: true, name: true },
	});

	if (departments.length === 0) {
		throw new Error("No departments found. Cannot seed curricular courses.");
	}

	const departmentMap = new Map(
		departments.map((d) => [d.name, d.id])
	);

	// 3. Iterate through the static course list
	for (const course of CURRICULAR_COURSES) {
		const departmentId = departmentMap.get(course.department);

		if (!departmentId) {
			throw new Error(
				`Department '${course.department}' not found for course '${course.courseCode}'.`
			);
		}

		await prisma.curricularCourse.upsert({
			where: { courseCode: course.courseCode },
			update: {},
			create: {
				courseCode: course.courseCode,
				departmentId,

				title: course.title,
				ectsCredits: course.ectsCredits,
				studyLevel: course.studyLevel,
				language: course.language,

				shortDescription: course.shortDescription,
				learningOutcomes: course.learningOutcomes,
				courseContent: course.courseContent,
				entryRequirements: course.entryRequirements,
				teachingMethods: course.teachingMethods,
				assessmentMethods: course.assessmentMethods,
			},
		});
	}

	console.log("Curricular courses seeding completed.");
}


const CURRICULAR_COURSES = [
	//Operating Systems
	{
		department: "Operating Systems",
		courseCode: "OS101",
		title: "Introduction to Operating Systems",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A foundational introduction to operating system principles, focusing on how modern systems manage processes, memory, and hardware resources. Students gain a clear understanding of the abstractions that enable efficient and reliable program execution.",

		learningOutcomes:
			"Upon successful completion, students will be able to explain core OS abstractions, analyse process scheduling, evaluate memory management strategies, apply synchronization mechanisms, and reason about system performance.",

		courseContent:
			"Processes and threads, CPU scheduling, memory management, virtual memory, file systems, and basic synchronization concepts.",

		entryRequirements:
			"Basic programming skills and familiarity with computer architecture fundamentals.",

		teachingMethods:
			"Lectures, guided exercises, hands-on demonstrations, and weekly problem-solving sessions.",

		assessmentMethods:
			"Written exam (60%), practical assignments (30%), and quizzes (10%)."
	},

	{
		department: "Operating Systems",
		courseCode: "OS201",
		title: "Systems Programming",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A practical course on low-level programming and system interfaces, focusing on how applications interact with the operating system through system calls, memory management, and concurrency primitives.",

		learningOutcomes:
			"Upon successful completion, students will be able to write system-level programs, use OS APIs effectively, manage processes and threads, implement synchronization, and debug low-level issues.",

		courseContent:
			"System calls, file I/O, process control, threading, synchronization primitives, memory allocation, and debugging tools.",

		entryRequirements:
			"Introduction to Operating Systems or equivalent knowledge.",

		teachingMethods:
			"Lectures, coding labs, supervised exercises, and project-based learning.",

		assessmentMethods:
			"Programming project (50%), written exam (40%), and lab participation (10%)."
	},

	{
		department: "Operating Systems",
		courseCode: "OS301",
		title: "Advanced Operating Systems",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An in-depth exploration of advanced OS concepts, distributed system interactions, and modern kernel architectures. The course emphasizes design trade-offs, performance, and reliability in complex systems.",

		learningOutcomes:
			"Upon successful completion, students will be able to analyse kernel architectures, design synchronization strategies, evaluate distributed OS concepts, and assess system performance under realistic workloads.",

		courseContent:
			"Kernel design, advanced synchronization, distributed OS concepts, virtualization, and performance evaluation.",

		entryRequirements:
			"Solid understanding of operating system fundamentals and systems programming.",

		teachingMethods:
			"Lectures, research-style assignments, performance experiments, and seminar discussions.",

		assessmentMethods:
			"Final exam (50%), research assignment (30%), and presentations (20%)."
	},

	{
		department: "Operating Systems",
		courseCode: "OS401",
		title: "Virtualization and Container Technologies",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A focused study of virtualization, containerization, and resource isolation techniques used in modern cloud and data-center environments. Students learn how hypervisors and container runtimes operate internally.",

		learningOutcomes:
			"Upon successful completion, students will be able to explain virtualization mechanisms, configure container environments, evaluate isolation strategies, analyse performance overheads, and apply virtualization tools effectively.",

		courseContent:
			"Hypervisors, hardware virtualization, container runtimes, namespaces, cgroups, and orchestration fundamentals.",

		entryRequirements:
			"Advanced Operating Systems or equivalent background.",

		teachingMethods:
			"Lectures, hands-on labs, configuration exercises, and case-study analysis.",

		assessmentMethods:
			"Practical project (50%), written exam (40%), and lab exercises (10%)."
	},

	// Data Management
	{
		department: "Data Management",
		courseCode: "DM101",
		title: "Introduction to Databases",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A foundational course on database concepts, data models, and query languages. Students learn how structured data is stored, retrieved, and managed efficiently in modern information systems.",

		learningOutcomes:
			"Upon successful completion, students will be able to design relational schemas, apply normalization principles, write SQL queries, evaluate data integrity constraints, and understand basic transaction concepts.",

		courseContent:
			"Relational model, SQL querying, schema design, normalization, transactions, and basic indexing.",

		entryRequirements:
			"Basic programming knowledge and familiarity with data structures.",

		teachingMethods:
			"Lectures, SQL labs, guided exercises, and weekly assignments.",

		assessmentMethods:
			"Written exam (60%), SQL lab assignments (30%), and quizzes (10%)."
	},

	{
		department: "Data Management",
		courseCode: "DM201",
		title: "Advanced Database Systems",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An in-depth exploration of advanced database architectures and mechanisms. The course focuses on performance, scalability, and reliability in large-scale data management systems.",

		learningOutcomes:
			"Upon successful completion, students will be able to analyse query execution plans, evaluate indexing strategies, understand concurrency control, and assess distributed database architectures.",

		courseContent:
			"Query optimization, indexing, transactions, concurrency control, distributed databases, and replication.",

		entryRequirements:
			"Introduction to Databases or equivalent knowledge.",

		teachingMethods:
			"Lectures, performance experiments, hands-on labs, and research-style assignments.",

		assessmentMethods:
			"Final exam (50%), lab assignments (30%), and presentations (20%)."
	},

	{
		department: "Data Management",
		courseCode: "DM301",
		title: "Data Warehousing and OLAP",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A comprehensive introduction to data warehousing concepts and analytical processing. Students learn how large datasets are integrated, transformed, and queried for decision-making.",

		learningOutcomes:
			"Upon successful completion, students will be able to design data warehouse schemas, implement ETL workflows, apply OLAP operations, and evaluate analytical query performance.",

		courseContent:
			"Star and snowflake schemas, ETL processes, OLAP cubes, aggregation, and analytical queries.",

		entryRequirements:
			"Solid understanding of relational databases and SQL.",

		teachingMethods:
			"Lectures, data modeling exercises, ETL labs, and case-study analysis.",

		assessmentMethods:
			"Project (50%), written exam (40%), and lab participation (10%)."
	},

	{
		department: "Data Management",
		courseCode: "DM401",
		title: "Big Data Management",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A practical and conceptual course on managing large-scale, distributed datasets. Students explore modern data processing frameworks and storage models used in industry.",

		learningOutcomes:
			"Upon successful completion, students will be able to evaluate big-data architectures, apply distributed processing paradigms, manage large datasets, and reason about scalability and fault tolerance.",

		courseContent:
			"Distributed file systems, NoSQL databases, batch and stream processing, and large-scale data pipelines.",

		entryRequirements:
			"Advanced Database Systems or equivalent background.",

		teachingMethods:
			"Lectures, hands-on labs, distributed processing exercises, and project work.",

		assessmentMethods:
			"Practical project (50%), written exam (40%), and lab exercises (10%)."
	},

	// Computer Graphics and Visualization
	{
		department: "Computer Graphics and Visualization",
		courseCode: "CG101",
		title: "Introduction to Computer Graphics",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A foundational introduction to the principles of computer graphics, focusing on how images are generated, transformed, and rendered. Students gain an understanding of the mathematical and computational techniques behind modern visual computing.",

		learningOutcomes:
			"Upon successful completion, students will be able to explain core graphics concepts, apply geometric transformations, implement basic rendering techniques, evaluate visual quality, and reason about the graphics pipeline.",

		courseContent:
			"Graphics pipeline, coordinate systems, transformations, rasterization, shading, and basic rendering.",

		entryRequirements:
			"Basic programming skills and familiarity with linear algebra fundamentals.",

		teachingMethods:
			"Lectures, coding labs, visualization exercises, and weekly assignments.",

		assessmentMethods:
			"Written exam (60%), programming assignments (30%), and quizzes (10%)."
	},

	{
		department: "Computer Graphics and Visualization",
		courseCode: "CG201",
		title: "3D Modeling and Rendering",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A practical course on 3D modeling techniques and rendering methods used in modern graphics applications. Students learn how geometric models are created, represented, and visualized with realistic lighting and materials.",

		learningOutcomes:
			"Upon successful completion, students will be able to construct 3D models, apply material and lighting concepts, evaluate rendering techniques, and implement basic shading algorithms.",

		courseContent:
			"3D modeling, meshes, materials, lighting models, shading, and introductory ray tracing.",

		entryRequirements:
			"Introduction to Computer Graphics or equivalent knowledge.",

		teachingMethods:
			"Lectures, modeling exercises, rendering labs, and guided tutorials.",

		assessmentMethods:
			"Practical project (50%), written exam (40%), and lab participation (10%)."
	},

	{
		department: "Computer Graphics and Visualization",
		courseCode: "CG301",
		title: "Scientific Visualization",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An advanced course on visualizing scientific and engineering data. Students explore techniques for transforming complex datasets into meaningful visual representations that support analysis and decision-making.",

		learningOutcomes:
			"Upon successful completion, students will be able to design visualization pipelines, apply scalar and vector field visualization methods, evaluate visual encodings, and implement interactive visualization tools.",

		courseContent:
			"Visualization pipelines, scalar fields, vector fields, volume rendering, and interaction techniques.",

		entryRequirements:
			"Solid understanding of computer graphics fundamentals.",

		teachingMethods:
			"Lectures, visualization labs, case-study analysis, and project-based learning.",

		assessmentMethods:
			"Project (50%), written exam (40%), and lab exercises (10%)."
	},

	{
		department: "Computer Graphics and Visualization",
		courseCode: "CG401",
		title: "Real-Time Rendering and GPU Programming",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A focused study of real-time rendering techniques and GPU programming. Students learn how modern graphics hardware accelerates rendering and how to implement efficient shaders and pipelines.",

		learningOutcomes:
			"Upon successful completion, students will be able to write GPU shaders, analyse real-time rendering pipelines, optimize graphics performance, and apply advanced rendering techniques in interactive applications.",

		courseContent:
			"GPU architecture, shader programming, real-time rendering pipelines, optimization techniques, and advanced shading.",

		entryRequirements:
			"3D Modeling and Rendering or equivalent background.",

		teachingMethods:
			"Lectures, shader labs, performance experiments, and hands-on coding sessions.",

		assessmentMethods:
			"Programming project (50%), written exam (40%), and lab participation (10%)."
	},

	// Artificial Intelligence
	{
		department: "Artificial Intelligence",
		courseCode: "AI101",
		title: "Introduction to Artificial Intelligence",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A foundational introduction to the principles, methods, and applications of artificial intelligence. Students explore how intelligent systems perceive, reason, and act, gaining insight into the algorithms that power modern AI.",

		learningOutcomes:
			"Upon successful completion, students will be able to explain core AI concepts, apply basic search algorithms, evaluate heuristic strategies, model simple intelligent agents, and reason about ethical implications.",

		courseContent:
			"Intelligent agents, search algorithms, heuristics, constraint solving, and introductory machine learning concepts.",

		entryRequirements:
			"Basic programming skills and familiarity with discrete mathematics.",

		teachingMethods:
			"Lectures, problem-solving sessions, coding exercises, and weekly assignments.",

		assessmentMethods:
			"Written exam (60%), programming assignments (30%), and quizzes (10%)."
	},

	{
		department: "Artificial Intelligence",
		courseCode: "AI201",
		title: "Machine Learning",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A practical and theoretical introduction to machine learning. Students learn how models are trained, evaluated, and applied to real-world data, with a focus on supervised and unsupervised learning techniques.",

		learningOutcomes:
			"Upon successful completion, students will be able to train ML models, evaluate performance metrics, apply classification and regression methods, implement clustering algorithms, and interpret model behaviour.",

		courseContent:
			"Supervised learning, regression, classification, clustering, model evaluation, and basic feature engineering.",

		entryRequirements:
			"Introduction to Artificial Intelligence or equivalent knowledge.",

		teachingMethods:
			"Lectures, coding labs, data analysis exercises, and project-based learning.",

		assessmentMethods:
			"Programming project (50%), written exam (40%), and lab participation (10%)."
	},

	{
		department: "Artificial Intelligence",
		courseCode: "AI301",
		title: "Deep Learning",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An advanced course on neural network architectures and deep learning methods. Students explore how deep models learn hierarchical representations and how they are applied in vision, language, and decision-making tasks.",

		learningOutcomes:
			"Upon successful completion, students will be able to design neural network architectures, train deep models, evaluate performance, apply regularization techniques, and analyse training dynamics.",

		courseContent:
			"Neural networks, backpropagation, convolutional networks, recurrent networks, regularization, and optimization.",

		entryRequirements:
			"Solid understanding of machine learning fundamentals and linear algebra.",

		teachingMethods:
			"Lectures, coding labs, model-building exercises, and research-style assignments.",

		assessmentMethods:
			"Project (50%), written exam (40%), and lab exercises (10%)."
	},

	{
		department: "Artificial Intelligence",
		courseCode: "AI401",
		title: "Reinforcement Learning",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A focused study of reinforcement learning, where agents learn to act through interaction with an environment. Students explore core algorithms, theoretical foundations, and practical applications in robotics and decision-making.",

		learningOutcomes:
			"Upon successful completion, students will be able to model RL problems, implement value-based and policy-based methods, evaluate agent performance, and apply RL algorithms to simulated environments.",

		courseContent:
			"Markov decision processes, dynamic programming, Q-learning, policy gradients, and exploration strategies.",

		entryRequirements:
			"Deep Learning or equivalent background in machine learning.",

		teachingMethods:
			"Lectures, coding labs, simulation experiments, and project-based learning.",

		assessmentMethods:
			"Practical project (50%), written exam (40%), and lab participation (10%)."
	},

	// Media Informatics
	{
		department: "Media Informatics",
		courseCode: "MI101",
		title: "Introduction to Media Informatics",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A foundational introduction to digital media technologies, interactive systems, and the principles that shape modern multimedia applications. Students gain insight into how media is represented, processed, and delivered across platforms.",

		learningOutcomes:
			"Upon successful completion, students will be able to explain core multimedia concepts, analyse media formats, design simple interactive applications, evaluate usability, and understand the fundamentals of digital content creation.",

		courseContent:
			"Digital media basics, multimedia formats, interaction principles, usability fundamentals, and media processing concepts.",

		entryRequirements:
			"Basic programming knowledge and familiarity with computers and digital tools.",

		teachingMethods:
			"Lectures, multimedia labs, guided exercises, and weekly assignments.",

		assessmentMethods:
			"Written exam (60%), practical assignments (30%), and quizzes (10%)."
	},

	{
		department: "Media Informatics",
		courseCode: "MI201",
		title: "Human–Computer Interaction",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A practical and theoretical introduction to human–computer interaction. Students explore how interfaces are designed, evaluated, and optimized to support effective and enjoyable user experiences.",

		learningOutcomes:
			"Upon successful completion, students will be able to design user interfaces, apply usability heuristics, conduct user studies, analyse interaction patterns, and evaluate interface quality.",

		courseContent:
			"Interaction models, usability principles, prototyping, user studies, and interface evaluation methods.",

		entryRequirements:
			"Introduction to Media Informatics or equivalent knowledge.",

		teachingMethods:
			"Lectures, prototyping workshops, usability labs, and project-based learning.",

		assessmentMethods:
			"Project (50%), written exam (40%), and lab participation (10%)."
	},

	{
		department: "Media Informatics",
		courseCode: "MI301",
		title: "Multimedia Systems",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An advanced course on multimedia systems and technologies. Students learn how audio, video, and interactive content are encoded, streamed, synchronized, and delivered across modern platforms.",

		learningOutcomes:
			"Upon successful completion, students will be able to analyse multimedia architectures, evaluate compression techniques, implement streaming workflows, and reason about synchronization and quality of service.",

		courseContent:
			"Audio and video encoding, compression, streaming protocols, synchronization, and multimedia delivery systems.",

		entryRequirements:
			"Solid understanding of media formats and basic signal processing concepts.",

		teachingMethods:
			"Lectures, multimedia labs, system analysis exercises, and case-study discussions.",

		assessmentMethods:
			"Written exam (50%), lab assignments (30%), and presentations (20%)."
	},

	{
		department: "Media Informatics",
		courseCode: "MI401",
		title: "Interactive Media and User Experience Design",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A design-oriented course focusing on interactive media systems and user experience design. Students explore how interaction, aesthetics, and technology combine to create engaging digital experiences.",

		learningOutcomes:
			"Upon successful completion, students will be able to design interactive prototypes, evaluate user experience, apply design principles, analyse user behaviour, and create polished interactive media concepts.",

		courseContent:
			"UX design principles, interaction design, prototyping, user testing, and interactive media concepts.",

		entryRequirements:
			"Human–Computer Interaction or equivalent background.",

		teachingMethods:
			"Lectures, design workshops, prototyping labs, and project-based learning.",

		assessmentMethods:
			"Design project (50%), written exam (40%), and lab participation (10%)."
	},

	// Neurorobotics
	{
		department: "Neurorobotics",
		courseCode: "NR101",
		title: "Introduction to Neurorobotics",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"An introductory course exploring how biological principles inspire robotic systems. Students learn how neural mechanisms, sensing, and motor control shape the design of adaptive and intelligent robots.",

		learningOutcomes:
			"Upon successful completion, students will be able to explain core neurorobotics concepts, analyse biological control principles, model simple neural circuits, evaluate robot behaviours, and understand sensorimotor integration.",

		courseContent:
			"Biological inspiration, neural circuits, sensorimotor control, adaptive behaviour, and basic robotic architectures.",

		entryRequirements:
			"Basic programming knowledge and familiarity with robotics or biology fundamentals.",

		teachingMethods:
			"Lectures, simulation labs, guided exercises, and weekly assignments.",

		assessmentMethods:
			"Written exam (60%), lab assignments (30%), and quizzes (10%)."
	},

	{
		department: "Neurorobotics",
		courseCode: "NR201",
		title: "Neural Control of Movement",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A course focused on how biological nervous systems generate and control movement. Students explore neural pathways, motor learning, and how these principles translate into robotic control strategies.",

		learningOutcomes:
			"Upon successful completion, students will be able to model motor control circuits, analyse movement generation, apply neural control strategies to robots, evaluate motor learning mechanisms, and interpret biological data.",

		courseContent:
			"Motor control, reflexes, central pattern generators, motor learning, and biologically inspired control.",

		entryRequirements:
			"Introduction to Neurorobotics or equivalent knowledge.",

		teachingMethods:
			"Lectures, simulation exercises, data analysis labs, and project-based learning.",

		assessmentMethods:
			"Project (50%), written exam (40%), and lab participation (10%)."
	},

	{
		department: "Neurorobotics",
		courseCode: "NR301",
		title: "Cognitive Robotics",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An advanced course on cognitive processes in robots, focusing on perception, decision-making, and learning. Students explore how cognitive architectures enable robots to interact intelligently with complex environments.",

		learningOutcomes:
			"Upon successful completion, students will be able to design cognitive architectures, implement perception-action loops, evaluate decision-making strategies, apply learning mechanisms, and analyse robot cognition.",

		courseContent:
			"Perception, cognitive architectures, decision-making, reinforcement learning, and embodied cognition.",

		entryRequirements:
			"Solid understanding of neurorobotics and machine learning fundamentals.",

		teachingMethods:
			"Lectures, coding labs, cognitive modelling exercises, and research-style assignments.",

		assessmentMethods:
			"Final exam (50%), project (30%), and presentations (20%)."
	},

	{
		department: "Neurorobotics",
		courseCode: "NR401",
		title: "Bio-Inspired Robotics",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A specialized course on robotic systems inspired by biological organisms. Students study locomotion, sensing, and adaptation in nature and apply these principles to the design of advanced robotic platforms.",

		learningOutcomes:
			"Upon successful completion, students will be able to analyse biological locomotion, design bio-inspired mechanisms, implement adaptive control strategies, evaluate robot performance, and apply biomimetic principles to engineering problems.",

		courseContent:
			"Biomimetic sensing, locomotion strategies, adaptive control, soft robotics, and evolutionary design concepts.",

		entryRequirements:
			"Cognitive Robotics or equivalent background in robotics and AI.",

		teachingMethods:
			"Lectures, hands-on labs, design workshops, and project-based learning.",

		assessmentMethods:
			"Practical project (50%), written exam (40%), and lab exercises (10%)."
	},

	// Practical Computer Science
	{
		department: "Practical Computer Science",
		courseCode: "PC101",
		title: "Foundations of Practical Computer Science",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A broad introduction to practical aspects of computer science, focusing on problem-solving, software construction, and the application of computational thinking to real-world tasks. Students gain hands-on experience with essential tools and development workflows.",

		learningOutcomes:
			"Upon successful completion, students will be able to apply computational problem-solving strategies, design simple software solutions, use development tools effectively, evaluate program correctness, and communicate technical ideas clearly.",

		courseContent:
			"Problem-solving strategies, software construction basics, debugging, testing, and development workflows.",

		entryRequirements:
			"Basic programming knowledge and familiarity with fundamental data structures.",

		teachingMethods:
			"Lectures, coding labs, guided exercises, and weekly assignments.",

		assessmentMethods:
			"Written exam (60%), programming assignments (30%), and quizzes (10%)."
	},

	{
		department: "Practical Computer Science",
		courseCode: "PC201",
		title: "Software Design and Development",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A practical course on designing and developing maintainable software systems. Students learn how to structure programs, apply design principles, and work with modern development tools and practices.",

		learningOutcomes:
			"Upon successful completion, students will be able to design modular software, apply design patterns, implement testing strategies, evaluate code quality, and collaborate using version control.",

		courseContent:
			"Modular design, design patterns, testing, refactoring, and version control workflows.",

		entryRequirements:
			"Foundations of Practical Computer Science or equivalent knowledge.",

		teachingMethods:
			"Lectures, coding workshops, design exercises, and project-based learning.",

		assessmentMethods:
			"Programming project (50%), written exam (40%), and lab participation (10%)."
	},

	{
		department: "Practical Computer Science",
		courseCode: "PC301",
		title: "Software Quality and Testing",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An advanced course on ensuring software quality through systematic testing, analysis, and verification. Students explore methods for detecting defects, improving reliability, and evaluating software behaviour under realistic conditions.",

		learningOutcomes:
			"Upon successful completion, students will be able to design test strategies, implement automated tests, analyse software reliability, evaluate quality metrics, and apply verification techniques.",

		courseContent:
			"Test design, automated testing, static and dynamic analysis, quality metrics, and verification methods.",

		entryRequirements:
			"Solid understanding of software development and basic testing principles.",

		teachingMethods:
			"Lectures, testing labs, analysis exercises, and research-style assignments.",

		assessmentMethods:
			"Final exam (50%), lab assignments (30%), and presentations (20%)."
	},

	{
		department: "Practical Computer Science",
		courseCode: "PC401",
		title: "Applied Software Engineering Practices",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A practice-oriented course focusing on modern software engineering techniques used in professional development environments. Students learn how to manage complexity, collaborate effectively, and deliver high-quality software.",

		learningOutcomes:
			"Upon successful completion, students will be able to apply agile practices, manage software projects, evaluate architectural decisions, implement continuous integration workflows, and collaborate in team-based development.",

		courseContent:
			"Agile methods, project management, software architecture basics, CI workflows, and collaborative development.",

		entryRequirements:
			"Software Design and Development or equivalent background.",

		teachingMethods:
			"Lectures, team projects, workshops, and hands-on development sessions.",

		assessmentMethods:
			"Team project (50%), written exam (40%), and participation (10%)."
	},

	// Computer Architectures and Systems
	{
		department: "Computer Architectures and Systems",
		courseCode: "CA101",
		title: "Computer Architecture Fundamentals",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A foundational introduction to how computers are structured and operate at the hardware level. Students learn how processors execute instructions, how memory is organized, and how hardware components interact to form complete systems.",

		learningOutcomes:
			"Upon successful completion, students will be able to explain processor organization, analyse instruction execution, evaluate memory hierarchies, interpret performance metrics, and understand basic hardware–software interaction.",

		courseContent:
			"Processor architecture, instruction sets, memory hierarchy, caching, and basic performance analysis.",

		entryRequirements:
			"Basic programming knowledge and familiarity with binary representation.",

		teachingMethods:
			"Lectures, hardware simulation labs, guided exercises, and weekly assignments.",

		assessmentMethods:
			"Written exam (60%), lab assignments (30%), and quizzes (10%)."
	},

	{
		department: "Computer Architectures and Systems",
		courseCode: "CA201",
		title: "Embedded Systems",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A practical introduction to embedded systems, focusing on how software interacts with hardware in constrained environments. Students learn how microcontrollers operate and how embedded applications are designed and implemented.",

		learningOutcomes:
			"Upon successful completion, students will be able to program microcontrollers, analyse real-time constraints, interface with sensors and actuators, evaluate embedded architectures, and debug low-level system behaviour.",

		courseContent:
			"Microcontrollers, real-time constraints, peripherals, interrupts, and embedded programming basics.",

		entryRequirements:
			"Computer Architecture Fundamentals or equivalent knowledge.",

		teachingMethods:
			"Lectures, hands-on labs, hardware interfacing exercises, and project-based learning.",

		assessmentMethods:
			"Practical project (50%), written exam (40%), and lab participation (10%)."
	},

	{
		department: "Computer Architectures and Systems",
		courseCode: "CA301",
		title: "Parallel Computer Architectures",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An advanced course on parallel architectures and the principles that enable high-performance computing. Students explore how modern processors exploit parallelism at multiple levels to achieve scalability and efficiency.",

		learningOutcomes:
			"Upon successful completion, students will be able to analyse parallel architectures, evaluate memory consistency models, design parallel execution strategies, interpret performance bottlenecks, and reason about scalability.",

		courseContent:
			"Multicore processors, memory consistency, interconnection networks, parallel execution models, and performance analysis.",

		entryRequirements:
			"Solid understanding of computer architecture and systems programming.",

		teachingMethods:
			"Lectures, simulation labs, performance experiments, and research-style assignments.",

		assessmentMethods:
			"Final exam (50%), lab assignments (30%), and presentations (20%)."
	},

	{
		department: "Computer Architectures and Systems",
		courseCode: "CA401",
		title: "Advanced Systems Engineering",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A specialized course on designing and evaluating complex computer systems. Students study system-level interactions, performance trade-offs, and architectural decisions that influence reliability and scalability.",

		learningOutcomes:
			"Upon successful completion, students will be able to design system architectures, evaluate performance trade-offs, analyse system bottlenecks, apply reliability techniques, and assess architectural alternatives.",

		courseContent:
			"System-level design, performance modelling, reliability techniques, resource management, and architectural evaluation.",

		entryRequirements:
			"Parallel Computer Architectures or equivalent background.",

		teachingMethods:
			"Lectures, system analysis workshops, case-study discussions, and project-based learning.",

		assessmentMethods:
			"System design project (50%), written exam (40%), and participation (10%)."
	},

	// Software Engineering
	{
		department: "Software Engineering",
		courseCode: "SE101",
		title: "Introduction to Software Engineering",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A foundational introduction to software engineering principles, focusing on systematic development, documentation, and maintenance of software systems. Students learn essential concepts that support reliable and scalable software construction.",

		learningOutcomes:
			"Upon successful completion, students will be able to explain core SE concepts, apply basic development processes, evaluate software requirements, design simple architectures, and understand quality considerations.",

		courseContent:
			"Software development lifecycle, requirements basics, design principles, documentation, and quality fundamentals.",

		entryRequirements:
			"Basic programming knowledge and familiarity with data structures.",

		teachingMethods:
			"Lectures, guided exercises, case-study discussions, and weekly assignments.",

		assessmentMethods:
			"Written exam (60%), assignments (30%), and quizzes (10%)."
	},

	{
		department: "Software Engineering",
		courseCode: "SE201",
		title: "Requirements Engineering",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A practical course on eliciting, analysing, documenting, and validating software requirements. Students learn how to communicate with stakeholders and translate needs into precise, testable specifications.",

		learningOutcomes:
			"Upon successful completion, students will be able to elicit requirements, model system behaviour, evaluate requirement quality, document specifications, and validate stakeholder needs.",

		courseContent:
			"Elicitation techniques, modelling, requirements documentation, validation, and stakeholder communication.",

		entryRequirements:
			"Introduction to Software Engineering or equivalent knowledge.",

		teachingMethods:
			"Lectures, workshops, modelling exercises, and project-based learning.",

		assessmentMethods:
			"Project (50%), written exam (40%), and participation (10%)."
	},

	{
		department: "Software Engineering",
		courseCode: "SE301",
		title: "Software Architecture and Design",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An advanced course on designing robust, maintainable, and scalable software architectures. Students explore architectural styles, design patterns, and evaluation techniques used in modern software systems.",

		learningOutcomes:
			"Upon successful completion, students will be able to design architectural solutions, apply design patterns, evaluate architectural trade-offs, analyse system qualities, and document architectural decisions.",

		courseContent:
			"Architectural styles, design patterns, quality attributes, architectural evaluation, and documentation.",

		entryRequirements:
			"Solid understanding of software engineering principles and design fundamentals.",

		teachingMethods:
			"Lectures, design workshops, case-study analysis, and research-style assignments.",

		assessmentMethods:
			"Final exam (50%), design assignments (30%), and presentations (20%)."
	},

	{
		department: "Software Engineering",
		courseCode: "SE401",
		title: "DevOps and Continuous Delivery",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A specialized course on DevOps practices and continuous delivery pipelines. Students learn how automation, collaboration, and monitoring improve software quality and accelerate delivery cycles.",

		learningOutcomes:
			"Upon successful completion, students will be able to design CI/CD pipelines, apply automation tools, evaluate deployment strategies, analyse system reliability, and implement monitoring practices.",

		courseContent:
			"CI/CD pipelines, automation, deployment strategies, monitoring, and DevOps culture.",

		entryRequirements:
			"Software Architecture and Design or equivalent background.",

		teachingMethods:
			"Lectures, hands-on labs, pipeline configuration exercises, and project-based learning.",

		assessmentMethods:
			"Practical project (50%), written exam (40%), and lab participation (10%)."
	},

	// Computer Engineering
	{
		department: "Computer Engineering",
		courseCode: "CE101",
		title: "Introduction to Computer Engineering",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A foundational introduction to the principles of computer engineering, covering the interaction between hardware and software. Students learn how digital systems are designed, implemented, and integrated into modern computing platforms.",

		learningOutcomes:
			"Upon successful completion, students will be able to explain digital system concepts, analyse hardware–software interactions, design simple digital circuits, evaluate system performance, and understand embedded system fundamentals.",

		courseContent:
			"Digital logic, basic circuits, hardware–software interaction, microcontrollers, and system fundamentals.",

		entryRequirements:
			"Basic programming knowledge and familiarity with binary and logic operations.",

		teachingMethods:
			"Lectures, hardware labs, guided exercises, and weekly assignments.",

		assessmentMethods:
			"Written exam (60%), lab assignments (30%), and quizzes (10%)."
	},

	{
		department: "Computer Engineering",
		courseCode: "CE201",
		title: "Digital System Design",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A practical course on designing and implementing digital systems using modern hardware description techniques. Students learn how to model, simulate, and verify digital circuits and architectures.",

		learningOutcomes:
			"Upon successful completion, students will be able to design combinational and sequential circuits, write hardware descriptions, simulate digital designs, evaluate timing behaviour, and verify system correctness.",

		courseContent:
			"Combinational logic, sequential circuits, hardware description languages, simulation, and verification.",

		entryRequirements:
			"Introduction to Computer Engineering or equivalent knowledge.",

		teachingMethods:
			"Lectures, HDL labs, simulation exercises, and project-based learning.",

		assessmentMethods:
			"Design project (50%), written exam (40%), and lab participation (10%)."
	},

	{
		department: "Computer Engineering",
		courseCode: "CE301",
		title: "Embedded and Real-Time Systems",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An advanced course on embedded and real-time systems, focusing on timing constraints, resource management, and system reliability. Students explore how embedded platforms operate under strict performance and safety requirements.",

		learningOutcomes:
			"Upon successful completion, students will be able to design real-time systems, analyse timing constraints, implement scheduling strategies, evaluate embedded architectures, and reason about reliability and safety.",

		courseContent:
			"Real-time scheduling, embedded architectures, timing analysis, resource management, and reliability.",

		entryRequirements:
			"Solid understanding of digital systems and embedded programming.",

		teachingMethods:
			"Lectures, real-time labs, timing analysis exercises, and research-style assignments.",

		assessmentMethods:
			"Final exam (50%), lab assignments (30%), and presentations (20%)."
	},

	{
		department: "Computer Engineering",
		courseCode: "CE401",
		title: "Hardware–Software Co-Design",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A specialized course on co-designing hardware and software components for efficient and optimized systems. Students learn how architectural decisions influence software behaviour and how to partition functionality across system layers.",

		learningOutcomes:
			"Upon successful completion, students will be able to partition system functionality, design co-optimized architectures, evaluate performance trade-offs, implement hardware accelerators, and analyse system integration challenges.",

		courseContent:
			"Co-design principles, hardware acceleration, system partitioning, performance analysis, and integration strategies.",

		entryRequirements:
			"Embedded and Real-Time Systems or equivalent background.",

		teachingMethods:
			"Lectures, co-design labs, performance experiments, and project-based learning.",

		assessmentMethods:
			"Co-design project (50%), written exam (40%), and lab participation (10%)."
	},

	// Theoretical Computer Science
	{
		department: "Theoretical Computer Science",
		courseCode: "TC101",
		title: "Foundations of Theoretical Computer Science",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A foundational introduction to the mathematical and logical principles underlying computer science. Students explore formal models of computation and the theoretical limits of what computers can achieve.",

		learningOutcomes:
			"Upon successful completion, students will be able to explain formal models of computation, apply automata theory, analyse decidability, evaluate computational limits, and reason about algorithmic complexity.",

		courseContent:
			"Automata theory, formal languages, computability, decidability, and complexity basics.",

		entryRequirements:
			"Basic programming knowledge and familiarity with discrete mathematics.",

		teachingMethods:
			"Lectures, problem-solving sessions, theoretical exercises, and weekly assignments.",

		assessmentMethods:
			"Written exam (60%), assignments (30%), and quizzes (10%)."
	},

	{
		department: "Theoretical Computer Science",
		courseCode: "TC201",
		title: "Formal Languages and Automata",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A detailed study of formal languages and automata theory. Students learn how abstract machines recognize languages and how these concepts form the basis of compilers and computational models.",

		learningOutcomes:
			"Upon successful completion, students will be able to classify formal languages, design automata, apply grammar transformations, evaluate parsing strategies, and analyse computational models.",

		courseContent:
			"Regular languages, context-free grammars, finite automata, pushdown automata, and parsing concepts.",

		entryRequirements:
			"Foundations of Theoretical Computer Science or equivalent knowledge.",

		teachingMethods:
			"Lectures, exercises, grammar design labs, and project-based learning.",

		assessmentMethods:
			"Project (50%), written exam (40%), and participation (10%)."
	},

	{
		department: "Theoretical Computer Science",
		courseCode: "TC301",
		title: "Computational Complexity Theory",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An advanced course on computational complexity, focusing on the classification of problems by their inherent difficulty. Students explore complexity classes, reductions, and major open problems in computer science.",

		learningOutcomes:
			"Upon successful completion, students will be able to classify problems into complexity classes, apply reductions, evaluate NP-completeness, analyse space and time complexity, and reason about open questions in complexity theory.",

		courseContent:
			"Complexity classes (P, NP, PSPACE), reductions, NP-completeness, hierarchy theorems, and space complexity.",

		entryRequirements:
			"Solid understanding of theoretical computer science fundamentals.",

		teachingMethods:
			"Lectures, theoretical exercises, research-style assignments, and seminar discussions.",

		assessmentMethods:
			"Final exam (50%), problem sets (30%), and presentations (20%)."
	},

	{
		department: "Theoretical Computer Science",
		courseCode: "TC401",
		title: "Logic in Computer Science",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A specialized course on the role of logic in computer science, covering formal reasoning, specification, and verification. Students learn how logical systems underpin programming languages, algorithms, and system correctness.",

		learningOutcomes:
			"Upon successful completion, students will be able to apply propositional and predicate logic, design formal specifications, evaluate logical proofs, implement model checking, and reason about program correctness.",

		courseContent:
			"Propositional logic, predicate logic, formal specification, proof systems, and model checking.",

		entryRequirements:
			"Computational Complexity Theory or equivalent background.",

		teachingMethods:
			"Lectures, proof exercises, specification labs, and project-based learning.",

		assessmentMethods:
			"Project (50%), written exam (40%), and lab participation (10%)."
	},

	// Distributed and Self-organizing Systems
	{
		department: "Distributed and Self-organizing Systems",
		courseCode: "DS101",
		title: "Introduction to Distributed Systems",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A foundational introduction to distributed systems, focusing on how independent components coordinate, communicate, and maintain consistency. Students learn the principles that enable scalable and fault-tolerant distributed applications.",

		learningOutcomes:
			"Upon successful completion, students will be able to explain distributed system models, analyse communication mechanisms, evaluate consistency strategies, identify failure scenarios, and reason about scalability.",

		courseContent:
			"Distributed models, communication protocols, consistency, replication, and fault tolerance basics.",

		entryRequirements:
			"Basic programming knowledge and familiarity with networking fundamentals.",

		teachingMethods:
			"Lectures, simulation labs, guided exercises, and weekly assignments.",

		assessmentMethods:
			"Written exam (60%), lab assignments (30%), and quizzes (10%)."
	},

	{
		department: "Distributed and Self-organizing Systems",
		courseCode: "DS201",
		title: "Distributed Algorithms",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.BACHELOR,
		language: Language.ENGLISH,

		shortDescription:
			"A course focused on algorithms designed for distributed environments. Students explore how processes coordinate, reach agreement, and solve problems without centralized control.",

		learningOutcomes:
			"Upon successful completion, students will be able to design distributed algorithms, analyse message complexity, evaluate correctness, apply synchronization techniques, and reason about consensus.",

		courseContent:
			"Leader election, mutual exclusion, consensus, synchronization, and fault-tolerant algorithms.",

		entryRequirements:
			"Introduction to Distributed Systems or equivalent knowledge.",

		teachingMethods:
			"Lectures, algorithm design exercises, simulation labs, and project-based learning.",

		assessmentMethods:
			"Project (50%), written exam (40%), and participation (10%)."
	},

	{
		department: "Distributed and Self-organizing Systems",
		courseCode: "DS301",
		title: "Self-organizing Systems",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"An advanced course on decentralized and self-organizing systems inspired by natural and artificial processes. Students explore how global behaviour emerges from local interactions without central coordination.",

		learningOutcomes:
			"Upon successful completion, students will be able to model decentralized systems, analyse emergent behaviour, design self-organizing mechanisms, evaluate robustness, and apply swarm-based strategies.",

		courseContent:
			"Emergence, swarm intelligence, decentralized coordination, adaptive behaviour, and robustness.",

		entryRequirements:
			"Solid understanding of distributed systems and algorithmic fundamentals.",

		teachingMethods:
			"Lectures, simulation experiments, modelling exercises, and research-style assignments.",

		assessmentMethods:
			"Final exam (50%), modelling project (30%), and presentations (20%)."
	},

	{
		department: "Distributed and Self-organizing Systems",
		courseCode: "DS401",
		title: "Scalable Distributed Architectures",
		ectsCredits: 5,
		studyLevel: LevelOfStudy.MASTER,
		language: Language.ENGLISH,

		shortDescription:
			"A specialized course on designing scalable and resilient distributed architectures. Students learn how large-scale systems handle massive workloads, failures, and dynamic environments.",

		learningOutcomes:
			"Upon successful completion, students will be able to design scalable architectures, evaluate distributed storage systems, analyse load-balancing strategies, apply replication techniques, and assess system resilience.",

		courseContent:
			"Scalability principles, distributed storage, load balancing, replication, and resilience strategies.",

		entryRequirements:
			"Self-organizing Systems or equivalent background in distributed computing.",

		teachingMethods:
			"Lectures, architecture design workshops, case-study analysis, and project-based learning.",

		assessmentMethods:
			"Architecture project (50%), written exam (40%), and participation (10%)."
	}

];
