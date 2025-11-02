import React from 'react'

const skillsData = [
	{ name: 'Python', icon: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto"><title>Python</title><path d="M12 24a12 12 0 1112-12 12 12 0 01-12 12zm5.4-6.3c-.3 0-.6.1-.8.4a.9.9 0 00-.4.8c0 .3.1.6.4.8.2.2.5.4.8.4h1.7v1.7h-4.2V18a2.5 2.5 0 01-.4-.1c-.3-.2-.5-.4-.7-.7a2 2 0 01-.1-1.8 1.4 1.4 0 01.7-1l6.2-6.2a1.3 1.3 0 011 .6 2 2 0 01.1 1.8 1.4 1.4 0 01-.7 1l-3.3 3.3v.1zm-10.8 0c.3 0 .6.1.8.4a.9.9 0 00.4.8c0 .3-.1.6-.4.8a.9.9 0 00-.8.4h-1.7V16h4.2v-1.7a2.5 2.5 0 01.4-.1c.3-.2.5-.4.7-.7a2 2 0 01.1-1.8 1.4 1.4 0 01-.7-1L1.1 4.5a1.3 1.3 0 01-1-.6A2 2 0 010 2.1 1.4 1.4 0 01.7 1l3.3 3.3v-.1z" fill="#3776AB"/></svg> },
	{ name: 'PostgreSQL', icon: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto"><title>PostgreSQL</title><path d="M12 24C5.383 24 0 18.617 0 12S5.383 0 12 0s12 5.383 12 12-5.383 12-12 12zM6 15.6h1.2V8.4H6v7.2zm1.8-6h1.2v6H7.8v-6zm3.6 6H12v-6h-.6v6zm.6-7.2h1.2v1.2h-1.2V8.4zm0 2.4h1.2v6h-1.2v-6zm3.6-2.4c1.2 0 1.8.6 1.8 1.5 0 .6-.3 1.05-.75 1.35.6.3.9.75.9 1.5 0 1.2-.9 1.8-2.25 1.8h-1.5V8.4h1.8zm.24 2.55c.48 0 .72-.3.72-.75s-.24-.75-.72-.75h-.6v1.5h.6zm0 2.85c.54 0 .84-.3.84-.9s-.3-.9-.84-.9h-.6v1.8h.6z" fill="#336791"/></svg> },
	{ name: 'React', icon: <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 mx-auto"><title>React</title><path d="M12 2.252a1 1 0 00-1 1v17.496a1 1 0 102 0V3.252a1 1 0 00-1-1zM4.172 6.172a1 1 0 00-1.414 0L1.343 7.586a1 1 0 101.414 1.414l1.415-1.414a1 1 0 000-1.414zM18.414 6.172a1 1 0 000 1.414l1.415 1.414a1 1 0 001.414-1.414L19.828 6.172a1 1 0 00-1.414 0zM12 12c-3.352 0-6.286 1.58-8.288 4.015a1 1 0 001.414 1.414C6.61 15.908 9.11 14.5 12 14.5c2.89 0 5.39 1.408 6.874 2.929a1 1 0 001.414-1.414C18.286 13.58 15.352 12 12 12z" fill="#61DAFB"/></svg> },
]

function SkillCard({ skill }) {
	return (
		<div className="bg-gray-800 p-6 rounded-lg text-center transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-teal-500/20">
			{skill.icon}
			<p className="mt-4 text-lg font-semibold text-white">{skill.name}</p>
		</div>
	)
}

export default function Skills() {
	return (
		<section id="skills" className="py-20 md:py-32">
			<div className="text-center mb-16">
				<h2 className="text-4xl font-bold text-white">Technical Skills</h2>
				<div className="h-1 w-20 bg-teal-500 mx-auto mt-4"></div>
			</div>
			<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
				{skillsData.map((skill, index) => (
					<SkillCard key={index} skill={skill} />
				))}
			</div>
		</section>
	)
}

