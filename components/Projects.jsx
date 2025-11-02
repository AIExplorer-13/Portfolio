import React from 'react'

const projectsData = [
	{
		title: 'Agentic RAG-Powered Equity Research Chatbot',
		description: 'This project is an Agentic RAG Chatbot built with Streamlit and LangChain that uses a vector database (Chroma) and LLM integration to retrieve and summarize equity research data with sources. It enables users to query financial insights.',
		tags: ['Python', 'FastAPI', 'PostgreSQL'],
		imageUrl: 'https://picsum.photos/seed/project1/500/300',
		githubUrl: '#',
	},
	{
		title: 'Movie Recommendation System using Machine learning in python',
		description: 'Developed a movie recommendation system in Python using machine learning, TF IDF vectorization, and cosine similarity for generating recommendations.',
		tags: ['Python', 'Machine Learning'],
		imageUrl: 'https://picsum.photos/seed/project3/500/300',
		liveUrl: '#',
	},
	{
		title: 'Quiz App using React.js with MVC Architecture',
		description: 'Developed a quiz application with React.js using MVC architecture, featuring user authentication, quiz management for admins, and score viewing for users.',
		tags: ['React', 'Data Visualization', 'MongoDB', 'Express.js'],
		imageUrl: 'https://picsum.photos/seed/project4/500/300',
		liveUrl: '#',
		githubUrl: '#',
	},
]

function ProjectCard({ project }) {
	return (
		<div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg group transform transition duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/30 border border-gray-700">
			<img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover" />
			<div className="p-6">
				<h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
				<p className="text-gray-400 mb-4 text-sm">{project.description}</p>
				<div className="flex flex-wrap gap-2 mb-4">
					{project.tags.map(tag => (
						<span key={tag} className="bg-gray-700 text-teal-300 text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
					))}
				</div>
				<div className="flex justify-end gap-4 mt-auto pt-4 border-t border-gray-700/50">
					{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-teal-400 transition-colors">GitHub</a>}
					{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-teal-400 transition-colors">Live Demo</a>}
				</div>
			</div>
		</div>
	)
}

export default function Projects() {
	return (
		<section id="projects" className="py-20 md:py-32">
			<div className="text-center mb-16">
				<h2 className="text-4xl font-bold text-white">Featured Projects</h2>
				<div className="h-1 w-20 bg-teal-500 mx-auto mt-4"></div>
			</div>
			<div className="grid md:grid-cols-2 gap-8">
				{projectsData.map((project, index) => (
					<ProjectCard key={index} project={project} />
				))}
			</div>
		</section>
	)
}

