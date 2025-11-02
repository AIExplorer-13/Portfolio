import React from 'react'

const experienceData = [
	{
		role: 'Trainee Software Engineer 1',
		company: 'Mphasis',
		duration: 'Jan 2025 - May 2025',
		description: [
			'Engineered quiz data pipelines with MongoDB for structured storage of questions, scores, and analytics. Enabled role-based access to insights like weekly performance, defaulters, and category-wise metrics. Built backend logic for timed quizzes, data cutoff, and persistence mechanisms',
		],
	},
	{
		role: 'Data Analytics Intern',
		company: 'Prodian Infotech',
		duration: 'July 2024 - Aug 2024',
		description: [
			'During my internship, I developed and refined speech-to-text models, enhanced text-to video generation, and implemented named entity recognition systems, applying my skills in data analysis and machine learnin.'
		],
	},
]

export default function Experience() {
	return (
		<section id="experience" className="py-20 md:py-32">
			<div className="text-center mb-16">
				<h2 className="text-4xl font-bold text-white">Work Experience</h2>
				<div className="h-1 w-20 bg-teal-500 mx-auto mt-4"></div>
			</div>

			<div className="relative">
				<div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-gray-700 hidden md:block"></div>

				{experienceData.map((item, index) => (
					<div key={index} className="mb-12 flex flex-col md:flex-row items-center w-full">
						<div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left md:order-2'}`}>
							<div className="p-6 bg-gray-800 rounded-lg shadow-lg border border-gray-700">
								<p className="text-sm text-teal-400 mb-1">{item.duration}</p>
								<h3 className="text-2xl font-bold text-white">{item.role}</h3>
								<p className="text-lg text-gray-400 mb-4">{item.company}</p>
								<ul className="list-disc list-inside text-gray-300 space-y-2">
										{item.description.map((desc, i) => <li key={i}>{desc}</li>)}
								</ul>
							</div>
						</div>

						<div className="w-full md:w-auto md:order-1 hidden md:block">
							<div className="w-6 h-6 bg-teal-500 rounded-full border-4 border-gray-900 z-10"></div>
						</div>

						<div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pl-8' : 'md:pr-8'}`}>
						</div>
					</div>
				))}
			</div>
		</section>
	)
}
