import React from 'react'

export default function About() {
	return (
		<section id="about" className="py-20 md:py-32">
			<div className="text-center mb-12">
				<h2 className="text-4xl font-bold text-white">About Me</h2>
				<div className="h-1 w-20 bg-teal-500 mx-auto mt-4"></div>
			</div>
			<div className="grid md:grid-cols-5 gap-10 items-center">
				<div className="md:col-span-2">
					<div className="relative group">
						<div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-blue-600 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
						<img
							src="https://picsum.photos/400/400?grayscale"
							alt="Profile"
							className="relative rounded-lg shadow-xl w-full"
						/>
					</div>
				</div>
				<div className="md:col-span-3">
					<p className="text-gray-300 text-lg mb-4">
						I’m a passionate and results-driven programmer with a strong focus on developing intelligent, efficient, and scalable solutions. My expertise spans across AI, automation, and full-stack development, with a growing interest in integrating advanced machine learning models into real-world applications. I enjoy transforming ideas into practical systems — from conceptual design and backend logic to polished, user-friendly interfaces.
					</p>
					<p className="text-gray-300 text-lg mb-4">
						With a blend of creativity and technical precision, I continuously explore new technologies and frameworks to stay ahead in the ever-evolving tech landscape. My work reflects a commitment to clean code, performance optimization, and meaningful innovation.
					</p>
				</div>
			</div>
		</section>
	)
}
